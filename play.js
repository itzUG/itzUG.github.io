(()=>{var jm=Object.create;var fd=Object.defineProperty;var e0=Object.getOwnPropertyDescriptor;var t0=Object.getOwnPropertyNames;var n0=Object.getPrototypeOf,i0=Object.prototype.hasOwnProperty;var s0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var r0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of t0(e))!i0.call(i,s)&&s!==t&&fd(i,s,{get:()=>e[s],enumerable:!(n=e0(e,s))||n.enumerable});return i};var Ra=(i,e,t)=>(t=i!=null?jm(n0(i)):{},r0(e||!i||!i.__esModule?fd(t,"default",{value:i,enumerable:!0}):t,i));var pa=s0((I2,Wi)=>{Wi.exports=function(e,t){return Math.round(({r:660,p:300,n:535,b:330,k:450,q:320}[e]||400)+t*({r:272,p:138,n:83,b:78,k:153,q:82}[e]||100))};var em={common:3650,important:4850,major:6100,mate:7600};Wi.exports.battle=(i,e=!1,t=1,n=!1)=>{let s=em[i]*(e?.5:1)/Math.max(.75,Math.min(2,t));return Math.round(n?Math.min(s,em[i]):s)};Wi.exports.tier=(i,e,t,n=!1)=>"qk".includes(e)||i===e&&"rn".includes(i)?"major":n||"rkbq".includes(i)||e==="r"||t>4?"important":"common";Wi.exports.preview=i=>Wi.exports.battle(Wi.exports.tier(i[0],i[1],Math.SQRT2));Wi.exports.approach=(i,e)=>i==="r"&&e>1.55?Math.min(730,Wi.exports(i,e-1)):0});var ef=0,Vh=1,tf=2;var sa=1,nf=2,gi=3,Pi=0,tn=1,zt=2,zi=0,ws=1,vn=2,Hh=3,Gh=4,sf=5,ss=100,rf=101,of=102,af=103,lf=104,cf=200,hf=201,uf=202,df=203,ol=204,al=205,ff=206,pf=207,mf=208,gf=209,_f=210,xf=211,vf=212,yf=213,Mf=214,Ul=0,Nl=1,Fl=2,Ts=3,Ol=4,Bl=5,kl=6,zl=7,Wh=0,bf=1,Sf=2,Vi=0,wf=1,Tf=2,Ef=3,Af=4,Cf=5,Rf=6,If=7,Ah="attached",Pf="detached",qh=300,Ns=301,Fs=302,Vl=303,Hl=304,ra=306,ll=1e3,is=1001,cl=1002,wn=1003,Lf=1004;var oa=1005;var Ln=1006,Gl=1007;var os=1008;var ai=1009,Xh=1010,Yh=1011,Nr=1012,Wl=1013,as=1014,$n=1015,Fr=1016,ql=1017,Xl=1018,Or=1020,$h=35902,Zh=35899,Kh=1021,Jh=1022,Bn=1023,Mr=1026,Br=1027,Yl=1028,$l=1029,Qh=1030,Zl=1031;var Kl=1033,aa=33776,la=33777,ca=33778,ha=33779,Jl=35840,Ql=35841,jl=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,_c=37821,xc=36492,vc=36494,yc=36495,Mc=36283,bc=36284,Sc=36285,wc=36286;var So=2300,hl=2301,sl=2302,Ch=2400,Rh=2401,Ih=2402,Df=2500;var Uf=3200,Nf=3201;var jh=0,Ff=1,Hi="",Nt="srgb",Es="srgb-linear",wo="linear",Tt="srgb";var bs=7680;var Ph=519,Of=512,Bf=513,kf=514,eu=515,zf=516,Vf=517,Hf=518,Gf=519,ul=35044,ua=35048;var tu="300 es",ei=2e3,To=2001;var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,vo=Math.PI/180,br=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function nu(i,e){return(i%e+e)%e}function o0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function a0(i,e,t){return i!==e?(t-i)/(e-i):0}function yo(i,e,t){return(1-t)*i+t*e}function l0(i,e,t,n){return yo(i,e,1-Math.exp(-t*n))}function c0(i,e=1){return e-Math.abs(nu(i,e*2)-e)}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function u0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function d0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f0(i,e){return i+Math.random()*(e-i)}function p0(i){return i*(.5-Math.random())}function m0(i){i!==void 0&&(pd=i);let e=pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g0(i){return i*vo}function _0(i){return i*br}function x0(i){return(i&i-1)===0&&i!==0}function v0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function y0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function M0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:vo,RAD2DEG:br,generateUUID:Xn,clamp:ut,euclideanModulo:nu,mapLinear:o0,inverseLerp:a0,lerp:yo,damp:l0,pingpong:c0,smoothstep:h0,smootherstep:u0,randInt:d0,randFloat:f0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:_0,isPowerOfTwo:x0,ceilPowerOfTwo:v0,floorPowerOfTwo:y0,setQuaternionFromProperEuler:M0,normalize:wt,denormalize:jn},xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),T=Math.atan2(S,p*b);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}let _=a*b;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new D,md=new cn,ct=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],b=s[1],y=s[4],_=s[7],S=s[2],T=s[5],w=s[8];return r[0]=o*x+a*b+l*S,r[3]=o*m+a*y+l*T,r[6]=o*p+a*_+l*w,r[1]=c*x+h*b+d*S,r[4]=c*m+h*y+d*T,r[7]=c*p+h*_+d*w,r[2]=u*x+f*b+g*S,r[5]=u*m+f*y+g*T,r[8]=u*p+f*_+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jc.makeScale(e,t)),this}rotate(e){return this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new ct;function iu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=Sr("canvas");return i.style.display="block",i}var gd={};function wr(i){i in gd||(gd[i]=!0,console.warn(i))}function qf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _d=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:_d,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:_d,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var xt=b0();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=Sr("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,Tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eh(s[o].image)):r.push(eh(s[o]))}else r=eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,th=new D,hn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=is,s=is,r=Ln,o=os,a=Bn,l=ai,c=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Xn(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ll:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ll:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=qh;hn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,S=(p+1)/2,T=(h+u)/4,w=(d+x)/4,A=(g+m)/4;return y>_&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=w/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=w/r,s=A/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new hn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),Pa.subVectors(this.max,ao),ir.subVectors(e.a,ao),sr.subVectors(e.b,ao),rr.subVectors(e.c,ao),Ji.subVectors(sr,ir),Qi.subVectors(rr,sr),xs.subVectors(ir,rr);let t=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-xs.z,xs.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,xs.z,0,-xs.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-xs.y,xs.x,0];return!nh(t,ir,sr,rr,Pa)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,ir,sr,rr,Pa))?!1:(La.crossVectors(Ji,Qi),t=[La.x,La.y,La.z],nh(t,ir,sr,rr,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new D,new D,new D,new D,new D,new D,new D,new D],Kn=new D,Ia=new ti,ir=new D,sr=new D,rr=new D,Ji=new D,Qi=new D,xs=new D,ao=new D,Pa=new D,La=new D,vs=new D;function nh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var T0=new ti,lo=new D,ih=new D,ni=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):T0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(ih)),this.expandByPoint(lo.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=new D,sh=new D,Da=new D,ji=new D,rh=new D,Ua=new D,oh=new D,As=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=ji.dot(this.direction),l=-ji.dot(Da),c=ji.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sh).addScaledVector(Da,u),f}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){rh.subVectors(t,e),Ua.subVectors(n,e),oh.crossVectors(rh,Ua);let o=this.direction.dot(oh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,e);let l=a*this.direction.dot(Ua.crossVectors(ji,Ua));if(l<0)return null;let c=a*this.direction.dot(rh.cross(ji));if(c<0||l+c>o)return null;let h=-a*ji.dot(oh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,A0)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),es.crossVectors(n,In),es.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),es.crossVectors(n,In)),es.normalize(),Na.crossVectors(In,es),s[0]=es.x,s[4]=Na.x,s[8]=In.x,s[1]=es.y,s[5]=Na.y,s[9]=In.y,s[2]=es.z,s[6]=Na.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],y=n[7],_=n[11],S=n[15],T=s[0],w=s[4],A=s[8],M=s[12],v=s[1],C=s[5],P=s[9],N=s[13],F=s[2],U=s[6],O=s[10],W=s[14],k=s[3],Y=s[7],j=s[11],le=s[15];return r[0]=o*T+a*v+l*F+c*k,r[4]=o*w+a*C+l*U+c*Y,r[8]=o*A+a*P+l*O+c*j,r[12]=o*M+a*N+l*W+c*le,r[1]=h*T+d*v+u*F+f*k,r[5]=h*w+d*C+u*U+f*Y,r[9]=h*A+d*P+u*O+f*j,r[13]=h*M+d*N+u*W+f*le,r[2]=g*T+x*v+m*F+p*k,r[6]=g*w+x*C+m*U+p*Y,r[10]=g*A+x*P+m*O+p*j,r[14]=g*M+x*N+m*W+p*le,r[3]=b*T+y*v+_*F+S*k,r[7]=b*w+y*C+_*U+S*Y,r[11]=b*A+y*P+_*O+S*j,r[15]=b*M+y*N+_*W+S*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+x*(+t*l*f-t*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*d+t*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=d*m*c-x*u*c+x*l*f-a*m*f-d*l*p+a*u*p,y=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,_=h*x*c-g*d*c+g*a*f-o*x*f-h*a*p+o*d*p,S=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,T=t*b+n*y+s*_+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return e[0]=b*w,e[1]=(x*u*r-d*m*r-x*s*f+n*m*f+d*s*p-n*u*p)*w,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*w,e[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*w,e[4]=y*w,e[5]=(h*m*r-g*u*r+g*s*f-t*m*f-h*s*p+t*u*p)*w,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*w,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*f+t*l*f)*w,e[8]=_*w,e[9]=(g*d*r-h*x*r-g*n*f+t*x*f+h*n*p-t*d*p)*w,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*f-t*a*f)*w,e[12]=S*w,e[13]=(h*x*s-g*d*s+g*n*u-t*x*u-h*n*m+t*d*m)*w,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*w,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*u+t*a*u)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,m=o*d,p=a*d,b=l*c,y=l*h,_=l*d,S=n.x,T=n.y,w=n.z;return s[0]=(1-(x+p))*S,s[1]=(f+_)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(u+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+y)*w,s[9]=(m-b)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let c=1/r,h=1/o,d=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ei)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===To)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ei)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===To)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new D,Jn=new lt,E0=new D(0,0,0),A0=new D(1,1,1),es=new D,Na=new D,In=new D,vd=new lt,yd=new cn,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C0=0,Md=new D,ar=new cn,Ei=new lt,Fa=new D,co=new D,R0=new D,I0=new cn,bd=new D(1,0,0),Sd=new D(0,1,0),wd=new D(0,0,1),Td={type:"added"},P0={type:"removed"},lr={type:"childadded",child:null},ah={type:"childremoved",child:null},At=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Dn,n=new cn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ct}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(co,Fa,this.up):Ei.lookAt(Fa,co,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Ei),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P0),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,R0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new D(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new D,Ai=new D,lh=new D,Ci=new D,cr=new D,hr=new D,Ed=new D,ch=new D,hh=new D,uh=new D,dh=new Mt,fh=new Mt,ph=new Mt,Ri=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Ai.subVectors(n,t),lh.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Ai),l=Qn.dot(lh),c=Ai.dot(Ai),h=Ai.dot(lh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(ph,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Ai.subVectors(e,t),Qn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Qn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),ch.subVectors(e,n);let l=cr.dot(ch),c=hr.dot(ch);if(l<=0&&c<=0)return t.copy(n);hh.subVectors(e,s);let h=cr.dot(hh),d=hr.dot(hh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(cr,o);uh.subVectors(e,r);let f=cr.dot(uh),g=hr.dot(uh);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hr,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Ed.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Ed,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function mh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=nu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mh(o,r,e+1/3),this.g=mh(o,r,e),this.b=mh(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return xt.workingToColorSpace(ln.copy(this),e),Math.round(ut(ln.r*255,0,255))*65536+Math.round(ut(ln.g*255,0,255))*256+Math.round(ut(ln.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Nt){xt.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(Oa);let n=yo(ts.h,Oa.h,t),s=yo(ts.s,Oa.s,t),r=yo(ts.l,Oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new it;it.NAMES=Xf;var L0=0,pi=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=ws,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new D,Ba=new xe,D0=0,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}};var Ao=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},U0=0,qn=new lt,gh=new At,ur=new D,Pn=new ti,ho=new ti,$t=new D,bt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?Co:Ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Pn.min,ho.min),Pn.expandByPoint($t),$t.addVectors(Pn.max,ho.max),Pn.expandByPoint($t)):(Pn.expandByPoint(ho.min),Pn.expandByPoint(ho.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(e,c),$t.add(ur)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new D,l[A]=new D;let c=new D,h=new D,d=new D,u=new xe,f=new xe,g=new xe,x=new D,m=new D;function p(A,M,v){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[A].add(x),a[M].add(x),a[v].add(x),l[A].add(m),l[M].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,M=b.length;A<M;++A){let v=b[A],C=v.start,P=v.count;for(let N=C,F=C+P;N<F;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new D,_=new D,S=new D,T=new D;function w(A){S.fromBufferAttribute(s,A),T.copy(S);let M=a[A];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),_.crossVectors(T,M);let C=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,M=b.length;A<M;++A){let v=b[A],C=v.start,P=v.count;for(let N=C,F=C+P;N<F;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Rt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ad=new lt,ys=new As,ka=new ni,Cd=new D,za=new D,Va=new D,Ha=new D,_h=new D,Ga=new D,Rd=new D,Wa=new D,Qe=class extends At{constructor(e=new bt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(_h.fromBufferAttribute(d,e),o?Ga.addScaledVector(_h,h):Ga.addScaledVector(_h.sub(t),h))}t.add(Ga)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(ka.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ka,Cd)===null||ys.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,S=y;_<S;_+=3){let T=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);s=qa(this,p,e,n,c,h,d,T,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=qa(this,o,e,n,c,h,d,b,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,S=y;_<S;_+=3){let T=_,w=_+1,A=_+2;s=qa(this,p,e,n,c,h,d,T,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,y=m+1,_=m+2;s=qa(this,o,e,n,c,h,d,b,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function N0(i,e,t,n,s,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Pi,a),l===null)return null;Wa.copy(a),Wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:i}}function qa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,za),i.getVertexPosition(l,Va),i.getVertexPosition(c,Ha);let h=N0(i,e,t,n,za,Va,Ha,Rd);if(h){let d=new D;Ri.getBarycoord(Rd,za,Va,Ha,d),s&&(h.uv=Ri.getInterpolatedAttribute(s,a,l,c,d,new xe)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,l,c,d,new xe)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};Ri.getNormal(za,Va,Ha,u.normal),h.face=u,h.barycoord=d}return h}var Tn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function g(x,m,p,b,y,_,S,T,w,A,M){let v=_/w,C=S/A,P=_/2,N=S/2,F=T/2,U=w+1,O=A+1,W=0,k=0,Y=new D;for(let j=0;j<O;j++){let le=j*C-N;for(let Se=0;Se<U;Se++){let ge=Se*v-P;Y[x]=ge*b,Y[m]=le*y,Y[p]=F,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Se/w),d.push(1-j/A),W+=1}}for(let j=0;j<A;j++)for(let le=0;le<w;le++){let Se=u+le+U*j,ge=u+le+U*(j+1),Ge=u+(le+1)+U*(j+1),Ye=u+(le+1)+U*j;l.push(Se,ge,Ye),l.push(ge,Ge,Ye),k+=6}a.addGroup(f,k,M),f+=k,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function F0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Yf={clone:Os,merge:dn},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=F0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ro=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new D,Id=new xe,Pd=new xe,en=class extends Ro{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Pd),t.subVectors(Pd,Id)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dr=-90,fr=1,ml=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(dr,fr,e,t);s.layers=this.layers,this.add(s);let r=new en(dr,fr,e,t);r.layers=this.layers,this.add(r);let o=new en(dr,fr,e,t);o.layers=this.layers,this.add(o);let a=new en(dr,fr,e,t);a.layers=this.layers,this.add(a);let l=new en(dr,fr,e,t);l.layers=this.layers,this.add(l);let c=new en(dr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Io=class extends hn{constructor(e=[],t=Ns,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gl=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:zi});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===os&&(t.minFilter=Ln),new ml(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Po=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_l=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ul,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new D,Lo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yn=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr,uo=new D,mr=new D,gr=new D,_r=new xe,fo=new xe,$f=new lt,Xa=new D,po=new D,Ya=new D,Ld=new xe,xh=new xe,Dd=new xe,si=class extends At{constructor(e=new Yn){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _l(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Lo(n,3,0,!1)),pr.setAttribute("uv",new Lo(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),$f.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$a(Xa.set(-.5,-.5,0),gr,o,mr,s,r),$a(po.set(.5,-.5,0),gr,o,mr,s,r),$a(Ya.set(.5,.5,0),gr,o,mr,s,r),Ld.set(0,0),xh.set(1,0),Dd.set(1,1);let a=e.ray.intersectTriangle(Xa,po,Ya,!1,uo);if(a===null&&($a(po.set(-.5,.5,0),gr,o,mr,s,r),xh.set(0,1),a=e.ray.intersectTriangle(Xa,Ya,po,!1,uo),a===null))return;let l=e.ray.origin.distanceTo(uo);l<e.near||l>e.far||t.push({distance:l,point:uo.clone(),uv:Ri.getInterpolation(uo,Xa,po,Ya,Ld,xh,Dd,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $a(i,e,t,n,s,r){_r.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(fo.x=r*_r.x-s*_r.y,fo.y=s*_r.x+r*_r.y):fo.copy(_r),i.copy(e),i.x+=fo.x,i.y+=fo.y,i.applyMatrix4($f)}var Ud=new D,Nd=new Mt,Fd=new Mt,z0=new D,Od=new lt,Za=new D,vh=new ni,Bd=new lt,yh=new As,Do=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vh.copy(this.boundingSphere),vh.applyMatrix4(s),e.ray.intersectsSphere(vh)!==!1&&(Bd.copy(s).invert(),yh.copy(e.ray).applyMatrix4(Bd),!(this.boundingBox!==null&&yh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Nd.fromBufferAttribute(s.attributes.skinIndex,e),Fd.fromBufferAttribute(s.attributes.skinWeight,e),Ud.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Fd.getComponent(r);if(o!==0){let a=Nd.getComponent(r);Od.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(z0.copy(Ud).applyMatrix4(Od),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Di=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wn,h=wn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kd=new lt,V0=new lt,Uo=class i{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:V0;kd.multiplyMatrices(a,t[r]),kd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Di(t,e,e,Bn,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Cr),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},No=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new lt,zd=new lt,Ka=[],Vd=new ti,H0=new lt,mo=new Qe,go=new ni,Un=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Vd.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),go.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),e.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),zd.multiplyMatrices(n,xr),mo.matrixWorld=zd,mo.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=r,l.object=this,t.push(l)}Ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(s*this.count),s,this.count,Yl,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mh=new D,G0=new D,W0=new ct,di=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mh.subVectors(n,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||W0.getNormalMatrix(e),s=this.coplanarPoint(Mh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new ni,q0=new xe(.5,.5),Ja=new D,Rr=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,p-g,S-b).normalize(),s[1].setComponents(c+o,f+h,p+g,S+b).normalize(),s[2].setComponents(c+a,f+d,p+x,S+y).normalize(),s[3].setComponents(c-a,f-d,p-x,S-y).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,p-m,S-_).normalize();else if(s[4].setComponents(c-l,f-u,p-m,S-_).normalize(),t===ei)s[5].setComponents(c+l,f+u,p+m,S+_).normalize();else if(t===To)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=q0.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rs=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hd=new lt,Lh=new As,Qa=new ni,ja=new D,Rs=class extends At{constructor(e=new bt,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Hd.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(Hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let m=c.getX(g);ja.fromBufferAttribute(d,m),Gd(ja,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)ja.fromBufferAttribute(d,g),Gd(ja,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gd(i,e,t,n,s,r,o){let a=Lh.distanceSqToPoint(i);if(a<t){let l=new D;Lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var mi=class extends hn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fo=class extends hn{constructor(e,t,n=as,s,r,o,a=wn,l=wn,c,h=Mr,d=1){if(h!==Mr&&h!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oo=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ri=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},un=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function b(){let _=new D,S=new D,T=0,w=(t-e)/n;for(let A=0;A<=r;A++){let M=[],v=A/r,C=v*(t-e)+e;for(let P=0;P<=s;P++){let N=P/s,F=N*l+a,U=Math.sin(F),O=Math.cos(F);S.x=C*U,S.y=-v*n+m,S.z=C*O,d.push(S.x,S.y,S.z),_.set(U,w,O).normalize(),u.push(_.x,_.y,_.z),f.push(N,1-v),M.push(g++)}x.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let v=x[M][A],C=x[M+1][A],P=x[M+1][A+1],N=x[M][A+1];(e>0||M!==0)&&(h.push(v,C,N),T+=3),(t>0||M!==r-1)&&(h.push(C,P,N),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){let S=g,T=new xe,w=new D,A=0,M=_===!0?e:t,v=_===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;let C=g;for(let P=0;P<=s;P++){let F=P/s*l+a,U=Math.cos(F),O=Math.sin(F);w.x=M*O,w.y=m*v,w.z=M*U,d.push(w.x,w.y,w.z),u.push(0,v,0),T.x=U*.5+.5,T.y=O*.5*v+.5,f.push(T.x,T.y),g++}for(let P=0;P<s;P++){let N=S+P,F=C+P;_===!0?h.push(F,F+1,N):h.push(F+1,F,N),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bo=class i extends un{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ko=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new D,_=new D,S=new D;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],_),f(t[T+2],S),l(y,_,S,b)}function l(b,y,_,S){let T=S+1,w=[];for(let A=0;A<=T;A++){w[A]=[];let M=b.clone().lerp(_,A/T),v=y.clone().lerp(_,A/T),C=T-A;for(let P=0;P<=C;P++)P===0&&A===T?w[A][P]=M:w[A][P]=M.clone().lerp(v,P/C)}for(let A=0;A<T;A++)for(let M=0;M<2*(T-A)-1;M++){let v=Math.floor(M/2);M%2===0?(u(w[A][v+1]),u(w[A+1][v]),u(w[A][v])):(u(w[A][v+1]),u(w[A+1][v+1]),u(w[A+1][v]))}}function c(b){let y=new D;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(b),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let b=new D;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let _=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;o.push(_,1-S)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){let y=o[b+0],_=o[b+2],S=o[b+4],T=Math.max(y,_,S),w=Math.min(y,_,S);T>.9&&w<.1&&(y<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,y){let _=b*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let b=new D,y=new D,_=new D,S=new D,T=new xe,w=new xe,A=new xe;for(let M=0,v=0;M<r.length;M+=9,v+=6){b.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),A.set(o[v+4],o[v+5]),S.copy(b).add(y).add(_).divideScalar(3);let C=m(S);x(T,v+0,b,C),x(w,v+2,y,C),x(A,v+4,_,C)}}function x(b,y,_,S){S<0&&b.x===1&&(o[y]=b.x-1),_.x===0&&_.z===0&&(o[y]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new xe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends Ir{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var el=new D,bh=new ru,Sh=new ru,wh=new ru,vl=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),c=el);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(el.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=el),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),bh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),Sh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),wh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Sh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),wh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(bh.calc(l),Sh.calc(l),wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function X0(i,e){let t=1-i;return t*t*e}function Y0(i,e){return 2*(1-i)*i*e}function $0(i,e){return i*i*e}function Mo(i,e,t,n){return X0(i,e)+Y0(i,t)+$0(i,n)}function Z0(i,e){let t=1-i;return t*t*t*e}function K0(i,e){let t=1-i;return 3*t*t*i*e}function J0(i,e){return 3*(1-i)*i*i*e}function Q0(i,e){return i*i*i*e}function bo(i,e,t,n,s){return Z0(i,e)+K0(i,t)+J0(i,n)+Q0(i,s)}var zo=class extends Nn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends Nn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y),bo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends Nn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Nn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Nn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Nn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y),Mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Wd(a,l.x,c.x,h.x,d.x),Wd(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:vl,CubicBezierCurve:zo,CubicBezierCurve3:yl,EllipseCurve:Ir,LineCurve:Vo,LineCurve3:Ml,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:bl,SplineCurve:Go}),Sl=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Dh[s.type]().fromJSON(s))}return this}},Wo=class extends Sl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vo(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ho(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new zo(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ir(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pr=class extends Wo{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Wo().fromJSON(s))}return this}};function j0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Zf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sg(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return qo(r,o,t,a,l,c,0),o}function Zf(i,e,t,n,s){let r;if(s===mg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=qd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=qd(o/n|0,i[o],i[o+1],r);return r&&Lr(r,r.next)&&(Yo(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Yo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&cg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?tg(i,n,s,r):eg(i)){e.push(l.i,i.i,c.i),Yo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ng(Is(i),e),qo(i,e,t,n,s,r,2)):o===2&&ig(i,e,t,n,s,r):qo(Is(i),e,t,n,s,r,1);break}}}function eg(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&xo(s,a,r,l,o,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),p=Uh(f,g,e,t,n),b=Uh(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&xo(a,h,l,d,c,u,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&xo(a,h,l,d,c,u,_.x,_.y)&&Dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&xo(a,h,l,d,c,u,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&xo(a,h,l,d,c,u,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ng(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Lr(n,s)&&Jf(n,t,t.next,s)&&Xo(n,s)&&Xo(s,n)&&(e.push(n.i,t.i,s.i),Yo(t),Yo(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function ig(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dg(o,a)){let l=Qf(o,a);o=Is(o,o.next),l=Is(l,l.next),qo(o,e,t,n,s,r,0),qo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Zf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ug(c))}s.sort(rg);for(let r=0;r<s.length;r++)t=og(s[r],t);return t}function rg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function og(i,e){let t=ag(i,e);if(!t)return e;let n=Qf(t,i);return Is(n,n.next),Is(t,t.next)}function ag(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Lr(i,t))return t;do{if(Lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Kf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Xo(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&lg(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function lg(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function cg(i,e,t,n){let s=i;do s.z===0&&(s.z=Uh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hg(s)}function hg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Uh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ug(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Kf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function xo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Kf(i,e,t,n,s,r,o,a)}function dg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fg(i,e)&&(Xo(i,e)&&Xo(e,i)&&pg(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Lr(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lr(i,e){return i.x===e.x&&i.y===e.y}function Jf(i,e,t,n){let s=nl(Dt(i,e,t)),r=nl(Dt(i,e,n)),o=nl(Dt(t,n,i)),a=nl(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&tl(i,t,e)||r===0&&tl(i,n,e)||o===0&&tl(t,i,n)||a===0&&tl(t,e,n))}function tl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function nl(i){return i>0?1:i<0?-1:0}function fg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xo(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function pg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qf(i,e){let t=Nh(i.i,i.x,i.y),n=Nh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qd(i,e,t,n){let s=Nh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fh=class{static triangulate(e,t,n=2){return j0(e,t,n)}},Ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xd(e),Yd(n,e);let o=e.length;t.forEach(Xd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Yd(n,t[l]);let a=Fh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $o=class i extends bt{constructor(e=new Pr([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:gg,y,_=!1,S,T,w,A;p&&(y=p.getSpacedPoints(h),_=!0,u=!1,S=p.computeFrenetFrames(h,!1),T=new D,w=new D,A=new D),u||(m=0,f=0,g=0,x=0);let M=a.extractPoints(c),v=M.shape,C=M.holes;if(!Ss.isClockWise(v)){v=v.reverse();for(let te=0,Z=C.length;te<Z;te++){let Q=C[te];Ss.isClockWise(Q)&&(C[te]=Q.reverse())}}function N(te){let Q=10000000000000001e-36,se=te[0];for(let de=1;de<=te.length;de++){let ue=de%te.length,ve=te[ue],tt=ve.x-se.x,nt=ve.y-se.y,I=tt*tt+nt*nt,E=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(se.x),Math.abs(se.y)),G=Q*E*E;if(I<=G){te.splice(ue,1),de--;continue}se=ve}}N(v),C.forEach(N);let F=C.length,U=v;for(let te=0;te<F;te++){let Z=C[te];v=v.concat(Z)}function O(te,Z,Q){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(Z,Q)}let W=v.length;function k(te,Z,Q){let se,de,ue,ve=te.x-Z.x,tt=te.y-Z.y,nt=Q.x-te.x,I=Q.y-te.y,E=ve*ve+tt*tt,G=ve*I-tt*nt;if(Math.abs(G)>Number.EPSILON){let ee=Math.sqrt(E),he=Math.sqrt(nt*nt+I*I),ie=Z.x-tt/ee,He=Z.y+ve/ee,ye=Q.x-I/he,Oe=Q.y+nt/he,Be=((ye-ie)*I-(Oe-He)*nt)/(ve*I-tt*nt);se=ie+ve*Be-te.x,de=He+tt*Be-te.y;let fe=se*se+de*de;if(fe<=2)return new xe(se,de);ue=Math.sqrt(fe/2)}else{let ee=!1;ve>Number.EPSILON?nt>Number.EPSILON&&(ee=!0):ve<-Number.EPSILON?nt<-Number.EPSILON&&(ee=!0):Math.sign(tt)===Math.sign(I)&&(ee=!0),ee?(se=-tt,de=ve,ue=Math.sqrt(E)):(se=ve,de=tt,ue=Math.sqrt(E/2))}return new xe(se/ue,de/ue)}let Y=[];for(let te=0,Z=U.length,Q=Z-1,se=te+1;te<Z;te++,Q++,se++)Q===Z&&(Q=0),se===Z&&(se=0),Y[te]=k(U[te],U[Q],U[se]);let j=[],le,Se=Y.concat();for(let te=0,Z=F;te<Z;te++){let Q=C[te];le=[];for(let se=0,de=Q.length,ue=de-1,ve=se+1;se<de;se++,ue++,ve++)ue===de&&(ue=0),ve===de&&(ve=0),le[se]=k(Q[se],Q[ue],Q[ve]);j.push(le),Se=Se.concat(le)}let ge;if(m===0)ge=Ss.triangulateShape(U,C);else{let te=[],Z=[];for(let Q=0;Q<m;Q++){let se=Q/m,de=f*Math.cos(se*Math.PI/2),ue=g*Math.sin(se*Math.PI/2)+x;for(let ve=0,tt=U.length;ve<tt;ve++){let nt=O(U[ve],Y[ve],ue);Ue(nt.x,nt.y,-de),se===0&&te.push(nt)}for(let ve=0,tt=F;ve<tt;ve++){let nt=C[ve];le=j[ve];let I=[];for(let E=0,G=nt.length;E<G;E++){let ee=O(nt[E],le[E],ue);Ue(ee.x,ee.y,-de),se===0&&I.push(ee)}se===0&&Z.push(I)}}ge=Ss.triangulateShape(te,Z)}let Ge=ge.length,Ye=g+x;for(let te=0;te<W;te++){let Z=u?O(v[te],Se[te],Ye):v[te];_?(w.copy(S.normals[0]).multiplyScalar(Z.x),T.copy(S.binormals[0]).multiplyScalar(Z.y),A.copy(y[0]).add(w).add(T),Ue(A.x,A.y,A.z)):Ue(Z.x,Z.y,0)}for(let te=1;te<=h;te++)for(let Z=0;Z<W;Z++){let Q=u?O(v[Z],Se[Z],Ye):v[Z];_?(w.copy(S.normals[te]).multiplyScalar(Q.x),T.copy(S.binormals[te]).multiplyScalar(Q.y),A.copy(y[te]).add(w).add(T),Ue(A.x,A.y,A.z)):Ue(Q.x,Q.y,d/h*te)}for(let te=m-1;te>=0;te--){let Z=te/m,Q=f*Math.cos(Z*Math.PI/2),se=g*Math.sin(Z*Math.PI/2)+x;for(let de=0,ue=U.length;de<ue;de++){let ve=O(U[de],Y[de],se);Ue(ve.x,ve.y,d+Q)}for(let de=0,ue=C.length;de<ue;de++){let ve=C[de];le=j[de];for(let tt=0,nt=ve.length;tt<nt;tt++){let I=O(ve[tt],le[tt],se);_?Ue(I.x,I.y+y[h-1].y,y[h-1].x+Q):Ue(I.x,I.y,d+Q)}}}ne(),oe();function ne(){let te=s.length/3;if(u){let Z=0,Q=W*Z;for(let se=0;se<Ge;se++){let de=ge[se];Pe(de[2]+Q,de[1]+Q,de[0]+Q)}Z=h+m*2,Q=W*Z;for(let se=0;se<Ge;se++){let de=ge[se];Pe(de[0]+Q,de[1]+Q,de[2]+Q)}}else{for(let Z=0;Z<Ge;Z++){let Q=ge[Z];Pe(Q[2],Q[1],Q[0])}for(let Z=0;Z<Ge;Z++){let Q=ge[Z];Pe(Q[0]+W*h,Q[1]+W*h,Q[2]+W*h)}}n.addGroup(te,s.length/3-te,0)}function oe(){let te=s.length/3,Z=0;Ce(U,Z),Z+=U.length;for(let Q=0,se=C.length;Q<se;Q++){let de=C[Q];Ce(de,Z),Z+=de.length}n.addGroup(te,s.length/3-te,1)}function Ce(te,Z){let Q=te.length;for(;--Q>=0;){let se=Q,de=Q-1;de<0&&(de=te.length-1);for(let ue=0,ve=h+m*2;ue<ve;ue++){let tt=W*ue,nt=W*(ue+1),I=Z+se+tt,E=Z+de+tt,G=Z+de+nt,ee=Z+se+nt;re(I,E,G,ee)}}}function Ue(te,Z,Q){l.push(te),l.push(Z),l.push(Q)}function Pe(te,Z,Q){Ie(te),Ie(Z),Ie(Q);let se=s.length/3,de=b.generateTopUV(n,s,se-3,se-2,se-1);L(de[0]),L(de[1]),L(de[2])}function re(te,Z,Q,se){Ie(te),Ie(Z),Ie(se),Ie(Z),Ie(Q),Ie(se);let de=s.length/3,ue=b.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);L(ue[0]),L(ue[1]),L(ue[3]),L(ue[1]),L(ue[2]),L(ue[3])}function Ie(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function L(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _g(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dh[s.type]().fromJSON(s)),new i(n,e.options)}},gg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new xe(r,o),new xe(a,l),new xe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-d),new xe(u,1-g),new xe(x,1-p)]:[new xe(a,1-l),new xe(h,1-d),new xe(f,1-g),new xe(m,1-p)]}};function _g(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zo=class i extends ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Fn=class i extends ko{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ui=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*u-o;for(let y=0;y<c;y++){let _=y*d-r;g.push(_,-b,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let y=b+c*p,_=b+c*(p+1),S=b+1+c*(p+1),T=b+1+c*p;f.push(y,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ps=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new D,g=new xe;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,y=b,_=b+n+1,S=b+n+2,T=b+1;a.push(y,_,T),a.push(_,S,T)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ko=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,u=new D,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let T=S/t;d.x=-e*Math.cos(s+T*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(T+_,1-y),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let y=h[p][b+1],_=h[p][b],S=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&f.push(y,_,T),(p!==n-1||l<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oi=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,d=new D,u=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var On=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wl=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function il(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function $d(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function jf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends Ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=e,a=2*t-n;break;case Ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=e,l=2*n-t;break;case Ih:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+b*o[c+S]+y*o[l+S]+_*o[d+S];return r}},Al=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Cl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case hl:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&xg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=hl;var Ni=class extends En{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=So;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="color";var Ds=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Ds.prototype.ValueTypeName="number";var Rl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fi=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends En{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=So;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Us.prototype.ValueTypeName="vector";var Qo=class{constructor(e="",t=-1,n=[],s=Df){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Mg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(En.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=vg(l);l=$d(l,1,h),c=$d(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ds(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,g,x){if(f.length!==0){let m=[],p=[];jf(f,m,p,g),m.length!==0&&x.push(new d(u,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)f[u[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let b=0;b!==u[g].morphTargets.length;++b){let y=u[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Ds(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n(Us,f+".position",u,"pos",s),n(Fi,f+".quaternion",u,"rot",s),n(Us,f+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function yg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ds;case"vector":case"vector2":case"vector3":case"vector4":return Us;case"color":return Jo;case"quaternion":return Fi;case"bool":case"boolean":return Ni;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Mg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=yg(i.type);if(i.times===void 0){let t=[],n=[];jf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var rl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ep=new Il,Dr=class{constructor(e){this.manager=e!==void 0?e:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=new WeakMap,Pl=class extends Dr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=vr.get(o);d===void 0&&(d=[],vr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Sr("img");function l(){h(),t&&t(this);let d=vr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),rl.remove(`image:${e}`);let u=vr.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rl.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var jo=class extends Dr{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new Pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ur=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ea=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Th=new lt,Zd=new D,Kd=new D,Ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jd=new lt,_o=new D,Eh=new D,Oh=class extends Ll{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),n.position.copy(_o),Eh.copy(n.position),Eh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Eh),n.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),Jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd,n.coordinateSystem,n.reversedDepth)}},Bi=class extends Ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ta=class extends Ro{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bh=class extends Ll{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dl=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ou="\\[\\]\\.:\\/",bg=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",Sg="[^"+ou.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",au),Tg=/(WCOD+)?/.source.replace("WCOD",Sg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Cg=new RegExp("^"+wg+Tg+Eg+Ag+"$"),Rg=["material","materials","bones","map"],kh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=kh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UM=new Float32Array(1);var Qd=new lt,na=class{constructor(e,t,n=0,s=1/0){this.ray=new As(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(jd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zh(e[s],this,n,t);return n.sort(jd),n}};function jd(i,e){return i.distance-e.distance}function zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zh(r[o],e,t,!0)}}var ia=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function lu(i,e,t,n){let s=Ig(n);switch(t){case Kh:return i*e;case Yl:return i*e/s.components*s.byteLength;case $l:return i*e/s.components*s.byteLength;case Qh:return i*e*2/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Kl:return i*e*4/s.components*s.byteLength;case aa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:case ec:return Math.max(i,16)*Math.max(e,8)/4;case Jl:case jl:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case vc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ig(i){switch(i){case ai:case Xh:return{byteLength:1,components:1};case Nr:case Yh:case Fr:return{byteLength:2,components:1};case ql:case Xl:return{byteLength:2,components:4};case as:case Wl:case $n:return{byteLength:4,components:1};case $h:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lg(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xg=`#ifdef USE_IRIDESCENCE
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
#endif`,Yg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,n1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,i1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,s1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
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
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,T1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,P1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,L1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H1=`#if defined( USE_POINTS_UV )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,J1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t_=`#ifdef USE_NORMALMAP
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
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,__=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,x_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,b_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`#include <common>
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
}`,k_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,V_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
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
}`,q_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,Y_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,Z_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,K_=`#define MATCAP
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
}`,J_=`#define MATCAP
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
}`,Q_=`#define NORMAL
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
}`,j_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ex=`#define PHONG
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
}`,tx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ox=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Dg,alphahash_pars_fragment:Ug,alphamap_fragment:Ng,alphamap_pars_fragment:Fg,alphatest_fragment:Og,alphatest_pars_fragment:Bg,aomap_fragment:kg,aomap_pars_fragment:zg,batching_pars_vertex:Vg,batching_vertex:Hg,begin_vertex:Gg,beginnormal_vertex:Wg,bsdfs:qg,iridescence_fragment:Xg,bumpmap_pars_fragment:Yg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:Jg,color_fragment:Qg,color_pars_fragment:jg,color_pars_vertex:e1,color_vertex:t1,common:n1,cube_uv_reflection_fragment:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:o1,emissivemap_fragment:a1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:h1,envmap_fragment:u1,envmap_common_pars_fragment:d1,envmap_pars_fragment:f1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:T1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:_1,fog_fragment:x1,fog_pars_fragment:v1,gradientmap_pars_fragment:y1,lightmap_pars_fragment:M1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:S1,lights_pars_begin:w1,lights_toon_fragment:E1,lights_toon_pars_fragment:A1,lights_phong_fragment:C1,lights_phong_pars_fragment:R1,lights_physical_fragment:I1,lights_physical_pars_fragment:P1,lights_fragment_begin:L1,lights_fragment_maps:D1,lights_fragment_end:U1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:B1,map_fragment:k1,map_pars_fragment:z1,map_particle_fragment:V1,map_particle_pars_fragment:H1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:W1,morphinstance_vertex:q1,morphcolor_vertex:X1,morphnormal_vertex:Y1,morphtarget_pars_vertex:$1,morphtarget_vertex:Z1,normal_fragment_begin:K1,normal_fragment_maps:J1,normal_pars_fragment:Q1,normal_pars_vertex:j1,normal_vertex:e_,normalmap_pars_fragment:t_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:o_,packing:a_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:h_,dithering_pars_fragment:u_,roughnessmap_fragment:d_,roughnessmap_pars_fragment:f_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:__,skinbase_vertex:x_,skinning_pars_vertex:v_,skinning_vertex:y_,skinnormal_vertex:M_,specularmap_fragment:b_,specularmap_pars_fragment:S_,tonemapping_fragment:w_,tonemapping_pars_fragment:T_,transmission_fragment:E_,transmission_pars_fragment:A_,uv_pars_fragment:C_,uv_pars_vertex:R_,uv_vertex:I_,worldpos_vertex:P_,background_vert:L_,background_frag:D_,backgroundCube_vert:U_,backgroundCube_frag:N_,cube_vert:F_,cube_frag:O_,depth_vert:B_,depth_frag:k_,distanceRGBA_vert:z_,distanceRGBA_frag:V_,equirect_vert:H_,equirect_frag:G_,linedashed_vert:W_,linedashed_frag:q_,meshbasic_vert:X_,meshbasic_frag:Y_,meshlambert_vert:$_,meshlambert_frag:Z_,meshmatcap_vert:K_,meshmatcap_frag:J_,meshnormal_vert:Q_,meshnormal_frag:j_,meshphong_vert:ex,meshphong_frag:tx,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ox,points_frag:ax,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},Ee={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},_i={basic:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:dn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:dn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:dn([Ee.points,Ee.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:dn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:dn([Ee.common,Ee.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:dn([Ee.sprite,Ee.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:dn([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:dn([Ee.lights,Ee.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};_i.physical={uniforms:dn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Tc={r:0,b:0,g:0},Bs=new Dn,dx=new lt;function fx(i,e,t,n,s,r,o){let a=new it(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,S=g(y);S===null?p(a,l):S&&S.isColor&&(p(S,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===ra)?(h===void 0&&(h=new Qe(new Tn(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Os(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bs.copy(_.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(Bs)),h.material.toneMapped=xt.getTransfer(S.colorSpace)!==Tt,(d!==S||u!==S.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=S,u=S.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Qe(new Ui(2,2),new ii({name:"BackgroundMaterial",uniforms:Os(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=xt.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Tc,su(i)),n.buffers.color.setClear(Tc.r,Tc.g,Tc.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:b}}function px(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,C,P,N,F){let U=!1,O=d(N,P,C);r!==O&&(r=O,c(r.object)),U=f(v,N,P,F),U&&g(v,N,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(v,C,P,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,C,P){let N=P.wireframe===!0,F=n[v.id];F===void 0&&(F={},n[v.id]=F);let U=F[C.id];U===void 0&&(U={},F[C.id]=U);let O=U[N];return O===void 0&&(O=u(l()),U[N]=O),O}function u(v){let C=[],P=[],N=[];for(let F=0;F<t;F++)C[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:N,object:v,attributes:{},index:null}}function f(v,C,P,N){let F=r.attributes,U=C.attributes,O=0,W=P.getAttributes();for(let k in W)if(W[k].location>=0){let j=F[k],le=U[k];if(le===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),j===void 0||j.attribute!==le||le&&j.data!==le.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function g(v,C,P,N){let F={},U=C.attributes,O=0,W=P.getAttributes();for(let k in W)if(W[k].location>=0){let j=U[k];j===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(j=v.instanceColor));let le={};le.attribute=j,j&&j.data&&(le.data=j.data),F[k]=le,O++}r.attributes=F,r.attributesNum=O,r.index=N}function x(){let v=r.newAttributes;for(let C=0,P=v.length;C<P;C++)v[C]=0}function m(v){p(v,0)}function p(v,C){let P=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;P[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),F[v]!==C&&(i.vertexAttribDivisor(v,C),F[v]=C)}function b(){let v=r.newAttributes,C=r.enabledAttributes;for(let P=0,N=C.length;P<N;P++)C[P]!==v[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function y(v,C,P,N,F,U,O){O===!0?i.vertexAttribIPointer(v,C,P,F,U):i.vertexAttribPointer(v,C,P,N,F,U)}function _(v,C,P,N){x();let F=N.attributes,U=P.getAttributes(),O=C.defaultAttributeValues;for(let W in U){let k=U[W];if(k.location>=0){let Y=F[W];if(Y===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){let j=Y.normalized,le=Y.itemSize,Se=e.get(Y);if(Se===void 0)continue;let ge=Se.buffer,Ge=Se.type,Ye=Se.bytesPerElement,ne=Ge===i.INT||Ge===i.UNSIGNED_INT||Y.gpuType===Wl;if(Y.isInterleavedBufferAttribute){let oe=Y.data,Ce=oe.stride,Ue=Y.offset;if(oe.isInstancedInterleavedBuffer){for(let Pe=0;Pe<k.locationSize;Pe++)p(k.location+Pe,oe.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Pe=0;Pe<k.locationSize;Pe++)m(k.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let Pe=0;Pe<k.locationSize;Pe++)y(k.location+Pe,le/k.locationSize,Ge,j,Ce*Ye,(Ue+le/k.locationSize*Pe)*Ye,ne)}else{if(Y.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)p(k.location+oe,Y.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let oe=0;oe<k.locationSize;oe++)m(k.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let oe=0;oe<k.locationSize;oe++)y(k.location+oe,le/k.locationSize,Ge,j,le*Ye,le/k.locationSize*oe*Ye,ne)}}else if(O!==void 0){let j=O[W];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}b()}function S(){A();for(let v in n){let C=n[v];for(let P in C){let N=C[P];for(let F in N)h(N[F].object),delete N[F];delete C[P]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let P in C){let N=C[P];for(let F in N)h(N[F].object),delete N[F];delete C[P]}delete n[v.id]}function w(v){for(let C in n){let P=n[C];if(P[v.id]===void 0)continue;let N=P[v.id];for(let F in N)h(N[F].object),delete N[F];delete P[v.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function mx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function gx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Bn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ai&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==$n&&!A)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:T}}function _x(i){let e=this,t=null,n=0,s=!1,r=!1,o=new di,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,y=b*4,_=p.clippingState||null;l.value=_,_=h(g,u,y,f);for(let S=0;S!==y;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(d[y]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function xx(i){let e=new WeakMap;function t(o,a){return a===Vl?o.mapping=Ns:a===Hl&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vl||a===Hl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zr=4,tp=[.125,.215,.35,.446,.526,.582],Vs=20,cu=new ta,np=new it,hu=null,uu=0,du=0,fu=!1,zs=(1+Math.sqrt(5))/2,kr=1/zs,ip=[new D(-zs,kr,0),new D(zs,kr,0),new D(-kr,0,zs),new D(kr,0,zs),new D(0,zs,-kr),new D(0,zs,kr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],vx=new D,Cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=vx}=r;hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hu,uu,du),this._renderer.xr.enabled=fu,e.scissorTest=!1,Ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Fr,format:Bn,colorSpace:Es,depthBuffer:!1},s=sp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(r)),this._blurMaterial=Mx(r,e,t)}return s}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,cu)}_sceneToCubeUV(e,t,n,s,r){let l=new en(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(np),d.toneMapping=Vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new _t({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Qe(new Tn,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(np),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let S=this._cubeSize;Ec(s,_*S,y>2?S:0,S,S),d.setRenderTarget(s),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ns||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ec(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,cu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ip[(s-r-1)%ip.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Qe(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Vs;m>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vs}`);let p=[],b=0;for(let w=0;w<Vs;++w){let A=w/x,M=Math.exp(-A*A/2);p.push(M),w===0?b+=M:w<m&&(b+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let _=this._sizeLods[s],S=3*_*(s>y-zr?s-y+zr:0),T=4*(this._cubeSize-_);Ec(t,S,T,3*_,2*_),l.setRenderTarget(t),l.render(d,cu)}};function yx(i){let e=[],t=[],n=[],s=i,r=i-zr+1+tp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-zr?l=tp[o-i+zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){let w=T%3*2/3-1,A=T>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];b.set(M,x*g*T),y.set(u,m*g*T);let v=[T,T,T,T,T,T];_.set(v,p*g*T)}let S=new bt;S.setAttribute("position",new Rt(b,x)),S.setAttribute("uv",new Rt(y,m)),S.setAttribute("faceIndex",new Rt(_,p)),e.push(S),s>zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sp(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ec(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mx(i,e,t){let n=new Float32Array(Vs),s=new D(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function rp(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function op(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vl||l===Hl,h=l===Ns||l===Fs;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Cc(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Cc(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wx(i,e,t,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let y=0,_=b.length;y<_;y+=3){let S=b[y+0],T=b[y+1],w=b[y+2];u.push(S,T,T,w,w,S)}}else if(g!==void 0){let b=g.array;x=g.version;for(let y=0,_=b.length/3-1;y<_;y+=3){let S=y+0,T=y+1,w=y+2;u.push(S,T,T,w,w,S)}}else return;let m=new(iu(u)?Co:Ao)(u,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Tx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ex(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ax(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*S*4*d),w=new Eo(T,_,S,d);w.type=$n,w.needsUpdate=!0;let A=y*4;for(let v=0;v<d;v++){let C=m[v],P=p[v],N=b[v],F=_*S*4*v;for(let U=0;U<C.count;U++){let O=U*A;f===!0&&(s.fromBufferAttribute(C,U),T[F+O+0]=s.x,T[F+O+1]=s.y,T[F+O+2]=s.z,T[F+O+3]=0),g===!0&&(s.fromBufferAttribute(P,U),T[F+O+4]=s.x,T[F+O+5]=s.y,T[F+O+6]=s.z,T[F+O+7]=0),x===!0&&(s.fromBufferAttribute(N,U),T[F+O+8]=s.x,T[F+O+9]=s.y,T[F+O+10]=s.z,T[F+O+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new xe(_,S)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Cx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Tp=new hn,ap=new Fo(1,1),Ep=new Eo,Ap=new pl,Cp=new Io,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),dp=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lp[s];if(r===void 0&&(r=new Float32Array(s),lp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=cp[e];t===void 0&&(t=new Int32Array(e),cp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;dp.set(n),i.uniformMatrix2fv(this.addr,!1,dp),qt(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;up.set(n),i.uniformMatrix3fv(this.addr,!1,up),qt(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;hp.set(n),i.uniformMatrix4fv(this.addr,!1,hp),qt(t,n)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ap.compareFunction=eu,r=ap):r=Tp,t.setTexture2D(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ap,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cp,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ep,s)}function $x(i){switch(i){case 5126:return Rx;case 35664:return Ix;case 35665:return Px;case 35666:return Lx;case 35674:return Dx;case 35675:return Ux;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return zx;case 36294:return Vx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Zx(i,e){i.uniform1fv(this.addr,e)}function Kx(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jx(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function Qx(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function jx(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ev(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tv(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nv(i,e){i.uniform1iv(this.addr,e)}function iv(i,e){i.uniform2iv(this.addr,e)}function sv(i,e){i.uniform3iv(this.addr,e)}function rv(i,e){i.uniform4iv(this.addr,e)}function ov(i,e){i.uniform1uiv(this.addr,e)}function av(i,e){i.uniform2uiv(this.addr,e)}function lv(i,e){i.uniform3uiv(this.addr,e)}function cv(i,e){i.uniform4uiv(this.addr,e)}function hv(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tp,r[o])}function uv(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ap,r[o])}function dv(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cp,r[o])}function fv(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ep,r[o])}function pv(i){switch(i){case 5126:return Zx;case 35664:return Kx;case 35665:return Jx;case 35666:return Qx;case 35674:return jx;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function fp(i,e){i.seq.push(e),i.map[e.id]=e}function mv(i,e,t){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),o=pu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fp(t,c===void 0?new mu(a,i,e):new gu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new _u(a),fp(t,d)),t=d}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gv=37297,_v=0;function xv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mp=new ct;function vv(i){xt._getMatrix(mp,xt.workingColorSpace,i);let e=`mat3( ${mp.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xv(i.getShaderSource(e),a)}else return r}function yv(i,e){let t=vv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mv(i,e){let t;switch(e){case wf:t="Linear";break;case Tf:t="Reinhard";break;case Ef:t="Cineon";break;case Af:t="ACESFilmic";break;case Rf:t="AgX";break;case If:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new D;function bv(){xt.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function wv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function da(i){return i!==""}function _p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(Ev,Cv)}var Av=new Map;function Cv(i,e){let t=dt[e];if(t===void 0){let n=Av.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xu(t)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vp(i){return i.replace(Rv,Iv)}function Iv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Pv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Fs:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fs&&(e="ENVMAP_MODE_REFRACTION"),e}function Uv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wh:e="ENVMAP_BLENDING_MULTIPLY";break;case bf:e="ENVMAP_BLENDING_MIX";break;case Sf:e="ENVMAP_BLENDING_ADD";break}return e}function Nv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Pv(t),c=Lv(t),h=Dv(t),d=Uv(t),u=Nv(t),f=Sv(t),g=wv(r),x=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(da).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(da).join(`
`),p.length>0&&(p+=`
`)):(m=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=xu(o),o=_p(o,t),o=xp(o,t),a=xu(a),a=_p(a,t),a=xp(a,t),o=vp(o),a=vp(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+m+o,_=b+p+a,S=pp(s,s.VERTEX_SHADER,y),T=pp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(S)||"",F=s.getShaderInfoLog(T)||"",U=P.trim(),O=N.trim(),W=F.trim(),k=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let j=gp(s,S,"vertex"),le=gp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+j+`
`+le)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||W==="")&&(Y=!1);Y&&(C.diagnostics={runnable:k,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(S),s.deleteShader(T),A=new Vr(s,x),M=Tv(s,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,gv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var Ov=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=Ov++,this.code=e,this.usedTimes=0}};function Bv(i,e,t,n,s,r,o){let a=new Er,l=new vu,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,C,P,N){let F=P.fog,U=N.geometry,O=M.isMeshStandardMaterial?P.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),k=W&&W.mapping===ra?W.image.height:null,Y=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,le=j!==void 0?j.length:0,Se=0;U.morphAttributes.position!==void 0&&(Se=1),U.morphAttributes.normal!==void 0&&(Se=2),U.morphAttributes.color!==void 0&&(Se=3);let ge,Ge,Ye,ne;if(Y){let yt=_i[Y];ge=yt.vertexShader,Ge=yt.fragmentShader}else ge=M.vertexShader,Ge=M.fragmentShader,l.update(M),Ye=l.getVertexShaderID(M),ne=l.getFragmentShaderID(M);let oe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,Pe=N.isBatchedMesh===!0,re=!!M.map,Ie=!!M.matcap,L=!!W,te=!!M.aoMap,Z=!!M.lightMap,Q=!!M.bumpMap,se=!!M.normalMap,de=!!M.displacementMap,ue=!!M.emissiveMap,ve=!!M.metalnessMap,tt=!!M.roughnessMap,nt=M.anisotropy>0,I=M.clearcoat>0,E=M.dispersion>0,G=M.iridescence>0,ee=M.sheen>0,he=M.transmission>0,ie=nt&&!!M.anisotropyMap,He=I&&!!M.clearcoatMap,ye=I&&!!M.clearcoatNormalMap,Oe=I&&!!M.clearcoatRoughnessMap,Be=G&&!!M.iridescenceMap,fe=G&&!!M.iridescenceThicknessMap,Re=ee&&!!M.sheenColorMap,Ke=ee&&!!M.sheenRoughnessMap,We=!!M.specularMap,we=!!M.specularColorMap,at=!!M.specularIntensityMap,B=he&&!!M.transmissionMap,_e=he&&!!M.thicknessMap,Me=!!M.gradientMap,De=!!M.alphaMap,pe=M.alphaTest>0,ae=!!M.alphaHash,ke=!!M.extensions,rt=Vi;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Et={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:Ge,defines:M.defines,customVertexShaderID:Ye,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Es,alphaToCoverage:!!M.alphaToCoverage,map:re,matcap:Ie,envMap:L,envMapMode:L&&W.mapping,envMapCubeUVHeight:k,aoMap:te,lightMap:Z,bumpMap:Q,normalMap:se,displacementMap:u&&de,emissiveMap:ue,normalMapObjectSpace:se&&M.normalMapType===Ff,normalMapTangentSpace:se&&M.normalMapType===jh,metalnessMap:ve,roughnessMap:tt,anisotropy:nt,anisotropyMap:ie,clearcoat:I,clearcoatMap:He,clearcoatNormalMap:ye,clearcoatRoughnessMap:Oe,dispersion:E,iridescence:G,iridescenceMap:Be,iridescenceThicknessMap:fe,sheen:ee,sheenColorMap:Re,sheenRoughnessMap:Ke,specularMap:We,specularColorMap:we,specularIntensityMap:at,transmission:he,transmissionMap:B,thicknessMap:_e,gradientMap:Me,opaque:M.transparent===!1&&M.blending===ws&&M.alphaToCoverage===!1,alphaMap:De,alphaTest:pe,alphaHash:ae,combine:M.combine,mapUv:re&&x(M.map.channel),aoMapUv:te&&x(M.aoMap.channel),lightMapUv:Z&&x(M.lightMap.channel),bumpMapUv:Q&&x(M.bumpMap.channel),normalMapUv:se&&x(M.normalMap.channel),displacementMapUv:de&&x(M.displacementMap.channel),emissiveMapUv:ue&&x(M.emissiveMap.channel),metalnessMapUv:ve&&x(M.metalnessMap.channel),roughnessMapUv:tt&&x(M.roughnessMap.channel),anisotropyMapUv:ie&&x(M.anisotropyMap.channel),clearcoatMapUv:He&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(M.sheenRoughnessMap.channel),specularMapUv:We&&x(M.specularMap.channel),specularColorMapUv:we&&x(M.specularColorMap.channel),specularIntensityMapUv:at&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:_e&&x(M.thicknessMap.channel),alphaMapUv:De&&x(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(se||nt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(re||De),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ce,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Se,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:re&&M.map.isVideoTexture===!0&&xt.getTransfer(M.map.colorSpace)===Tt,decodeVideoTextureEmissive:ue&&M.emissiveMap.isVideoTexture===!0&&xt.getTransfer(M.emissiveMap.colorSpace)===Tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===zt,flipSided:M.side===tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let v=g[M.type],C;if(v){let P=_i[v];C=Yf.clone(P.uniforms)}else C=M.uniforms;return C}function S(M,v){let C;for(let P=0,N=h.length;P<N;P++){let F=h[P];if(F.cacheKey===v){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Fv(i,v,M,r),h.push(C)),C}function T(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:A}}function kv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,u,f,g,x,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||zv),n.length>1&&n.sort(u||Mp),s.length>1&&s.sort(u||Mp)}function h(){for(let d=e,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Vv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new bp,i.set(n,[o])):s>=r.length?(o=new bp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new it};break;case"SpotLight":t={position:new D,direction:new D,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wv=0;function qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xv(i){let e=new Hv,t=Gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new lt,o=new lt;function a(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,y=0,_=0,S=0,T=0,w=0;c.sort(qv);for(let M=0,v=c.length;M<v;M++){let C=c[M],P=C.color,N=C.intensity,F=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*N,d+=P.g*N,u+=P.b*N;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],N);w++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,k=t.get(C);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=O,f++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(P).multiplyScalar(N),O.distance=F,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;let W=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,W.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=W.matrix,C.castShadow){let k=t.get(C);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=U,_++}x++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(P).multiplyScalar(N),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let W=C.shadow,k=t.get(C);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=O,g++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(N),O.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==S||A.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=S,A.numLightProbes=w,n.version=Wv++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Sp(i){let e=new Xv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Yv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Sp(i),e.set(s,[a])):r>=o.length?(a=new Sp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Kv(i,e,t){let n=new Rr,s=new xe,r=new xe,o=new Mt,a=new wl({depthPacking:Nf}),l=new Tl,c={},h=t.maxTextureSize,d={[Pi]:tn,[tn]:Pi,[zt]:zt},u=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:$v,fragmentShader:Zv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let p=this.type;this.render=function(T,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(zi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==gi&&this.type===gi,F=p===gi&&this.type!==gi;for(let U=0,O=T.length;U<O;U++){let W=T[U],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||N===!0||F===!0){let le=this.type!==gi?{minFilter:wn,magFilter:wn}:{};k.map!==null&&k.map.dispose(),k.map=new fi(s.x,s.y,le),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let j=k.getViewportCount();for(let le=0;le<j;le++){let Se=k.getViewport(le);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),P.viewport(o),k.updateMatrices(W,le),n=k.getFrustum(),_(w,A,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===gi&&b(k,A),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,C)};function b(T,w){let A=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new fi(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,A,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,A,f,x,null)}function y(T,w,A,M){let v=null,C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)v=C;else if(v=A.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=v.uuid,N=w.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let U=F[N];U===void 0&&(U=v.clone(),F[N]=U,w.addEventListener("dispose",S)),v=U}if(v.visible=w.visible,v.wireframe=w.wireframe,M===gi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:d[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=i.properties.get(v);P.light=A}return v}function _(T,w,A,M,v){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===gi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let N=e.update(T),F=T.material;if(Array.isArray(F)){let U=N.groups;for(let O=0,W=U.length;O<W;O++){let k=U[O],Y=F[k.materialIndex];if(Y&&Y.visible){let j=y(T,Y,M,v);T.onBeforeShadow(i,T,w,A,N,j,k),i.renderBufferDirect(A,null,N,j,T,k),T.onAfterShadow(i,T,w,A,N,j,k)}}}else if(F.visible){let U=y(T,F,M,v);T.onBeforeShadow(i,T,w,A,N,U,null),i.renderBufferDirect(A,null,N,U,T,null),T.onAfterShadow(i,T,w,A,N,U,null)}}let P=T.children;for(let N=0,F=P.length;N<F;N++)_(P[N],w,A,M,v)}function S(T){T.target.removeEventListener("dispose",S);for(let A in c){let M=c[A],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Jv={[Ul]:Nl,[Fl]:kl,[Ol]:zl,[Ts]:Bl,[Nl]:Ul,[kl]:Fl,[zl]:Ol,[Bl]:Ts};function Qv(i,e){function t(){let B=!1,_e=new Mt,Me=null,De=new Mt(0,0,0,0);return{setMask:function(pe){Me!==pe&&!B&&(i.colorMask(pe,pe,pe,pe),Me=pe)},setLocked:function(pe){B=pe},setClear:function(pe,ae,ke,rt,Et){Et===!0&&(pe*=rt,ae*=rt,ke*=rt),_e.set(pe,ae,ke,rt),De.equals(_e)===!1&&(i.clearColor(pe,ae,ke,rt),De.copy(_e))},reset:function(){B=!1,Me=null,De.set(-1,0,0,0)}}}function n(){let B=!1,_e=!1,Me=null,De=null,pe=null;return{setReversed:function(ae){if(_e!==ae){let ke=e.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),_e=ae;let rt=pe;pe=null,this.setClear(rt)}},getReversed:function(){return _e},setTest:function(ae){ae?oe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(ae){Me!==ae&&!B&&(i.depthMask(ae),Me=ae)},setFunc:function(ae){if(_e&&(ae=Jv[ae]),De!==ae){switch(ae){case Ul:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=ae}},setLocked:function(ae){B=ae},setClear:function(ae){pe!==ae&&(_e&&(ae=1-ae),i.clearDepth(ae),pe=ae)},reset:function(){B=!1,Me=null,De=null,pe=null,_e=!1}}}function s(){let B=!1,_e=null,Me=null,De=null,pe=null,ae=null,ke=null,rt=null,Et=null;return{setTest:function(yt){B||(yt?oe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(yt){_e!==yt&&!B&&(i.stencilMask(yt),_e=yt)},setFunc:function(yt,$,Qt){(Me!==yt||De!==$||pe!==Qt)&&(i.stencilFunc(yt,$,Qt),Me=yt,De=$,pe=Qt)},setOp:function(yt,$,Qt){(ae!==yt||ke!==$||rt!==Qt)&&(i.stencilOp(yt,$,Qt),ae=yt,ke=$,rt=Qt)},setLocked:function(yt){B=yt},setClear:function(yt){Et!==yt&&(i.clearStencil(yt),Et=yt)},reset:function(){B=!1,_e=null,Me=null,De=null,pe=null,ae=null,ke=null,rt=null,Et=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,y=null,_=null,S=null,T=null,w=new it(0,0,0),A=0,M=!1,v=null,C=null,P=null,N=null,F=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=W>=2);let Y=null,j={},le=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),ge=new Mt().fromArray(le),Ge=new Mt().fromArray(Se);function Ye(B,_e,Me,De){let pe=new Uint8Array(4),ae=i.createTexture();i.bindTexture(B,ae),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Me;ke++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(_e+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ae}let ne={};ne[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(Ts),Q(!1),se(Vh),oe(i.CULL_FACE),te(zi);function oe(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ce(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ue(B,_e){return d[B]!==_e?(i.bindFramebuffer(B,_e),d[B]=_e,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_e),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function Pe(B,_e){let Me=f,De=!1;if(B){Me=u.get(_e),Me===void 0&&(Me=[],u.set(_e,Me));let pe=B.textures;if(Me.length!==pe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,ke=pe.length;ae<ke;ae++)Me[ae]=i.COLOR_ATTACHMENT0+ae;Me.length=pe.length,De=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,De=!0);De&&i.drawBuffers(Me)}function re(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let Ie={[ss]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};Ie[af]=i.MIN,Ie[lf]=i.MAX;let L={[cf]:i.ZERO,[hf]:i.ONE,[uf]:i.SRC_COLOR,[ol]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[ff]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function te(B,_e,Me,De,pe,ae,ke,rt,Et,yt){if(B===zi){x===!0&&(Ce(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),B!==sf){if(B!==m||yt!==M){if((p!==ss||_!==ss)&&(i.blendEquation(i.FUNC_ADD),p=ss,_=ss),yt)switch(B){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,y=null,S=null,T=null,w.set(0,0,0),A=0,m=B,M=yt}return}pe=pe||_e,ae=ae||Me,ke=ke||De,(_e!==p||pe!==_)&&(i.blendEquationSeparate(Ie[_e],Ie[pe]),p=_e,_=pe),(Me!==b||De!==y||ae!==S||ke!==T)&&(i.blendFuncSeparate(L[Me],L[De],L[ae],L[ke]),b=Me,y=De,S=ae,T=ke),(rt.equals(w)===!1||Et!==A)&&(i.blendColor(rt.r,rt.g,rt.b,Et),w.copy(rt),A=Et),m=B,M=!1}function Z(B,_e){B.side===zt?Ce(i.CULL_FACE):oe(i.CULL_FACE);let Me=B.side===tn;_e&&(Me=!Me),Q(Me),B.blending===ws&&B.transparent===!1?te(zi):te(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let De=B.stencilWrite;a.setTest(De),De&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ue(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(B){v!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),v=B)}function se(B){B!==ef?(oe(i.CULL_FACE),B!==C&&(B===Vh?i.cullFace(i.BACK):B===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),C=B}function de(B){B!==P&&(O&&i.lineWidth(B),P=B)}function ue(B,_e,Me){B?(oe(i.POLYGON_OFFSET_FILL),(N!==_e||F!==Me)&&(i.polygonOffset(_e,Me),N=_e,F=Me)):Ce(i.POLYGON_OFFSET_FILL)}function ve(B){B?oe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function tt(B){B===void 0&&(B=i.TEXTURE0+U-1),Y!==B&&(i.activeTexture(B),Y=B)}function nt(B,_e,Me){Me===void 0&&(Y===null?Me=i.TEXTURE0+U-1:Me=Y);let De=j[Me];De===void 0&&(De={type:void 0,texture:void 0},j[Me]=De),(De.type!==B||De.texture!==_e)&&(Y!==Me&&(i.activeTexture(Me),Y=Me),i.bindTexture(B,_e||ne[B]),De.type=B,De.texture=_e)}function I(){let B=j[Y];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(B){ge.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ge.copy(B))}function Ke(B){Ge.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ge.copy(B))}function We(B,_e){let Me=c.get(_e);Me===void 0&&(Me=new WeakMap,c.set(_e,Me));let De=Me.get(B);De===void 0&&(De=i.getUniformBlockIndex(_e,B.name),Me.set(B,De))}function we(B,_e){let De=c.get(_e).get(B);l.get(_e)!==De&&(i.uniformBlockBinding(_e,De,B.__bindingPointIndex),l.set(_e,De))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,j={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,y=null,_=null,S=null,T=null,w=new it(0,0,0),A=0,M=!1,v=null,C=null,P=null,N=null,F=null,ge.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Ce,bindFramebuffer:Ue,drawBuffers:Pe,useProgram:re,setBlending:te,setMaterial:Z,setFlipSided:Q,setCullFace:se,setLineWidth:de,setPolygonOffset:ue,setScissorTest:ve,activeTexture:tt,bindTexture:nt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Be,texImage3D:fe,updateUBOMapping:We,uniformBlockBinding:we,texStorage2D:ye,texStorage3D:Oe,texSubImage2D:ee,texSubImage3D:he,compressedTexSubImage2D:ie,compressedTexSubImage3D:He,scissor:Re,viewport:Ke,reset:at}}function jv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return f?new OffscreenCanvas(I,E):Sr("canvas")}function x(I,E,G){let ee=1,he=nt(I);if((he.width>G||he.height>G)&&(ee=G/Math.max(he.width,he.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ie=Math.floor(ee*he.width),He=Math.floor(ee*he.height);d===void 0&&(d=g(ie,He));let ye=E?g(ie,He):d;return ye.width=ie,ye.height=He,ye.getContext("2d").drawImage(I,0,0,ie,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ie+"x"+He+")."),ye}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,E,G,ee,he=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ie=E;if(E===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),E===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),E===i.RGBA){let He=he?wo:xt.getTransfer(ee);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=He===Tt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(I,E){let G;return I?E===null||E===as||E===Or?G=i.DEPTH24_STENCIL8:E===$n?G=i.DEPTH32F_STENCIL8:E===Nr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===as||E===Or?G=i.DEPTH_COMPONENT24:E===$n?G=i.DEPTH_COMPONENT32F:E===Nr&&(G=i.DEPTH_COMPONENT16),G}function S(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==wn&&I.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function T(I){let E=I.target;E.removeEventListener("dispose",T),A(E),E.isVideoTexture&&h.delete(E)}function w(I){let E=I.target;E.removeEventListener("dispose",w),v(E)}function A(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,ee=u.get(G);if(ee){let he=ee[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(I),Object.keys(ee).length===0&&u.delete(G)}n.remove(I)}function M(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,ee=u.get(G);delete ee[E.__cacheKey],o.memory.textures--}function v(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let he=0;he<E.__webglFramebuffer[ee].length;he++)i.deleteFramebuffer(E.__webglFramebuffer[ee][he]);else i.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[ee]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=I.textures;for(let ee=0,he=G.length;ee<he;ee++){let ie=n.get(G[ee]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(G[ee])}n.remove(I)}let C=0;function P(){C=0}function N(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function F(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function U(I,E){let G=n.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function O(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ne(G,I,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function W(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ne(G,I,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function k(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){oe(G,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Y={[ll]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},j={[wn]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},le={[Of]:i.NEVER,[Gf]:i.ALWAYS,[Bf]:i.LESS,[eu]:i.LEQUAL,[kf]:i.EQUAL,[Hf]:i.GEQUAL,[zf]:i.GREATER,[Vf]:i.NOTEQUAL};function Se(I,E){if(E.type===$n&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===Gl||E.magFilter===oa||E.magFilter===os||E.minFilter===Ln||E.minFilter===Gl||E.minFilter===oa||E.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,j[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===wn||E.minFilter!==oa&&E.minFilter!==os||E.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ge(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",T));let ee=E.source,he=u.get(ee);he===void 0&&(he={},u.set(ee,he));let ie=F(E);if(ie!==I.__cacheKey){he[ie]===void 0&&(he[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),he[ie].usedTimes++;let He=he[I.__cacheKey];He!==void 0&&(he[I.__cacheKey].usedTimes--,He.usedTimes===0&&M(E)),I.__cacheKey=ie,I.__webglTexture=he[ie].texture}return G}function Ge(I,E,G){return Math.floor(Math.floor(I/G)/E)}function Ye(I,E,G,ee){let ie=I.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,ee,E.data);else{ie.sort((fe,Re)=>fe.start-Re.start);let He=0;for(let fe=1;fe<ie.length;fe++){let Re=ie[He],Ke=ie[fe],We=Re.start+Re.count,we=Ge(Ke.start,E.width,4),at=Ge(Re.start,E.width,4);Ke.start<=We+1&&we===at&&Ge(Ke.start+Ke.count-1,E.width,4)===we?Re.count=Math.max(Re.count,Ke.start+Ke.count-Re.start):(++He,ie[He]=Ke)}ie.length=He+1;let ye=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let fe=0,Re=ie.length;fe<Re;fe++){let Ke=ie[fe],We=Math.floor(Ke.start/4),we=Math.ceil(Ke.count/4),at=We%E.width,B=Math.floor(We/E.width),_e=we,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,at,B,_e,Me,G,ee,E.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function ne(I,E,G){let ee=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=i.TEXTURE_3D);let he=ge(I,E),ie=E.source;t.bindTexture(ee,I.__webglTexture,i.TEXTURE0+G);let He=n.get(ie);if(ie.version!==He.__version||he===!0){t.activeTexture(i.TEXTURE0+G);let ye=xt.getPrimaries(xt.workingColorSpace),Oe=E.colorSpace===Hi?null:xt.getPrimaries(E.colorSpace),Be=E.colorSpace===Hi||ye===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let fe=x(E.image,!1,s.maxTextureSize);fe=tt(E,fe);let Re=r.convert(E.format,E.colorSpace),Ke=r.convert(E.type),We=y(E.internalFormat,Re,Ke,E.colorSpace,E.isVideoTexture);Se(ee,E);let we,at=E.mipmaps,B=E.isVideoTexture!==!0,_e=He.__version===void 0||he===!0,Me=ie.dataReady,De=S(E,fe);if(E.isDepthTexture)We=_(E.format===Br,E.type),_e&&(B?t.texStorage2D(i.TEXTURE_2D,1,We,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,We,fe.width,fe.height,0,Re,Ke,null));else if(E.isDataTexture)if(at.length>0){B&&_e&&t.texStorage2D(i.TEXTURE_2D,De,We,at[0].width,at[0].height);for(let pe=0,ae=at.length;pe<ae;pe++)we=at[pe],B?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,we.width,we.height,Re,Ke,we.data):t.texImage2D(i.TEXTURE_2D,pe,We,we.width,we.height,0,Re,Ke,we.data);E.generateMipmaps=!1}else B?(_e&&t.texStorage2D(i.TEXTURE_2D,De,We,fe.width,fe.height),Me&&Ye(E,fe,Re,Ke)):t.texImage2D(i.TEXTURE_2D,0,We,fe.width,fe.height,0,Re,Ke,fe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,We,at[0].width,at[0].height,fe.depth);for(let pe=0,ae=at.length;pe<ae;pe++)if(we=at[pe],E.format!==Bn)if(Re!==null)if(B){if(Me)if(E.layerUpdates.size>0){let ke=lu(we.width,we.height,E.format,E.type);for(let rt of E.layerUpdates){let Et=we.data.subarray(rt*ke/we.data.BYTES_PER_ELEMENT,(rt+1)*ke/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,rt,we.width,we.height,1,Re,Et)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,we.width,we.height,fe.depth,Re,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,We,we.width,we.height,fe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,we.width,we.height,fe.depth,Re,Ke,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,We,we.width,we.height,fe.depth,0,Re,Ke,we.data)}else{B&&_e&&t.texStorage2D(i.TEXTURE_2D,De,We,at[0].width,at[0].height);for(let pe=0,ae=at.length;pe<ae;pe++)we=at[pe],E.format!==Bn?Re!==null?B?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,we.width,we.height,Re,we.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,We,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,we.width,we.height,Re,Ke,we.data):t.texImage2D(i.TEXTURE_2D,pe,We,we.width,we.height,0,Re,Ke,we.data)}else if(E.isDataArrayTexture)if(B){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,We,fe.width,fe.height,fe.depth),Me)if(E.layerUpdates.size>0){let pe=lu(fe.width,fe.height,E.format,E.type);for(let ae of E.layerUpdates){let ke=fe.data.subarray(ae*pe/fe.data.BYTES_PER_ELEMENT,(ae+1)*pe/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,fe.width,fe.height,1,Re,Ke,ke)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ke,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,fe.width,fe.height,fe.depth,0,Re,Ke,fe.data);else if(E.isData3DTexture)B?(_e&&t.texStorage3D(i.TEXTURE_3D,De,We,fe.width,fe.height,fe.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ke,fe.data)):t.texImage3D(i.TEXTURE_3D,0,We,fe.width,fe.height,fe.depth,0,Re,Ke,fe.data);else if(E.isFramebufferTexture){if(_e)if(B)t.texStorage2D(i.TEXTURE_2D,De,We,fe.width,fe.height);else{let pe=fe.width,ae=fe.height;for(let ke=0;ke<De;ke++)t.texImage2D(i.TEXTURE_2D,ke,We,pe,ae,0,Re,Ke,null),pe>>=1,ae>>=1}}else if(at.length>0){if(B&&_e){let pe=nt(at[0]);t.texStorage2D(i.TEXTURE_2D,De,We,pe.width,pe.height)}for(let pe=0,ae=at.length;pe<ae;pe++)we=at[pe],B?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Re,Ke,we):t.texImage2D(i.TEXTURE_2D,pe,We,Re,Ke,we);E.generateMipmaps=!1}else if(B){if(_e){let pe=nt(fe);t.texStorage2D(i.TEXTURE_2D,De,We,pe.width,pe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ke,fe)}else t.texImage2D(i.TEXTURE_2D,0,We,Re,Ke,fe);m(E)&&p(ee),He.__version=ie.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function oe(I,E,G){if(E.image.length!==6)return;let ee=ge(I,E),he=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ie=n.get(he);if(he.version!==ie.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let He=xt.getPrimaries(xt.workingColorSpace),ye=E.colorSpace===Hi?null:xt.getPrimaries(E.colorSpace),Oe=E.colorSpace===Hi||He===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Be=E.isCompressedTexture||E.image[0].isCompressedTexture,fe=E.image[0]&&E.image[0].isDataTexture,Re=[];for(let ae=0;ae<6;ae++)!Be&&!fe?Re[ae]=x(E.image[ae],!0,s.maxCubemapSize):Re[ae]=fe?E.image[ae].image:E.image[ae],Re[ae]=tt(E,Re[ae]);let Ke=Re[0],We=r.convert(E.format,E.colorSpace),we=r.convert(E.type),at=y(E.internalFormat,We,we,E.colorSpace),B=E.isVideoTexture!==!0,_e=ie.__version===void 0||ee===!0,Me=he.dataReady,De=S(E,Ke);Se(i.TEXTURE_CUBE_MAP,E);let pe;if(Be){B&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,at,Ke.width,Ke.height);for(let ae=0;ae<6;ae++){pe=Re[ae].mipmaps;for(let ke=0;ke<pe.length;ke++){let rt=pe[ke];E.format!==Bn?We!==null?B?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,0,0,rt.width,rt.height,We,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,at,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,0,0,rt.width,rt.height,We,we,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,at,rt.width,rt.height,0,We,we,rt.data)}}}else{if(pe=E.mipmaps,B&&_e){pe.length>0&&De++;let ae=nt(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,at,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(fe){B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Re[ae].width,Re[ae].height,We,we,Re[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,at,Re[ae].width,Re[ae].height,0,We,we,Re[ae].data);for(let ke=0;ke<pe.length;ke++){let Et=pe[ke].image[ae].image;B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,0,0,Et.width,Et.height,We,we,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,at,Et.width,Et.height,0,We,we,Et.data)}}else{B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,We,we,Re[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,at,We,we,Re[ae]);for(let ke=0;ke<pe.length;ke++){let rt=pe[ke];B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,0,0,We,we,rt.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,at,We,we,rt.image[ae])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),ie.__version=he.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ce(I,E,G,ee,he,ie){let He=r.convert(G.format,G.colorSpace),ye=r.convert(G.type),Oe=y(G.internalFormat,He,ye,G.colorSpace),Be=n.get(E),fe=n.get(G);if(fe.__renderTarget=E,!Be.__hasExternalTextures){let Re=Math.max(1,E.width>>ie),Ke=Math.max(1,E.height>>ie);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ie,Oe,Re,Ke,E.depth,0,He,ye,null):t.texImage2D(he,ie,Oe,Re,Ke,0,He,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ue(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,he,fe.__webglTexture,0,de(E)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,he,fe.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ee=E.depthTexture,he=ee&&ee.isDepthTexture?ee.type:null,ie=_(E.stencilBuffer,he),He=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=de(E);ue(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ie,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,I)}else{let ee=E.textures;for(let he=0;he<ee.length;he++){let ie=ee[he],He=r.convert(ie.format,ie.colorSpace),ye=r.convert(ie.type),Oe=y(ie.internalFormat,He,ye,ie.colorSpace),Be=de(E);G&&ue(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Oe,E.width,E.height):ue(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(E.depthTexture);ee.__renderTarget=E,(!ee.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let he=ee.__webglTexture,ie=de(E);if(E.depthTexture.format===Mr)ue(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(E.depthTexture.format===Br)ue(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function re(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ee=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",he)};ee.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=ee}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ee=I.texture.mipmaps;ee&&ee.length>0?Pe(E.__webglFramebuffer[0],I):Pe(E.__webglFramebuffer,I)}else if(G){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=i.createRenderbuffer(),Ue(E.__webglDepthbuffer[ee],I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ie)}}else{let ee=I.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ue(E.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(I,E,G){let ee=n.get(I);E!==void 0&&Ce(ee.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&re(I)}function L(I){let E=I.texture,G=n.get(I),ee=n.get(E);I.addEventListener("dispose",w);let he=I.textures,ie=I.isWebGLCubeRenderTarget===!0,He=he.length>1;if(He||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=E.version,o.memory.textures++),ie){G.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ye]=[];for(let Oe=0;Oe<E.mipmaps.length;Oe++)G.__webglFramebuffer[ye][Oe]=i.createFramebuffer()}else G.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)G.__webglFramebuffer[ye]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(He)for(let ye=0,Oe=he.length;ye<Oe;ye++){let Be=n.get(he[ye]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ue(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ye=0;ye<he.length;ye++){let Oe=he[ye];G.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ye]);let Be=r.convert(Oe.format,Oe.colorSpace),fe=r.convert(Oe.type),Re=y(Oe.internalFormat,Be,fe,Oe.colorSpace,I.isXRRenderTarget===!0),Ke=de(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Re,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,G.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Se(i.TEXTURE_CUBE_MAP,E);for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0)for(let Oe=0;Oe<E.mipmaps.length;Oe++)Ce(G.__webglFramebuffer[ye][Oe],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Oe);else Ce(G.__webglFramebuffer[ye],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let ye=0,Oe=he.length;ye<Oe;ye++){let Be=he[ye],fe=n.get(Be),Re=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,fe.__webglTexture),Se(Re,Be),Ce(G.__webglFramebuffer,I,Be,i.COLOR_ATTACHMENT0+ye,Re,0),m(Be)&&p(Re)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ee.__webglTexture),Se(ye,E),E.mipmaps&&E.mipmaps.length>0)for(let Oe=0;Oe<E.mipmaps.length;Oe++)Ce(G.__webglFramebuffer[Oe],I,E,i.COLOR_ATTACHMENT0,ye,Oe);else Ce(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ye,0);m(E)&&p(ye),t.unbindTexture()}I.depthBuffer&&re(I)}function te(I){let E=I.textures;for(let G=0,ee=E.length;G<ee;G++){let he=E[G];if(m(he)){let ie=b(I),He=n.get(he).__webglTexture;t.bindTexture(ie,He),p(ie),t.unbindTexture()}}}let Z=[],Q=[];function se(I){if(I.samples>0){if(ue(I)===!1){let E=I.textures,G=I.width,ee=I.height,he=i.COLOR_BUFFER_BIT,ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(I),ye=E.length>1;if(ye)for(let Be=0;Be<E.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);let Oe=I.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Be=0;Be<E.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[Be]);let fe=n.get(E[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,G,ee,0,0,G,ee,he,i.NEAREST),l===!0&&(Z.length=0,Q.length=0,Z.push(i.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Z.push(ie),Q.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Be=0;Be<E.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,He.__webglColorRenderbuffer[Be]);let fe=n.get(E[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function de(I){return Math.min(s.maxSamples,I.samples)}function ue(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ve(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function tt(I,E){let G=I.colorSpace,ee=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Es&&G!==Hi&&(xt.getTransfer(G)===Tt?(ee!==Bn||he!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=Ie,this.setupRenderTarget=L,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ue}function ey(i,e){function t(n,s=Hi){let r,o=xt.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Bn)return i.RGBA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Qh)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jl||n===Ql||n===jl||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===vc||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===bc||n===Sc||n===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ii({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Mu,p={},b=t.getContextAttributes(),y=null,_=null,S=[],T=[],w=new xe,A=null,M=new en;M.viewport=new Mt;let v=new en;v.viewport=new Mt;let C=[M,v],P=new Dl,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let oe=S[ne];return oe===void 0&&(oe=new Ar,S[ne]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ne){let oe=S[ne];return oe===void 0&&(oe=new Ar,S[ne]=oe),oe.getGripSpace()},this.getHand=function(ne){let oe=S[ne];return oe===void 0&&(oe=new Ar,S[ne]=oe),oe.getHandSpace()};function U(ne){let oe=T.indexOf(ne.inputSource);if(oe===-1)return;let Ce=S[oe];Ce!==void 0&&(Ce.update(ne.inputSource,ne.frame,c||o),Ce.dispatchEvent({type:ne.type,data:ne.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let ne=0;ne<S.length;ne++){let oe=T[ne];oe!==null&&(T[ne]=null,S[ne].disconnect(oe))}N=null,F=null,m.reset();for(let ne in p)delete p[ne];e.setRenderTarget(y),f=null,u=null,d=null,s=null,_=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ue=null,Pe=null;b.depth&&(Pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=b.stencil?Br:Mr,Ue=b.stencil?Or:as);let re={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new fi(u.textureWidth,u.textureHeight,{format:Bn,type:ai,depthTexture:new Fo(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new fi(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(ne){for(let oe=0;oe<ne.removed.length;oe++){let Ce=ne.removed[oe],Ue=T.indexOf(Ce);Ue>=0&&(T[Ue]=null,S[Ue].disconnect(Ce))}for(let oe=0;oe<ne.added.length;oe++){let Ce=ne.added[oe],Ue=T.indexOf(Ce);if(Ue===-1){for(let re=0;re<S.length;re++)if(re>=T.length){T.push(Ce),Ue=re;break}else if(T[re]===null){T[re]=Ce,Ue=re;break}if(Ue===-1)break}let Pe=S[Ue];Pe&&Pe.connect(Ce)}}let k=new D,Y=new D;function j(ne,oe,Ce){k.setFromMatrixPosition(oe.matrixWorld),Y.setFromMatrixPosition(Ce.matrixWorld);let Ue=k.distanceTo(Y),Pe=oe.projectionMatrix.elements,re=Ce.projectionMatrix.elements,Ie=Pe[14]/(Pe[10]-1),L=Pe[14]/(Pe[10]+1),te=(Pe[9]+1)/Pe[5],Z=(Pe[9]-1)/Pe[5],Q=(Pe[8]-1)/Pe[0],se=(re[8]+1)/re[0],de=Ie*Q,ue=Ie*se,ve=Ue/(-Q+se),tt=ve*-Q;if(oe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(tt),ne.translateZ(ve),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Pe[10]===-1)ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let nt=Ie+ve,I=L+ve,E=de-tt,G=ue+(Ue-tt),ee=te*L/I*nt,he=Z*L/I*nt;ne.projectionMatrix.makePerspective(E,G,ee,he,nt,I),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function le(ne,oe){oe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(oe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let oe=ne.near,Ce=ne.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),P.near=v.near=M.near=oe,P.far=v.far=M.far=Ce,(N!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=ne.layers.mask|6,M.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let Ue=ne.parent,Pe=P.cameras;le(P,Ue);for(let re=0;re<Pe.length;re++)le(Pe[re],Ue);Pe.length===2?j(P,M,v):P.projectionMatrix.copy(M.projectionMatrix),Se(ne,P,Ue)};function Se(ne,oe,Ce){Ce===null?ne.matrix.copy(oe.matrixWorld):(ne.matrix.copy(Ce.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(oe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=br*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(ne){return p[ne]};let ge=null;function Ge(ne,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ue=!1;Ce.length!==P.cameras.length&&(P.cameras.length=0,Ue=!0);for(let L=0;L<Ce.length;L++){let te=Ce[L],Z=null;if(f!==null)Z=f.getViewport(te);else{let se=d.getViewSubImage(u,te);Z=se.viewport,L===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let Q=C[L];Q===void 0&&(Q=new en,Q.layers.enable(L),Q.viewport=new Mt,C[L]=Q),Q.matrix.fromArray(te.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(te.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Z.x,Z.y,Z.width,Z.height),L===0&&(P.matrix.copy(Q.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ue===!0&&P.cameras.push(Q)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let L=d.getDepthInformation(Ce[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Pe&&Pe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let L=0;L<Ce.length;L++){let te=Ce[L].camera;if(te){let Z=p[te];Z||(Z=new Oo,p[te]=Z);let Q=d.getCameraImage(te);Z.sourceTexture=Q}}}}for(let Ce=0;Ce<S.length;Ce++){let Ue=T[Ce],Pe=S[Ce];Ue!==null&&Pe!==void 0&&Pe.update(Ue,oe,c||o)}ge&&ge(ne,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ye=new wp;Ye.setAnimationLoop(Ge),this.setAnimationLoop=function(ne){ge=ne},this.dispose=function(){}}},ks=new Dn,iy=new lt;function sy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,_=b.envMapRotation;y&&(m.envMap.value=y,ks.copy(_),ks.x*=-1,ks.y*=-1,ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(ks)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let _=y.program;n.uniformBlockBinding(b,_)}function c(b,y){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(b,S);let T=e.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let y=d();b.__bindingPointIndex=y;let _=i.createBuffer(),S=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let y=s[b.id],_=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,w=_.length;T<w;T++){let A=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,v=A.length;M<v;M++){let C=A[M];if(f(C,T,M,S)===!0){let P=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],F=0;for(let U=0;U<N.length;U++){let O=N[U],W=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,P+F,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,F),F+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,_,S){let T=b.value,w=y+"_"+_;if(S[w]===void 0)return typeof T=="number"||typeof T=="boolean"?S[w]=T:S[w]=T.clone(),!0;{let A=S[w];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return S[w]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(b){let y=b.uniforms,_=0,S=16;for(let w=0,A=y.length;w<A;w++){let M=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,C=M.length;v<C;v++){let P=M[v],N=Array.isArray(P.value)?P.value:[P.value];for(let F=0,U=N.length;F<U;F++){let O=N[F],W=x(O),k=_%S,Y=k%W.boundary,j=k+Y;_+=Y,j!==0&&S-j<W.storage&&(_+=S-j),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=W.storage}}}let T=_%S;return T>0&&(_+=S-T),b.__size=_,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){let y=b.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Rc=class{constructor(e={}){let{canvas:t=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Nt;let T=0,w=0,A=null,M=-1,v=null,C=new Mt,P=new Mt,N=null,F=new it(0),U=0,O=t.width,W=t.height,k=1,Y=null,j=null,le=new Mt(0,0,O,W),Se=new Mt(0,0,O,W),ge=!1,Ge=new Rr,Ye=!1,ne=!1,oe=new lt,Ce=new D,Ue=new Mt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Ie(){return A===null?k:1}let L=n;function te(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){let V="webgl2";if(L=te(V,R),L===null)throw te(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Z,Q,se,de,ue,ve,tt,nt,I,E,G,ee,he,ie,He,ye,Oe,Be,fe,Re,Ke,We,we,at;function B(){Z=new Sx(L),Z.init(),We=new ey(L,Z),Q=new gx(L,Z,e,We),se=new Qv(L,Z),Q.reversedDepthBuffer&&u&&se.buffers.depth.setReversed(!0),de=new Ex(L),ue=new kv,ve=new jv(L,Z,se,ue,Q,We,de),tt=new xx(_),nt=new bx(_),I=new Lg(L),we=new px(L,I),E=new wx(L,I,de,we),G=new Cx(L,E,I,de),fe=new Ax(L,Q,ve),ye=new _x(ue),ee=new Bv(_,tt,nt,Z,Q,we,ye),he=new sy(_,ue),ie=new Vv,He=new Yv(Z),Be=new fx(_,tt,nt,se,G,f,l),Oe=new Kv(_,G,Q),at=new ry(L,de,Q,se),Re=new mx(L,Z,de),Ke=new Tx(L,Z,de),de.programs=ee.programs,_.capabilities=Q,_.extensions=Z,_.properties=ue,_.renderLists=ie,_.shadowMap=Oe,_.state=se,_.info=de}B();let _e=new bu(_,L);this.xr=_e,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(O,W,!1))},this.getSize=function(R){return R.set(O,W)},this.setSize=function(R,V,K=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,W=V,t.width=Math.floor(R*k),t.height=Math.floor(V*k),K===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(O*k,W*k).floor()},this.setDrawingBufferSize=function(R,V,K){O=R,W=V,k=K,t.width=Math.floor(R*K),t.height=Math.floor(V*K),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(le)},this.setViewport=function(R,V,K,J){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,V,K,J),se.viewport(C.copy(le).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(Se)},this.setScissor=function(R,V,K,J){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,V,K,J),se.scissor(P.copy(Se).multiplyScalar(k).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){se.setScissorTest(ge=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,K=!0){let J=0;if(R){let H=!1;if(A!==null){let me=A.texture.format;H=me===Kl||me===Zl||me===$l}if(H){let me=A.texture.type,Ae=me===ai||me===as||me===Nr||me===Or||me===ql||me===Xl,Ne=Be.getClearColor(),Le=Be.getClearAlpha(),Ze=Ne.r,Je=Ne.g,Xe=Ne.b;Ae?(g[0]=Ze,g[1]=Je,g[2]=Xe,g[3]=Le,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ze,x[1]=Je,x[2]=Xe,x[3]=Le,L.clearBufferiv(L.COLOR,0,x))}else J|=L.COLOR_BUFFER_BIT}V&&(J|=L.DEPTH_BUFFER_BIT),K&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Be.dispose(),ie.dispose(),He.dispose(),ue.dispose(),tt.dispose(),nt.dispose(),G.dispose(),we.dispose(),at.dispose(),ee.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Qt),_e.removeEventListener("sessionend",bn),Hn.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=de.autoReset,V=Oe.enabled,K=Oe.autoUpdate,J=Oe.needsUpdate,H=Oe.type;B(),de.autoReset=R,Oe.enabled=V,Oe.autoUpdate=K,Oe.needsUpdate=J,Oe.type=H}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){let V=R.target;V.removeEventListener("dispose",ae),ke(V)}function ke(R){rt(R),ue.remove(R)}function rt(R){let V=ue.get(R).programs;V!==void 0&&(V.forEach(function(K){ee.releaseProgram(K)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,K,J,H,me){V===null&&(V=Pe);let Ae=H.isMesh&&H.matrixWorld.determinant()<0,Ne=qe(R,V,K,J,H);se.setMaterial(J,Ae);let Le=K.index,Ze=1;if(J.wireframe===!0){if(Le=E.getWireframeAttribute(K),Le===void 0)return;Ze=2}let Je=K.drawRange,Xe=K.attributes.position,ft=Je.start*Ze,ot=(Je.start+Je.count)*Ze;me!==null&&(ft=Math.max(ft,me.start*Ze),ot=Math.min(ot,(me.start+me.count)*Ze)),Le!==null?(ft=Math.max(ft,0),ot=Math.min(ot,Le.count)):Xe!=null&&(ft=Math.max(ft,0),ot=Math.min(ot,Xe.count));let z=ot-ft;if(z<0||z===1/0)return;we.setup(H,J,Ne,K,Le);let X,q=Re;if(Le!==null&&(X=I.get(Le),q=Ke,q.setIndex(X)),H.isMesh)J.wireframe===!0?(se.setLineWidth(J.wireframeLinewidth*Ie()),q.setMode(L.LINES)):q.setMode(L.TRIANGLES);else if(H.isLine){let ce=J.linewidth;ce===void 0&&(ce=1),se.setLineWidth(ce*Ie()),H.isLineSegments?q.setMode(L.LINES):H.isLineLoop?q.setMode(L.LINE_LOOP):q.setMode(L.LINE_STRIP)}else H.isPoints?q.setMode(L.POINTS):H.isSprite&&q.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),q.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))q.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ce=H._multiDrawStarts,Te=H._multiDrawCounts,ze=H._multiDrawCount,kt=Le?I.get(Le).bytesPerElement:1,Zn=ue.get(J).currentProgram.getUniforms();for(let Rn=0;Rn<ze;Rn++)Zn.setValue(L,"_gl_DrawID",Rn),q.render(ce[Rn]/kt,Te[Rn])}else if(H.isInstancedMesh)q.renderInstances(ft,z,H.count);else if(K.isInstancedBufferGeometry){let ce=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Te=Math.min(K.instanceCount,ce);q.renderInstances(ft,z,Te)}else q.render(ft,z)};function Et(R,V,K){R.transparent===!0&&R.side===zt&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,jt(R,V,K),R.side=Pi,R.needsUpdate=!0,jt(R,V,K),R.side=zt):jt(R,V,K)}this.compile=function(R,V,K=null){K===null&&(K=R),p=He.get(K),p.init(V),y.push(p),K.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==K&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let J=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let me=H.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let Ne=me[Ae];Et(Ne,K,H),J.add(Ne)}else Et(me,K,H),J.add(me)}),p=y.pop(),J},this.compileAsync=function(R,V,K=null){let J=this.compile(R,V,K);return new Promise(H=>{function me(){if(J.forEach(function(Ae){ue.get(Ae).currentProgram.isReady()&&J.delete(Ae)}),J.size===0){H(R);return}setTimeout(me,10)}Z.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let yt=null;function $(R){yt&&yt(R)}function Qt(){Hn.stop()}function bn(){Hn.start()}let Hn=new wp;Hn.setAnimationLoop($),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(R){yt=R,_e.setAnimationLoop(R),R===null?Hn.stop():Hn.start()},_e.addEventListener("sessionstart",Qt),_e.addEventListener("sessionend",bn),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,V,A),p=He.get(R,y.length),p.init(V),y.push(p),oe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ge.setFromProjectionMatrix(oe,ei,V.reversedDepth),ne=this.localClippingEnabled,Ye=ye.init(this.clippingPlanes,ne),m=ie.get(R,b.length),m.init(),b.push(m),_e.enabled===!0&&_e.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&be(me,V,-1/0,_.sortObjects)}be(R,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Y,j),re=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,re&&Be.addToRenderList(m,R),this.info.render.frame++,Ye===!0&&ye.beginShadows();let K=p.state.shadowsArray;Oe.render(K,R,V),Ye===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let me=V.cameras;if(H.length>0)for(let Ae=0,Ne=me.length;Ae<Ne;Ae++){let Le=me[Ae];Bt(J,H,R,Le)}re&&Be.render(R);for(let Ae=0,Ne=me.length;Ae<Ne;Ae++){let Le=me[Ae];Ki(m,R,Le,Le.viewport)}}else H.length>0&&Bt(J,H,R,V),re&&Be.render(R),Ki(m,R,V);A!==null&&w===0&&(ve.updateMultisampleRenderTarget(A),ve.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,V),we.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],Ye===!0&&ye.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function be(R,V,K,J){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ge.intersectsSprite(R)){J&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(oe);let Ae=G.update(R),Ne=R.material;Ne.visible&&m.push(R,Ae,Ne,K,Ue.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ge.intersectsObject(R))){let Ae=G.update(R),Ne=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ue.copy(Ae.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(oe)),Array.isArray(Ne)){let Le=Ae.groups;for(let Ze=0,Je=Le.length;Ze<Je;Ze++){let Xe=Le[Ze],ft=Ne[Xe.materialIndex];ft&&ft.visible&&m.push(R,Ae,ft,K,Ue.z,Xe)}}else Ne.visible&&m.push(R,Ae,Ne,K,Ue.z,null)}}let me=R.children;for(let Ae=0,Ne=me.length;Ae<Ne;Ae++)be(me[Ae],V,K,J)}function Ki(R,V,K,J){let H=R.opaque,me=R.transmissive,Ae=R.transparent;p.setupLightsView(K),Ye===!0&&ye.setGlobalState(_.clippingPlanes,K),J&&se.viewport(C.copy(J)),H.length>0&&gn(H,V,K),me.length>0&&gn(me,V,K),Ae.length>0&&gn(Ae,V,K),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Bt(R,V,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new fi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Fr:ai,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let me=p.state.transmissionRenderTarget[J.id],Ae=J.viewport||C;me.setSize(Ae.z*_.transmissionResolutionScale,Ae.w*_.transmissionResolutionScale);let Ne=_.getRenderTarget(),Le=_.getActiveCubeFace(),Ze=_.getActiveMipmapLevel();_.setRenderTarget(me),_.getClearColor(F),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),re&&Be.render(K);let Je=_.toneMapping;_.toneMapping=Vi;let Xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Ye===!0&&ye.setGlobalState(_.clippingPlanes,J),gn(R,K,J),ve.updateMultisampleRenderTarget(me),ve.updateRenderTargetMipmap(me),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let ot=0,z=V.length;ot<z;ot++){let X=V[ot],q=X.object,ce=X.geometry,Te=X.material,ze=X.group;if(Te.side===zt&&q.layers.test(J.layers)){let kt=Te.side;Te.side=tn,Te.needsUpdate=!0,Ea(q,K,J,ce,Te,ze),Te.side=kt,Te.needsUpdate=!0,ft=!0}}ft===!0&&(ve.updateMultisampleRenderTarget(me),ve.updateRenderTargetMipmap(me))}_.setRenderTarget(Ne,Le,Ze),_.setClearColor(F,U),Xe!==void 0&&(J.viewport=Xe),_.toneMapping=Je}function gn(R,V,K){let J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,me=R.length;H<me;H++){let Ae=R[H],Ne=Ae.object,Le=Ae.geometry,Ze=Ae.group,Je=Ae.material;Je.allowOverride===!0&&J!==null&&(Je=J),Ne.layers.test(K.layers)&&Ea(Ne,V,K,Le,Je,Ze)}}function Ea(R,V,K,J,H,me){R.onBeforeRender(_,V,K,J,H,me),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(_,V,K,J,R,me),H.transparent===!0&&H.side===zt&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,_.renderBufferDirect(K,V,J,H,R,me),H.side=Pi,H.needsUpdate=!0,_.renderBufferDirect(K,V,J,H,R,me),H.side=zt):_.renderBufferDirect(K,V,J,H,R,me),R.onAfterRender(_,V,K,J,H,me)}function jt(R,V,K){V.isScene!==!0&&(V=Pe);let J=ue.get(R),H=p.state.lights,me=p.state.shadowsArray,Ae=H.state.version,Ne=ee.getParameters(R,H.state,me,V,K),Le=ee.getProgramCacheKey(Ne),Ze=J.programs;J.environment=R.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(R.isMeshStandardMaterial?nt:tt).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",ae),Ze=new Map,J.programs=Ze);let Je=Ze.get(Le);if(Je!==void 0){if(J.currentProgram===Je&&J.lightsStateVersion===Ae)return ro(R,Ne),Je}else Ne.uniforms=ee.getUniforms(R),R.onBeforeCompile(Ne,_),Je=ee.acquireProgram(Ne,Le),Ze.set(Le,Je),J.uniforms=Ne.uniforms;let Xe=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=ye.uniform),ro(R,Ne),J.needsLights=Aa(R),J.lightsStateVersion=Ae,J.needsLights&&(Xe.ambientLightColor.value=H.state.ambient,Xe.lightProbe.value=H.state.probe,Xe.directionalLights.value=H.state.directional,Xe.directionalLightShadows.value=H.state.directionalShadow,Xe.spotLights.value=H.state.spot,Xe.spotLightShadows.value=H.state.spotShadow,Xe.rectAreaLights.value=H.state.rectArea,Xe.ltc_1.value=H.state.rectAreaLTC1,Xe.ltc_2.value=H.state.rectAreaLTC2,Xe.pointLights.value=H.state.point,Xe.pointLightShadows.value=H.state.pointShadow,Xe.hemisphereLights.value=H.state.hemi,Xe.directionalShadowMap.value=H.state.directionalShadowMap,Xe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Xe.spotShadowMap.value=H.state.spotShadowMap,Xe.spotLightMatrix.value=H.state.spotLightMatrix,Xe.spotLightMap.value=H.state.spotLightMap,Xe.pointShadowMap.value=H.state.pointShadowMap,Xe.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Je,J.uniformsList=null,Je}function so(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Vr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function ro(R,V){let K=ue.get(R);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function qe(R,V,K,J,H){V.isScene!==!0&&(V=Pe),ve.resetTextureUnits();let me=V.fog,Ae=J.isMeshStandardMaterial?V.environment:null,Ne=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Es,Le=(J.isMeshStandardMaterial?nt:tt).get(J.envMap||Ae),Ze=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Xe=!!K.morphAttributes.position,ft=!!K.morphAttributes.normal,ot=!!K.morphAttributes.color,z=Vi;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(z=_.toneMapping);let X=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,q=X!==void 0?X.length:0,ce=ue.get(J),Te=p.state.lights;if(Ye===!0&&(ne===!0||R!==v)){let _n=R===v&&J.id===M;ye.setState(J,R,_n)}let ze=!1;J.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==Te.state.version||ce.outputColorSpace!==Ne||H.isBatchedMesh&&ce.batching===!1||!H.isBatchedMesh&&ce.batching===!0||H.isBatchedMesh&&ce.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ce.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ce.instancing===!1||!H.isInstancedMesh&&ce.instancing===!0||H.isSkinnedMesh&&ce.skinning===!1||!H.isSkinnedMesh&&ce.skinning===!0||H.isInstancedMesh&&ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ce.instancingMorph===!1&&H.morphTexture!==null||ce.envMap!==Le||J.fog===!0&&ce.fog!==me||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==ye.numPlanes||ce.numIntersection!==ye.numIntersection)||ce.vertexAlphas!==Ze||ce.vertexTangents!==Je||ce.morphTargets!==Xe||ce.morphNormals!==ft||ce.morphColors!==ot||ce.toneMapping!==z||ce.morphTargetsCount!==q)&&(ze=!0):(ze=!0,ce.__version=J.version);let kt=ce.currentProgram;ze===!0&&(kt=jt(J,V,H));let Zn=!1,Rn=!1,oo=!1,Lt=kt.getUniforms(),Gn=ce.uniforms;if(se.useProgram(kt.program)&&(Zn=!0,Rn=!0,oo=!0),J.id!==M&&(M=J.id,Rn=!0),Zn||v!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(L,"projectionMatrix",R.projectionMatrix),Lt.setValue(L,"viewMatrix",R.matrixWorldInverse);let Sn=Lt.map.cameraPosition;Sn!==void 0&&Sn.setValue(L,Ce.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&Lt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Lt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Rn=!0,oo=!0)}if(H.isSkinnedMesh){Lt.setOptional(L,H,"bindMatrix"),Lt.setOptional(L,H,"bindMatrixInverse");let _n=H.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Lt.setValue(L,"boneTexture",_n.boneTexture,ve))}H.isBatchedMesh&&(Lt.setOptional(L,H,"batchingTexture"),Lt.setValue(L,"batchingTexture",H._matricesTexture,ve),Lt.setOptional(L,H,"batchingIdTexture"),Lt.setValue(L,"batchingIdTexture",H._indirectTexture,ve),Lt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Lt.setValue(L,"batchingColorTexture",H._colorsTexture,ve));let Wn=K.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&fe.update(H,K,kt),(Rn||ce.receiveShadow!==H.receiveShadow)&&(ce.receiveShadow=H.receiveShadow,Lt.setValue(L,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Gn.envMap.value=Le,Gn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Gn.envMapIntensity.value=V.environmentIntensity),Rn&&(Lt.setValue(L,"toneMappingExposure",_.toneMappingExposure),ce.needsLights&&$c(Gn,oo),me&&J.fog===!0&&he.refreshFogUniforms(Gn,me),he.refreshMaterialUniforms(Gn,J,k,W,p.state.transmissionRenderTarget[R.id]),Vr.upload(L,so(ce),Gn,ve)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Vr.upload(L,so(ce),Gn,ve),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Lt.setValue(L,"center",H.center),Lt.setValue(L,"modelViewMatrix",H.modelViewMatrix),Lt.setValue(L,"normalMatrix",H.normalMatrix),Lt.setValue(L,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let _n=J.uniformsGroups;for(let Sn=0,Jc=_n.length;Sn<Jc;Sn++){let _s=_n[Sn];at.update(_s,kt),at.bind(_s,kt)}}return kt}function $c(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Aa(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,V,K){let J=ue.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=V,ue.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let K=ue.get(R);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0};let Zc=L.createFramebuffer();this.setRenderTarget=function(R,V=0,K=0){A=R,T=V,w=K;let J=!0,H=null,me=!1,Ae=!1;if(R){let Le=ue.get(R);if(Le.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Le.__webglFramebuffer===void 0)ve.setupRenderTarget(R);else if(Le.__hasExternalTextures)ve.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(Le.__boundDepthTexture!==Xe){if(Xe!==null&&ue.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(R)}}let Ze=R.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ae=!0);let Je=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[V])?H=Je[V][K]:H=Je[V],me=!0):R.samples>0&&ve.useMultisampledRTT(R)===!1?H=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?H=Je[K]:H=Je,C.copy(R.viewport),P.copy(R.scissor),N=R.scissorTest}else C.copy(le).multiplyScalar(k).floor(),P.copy(Se).multiplyScalar(k).floor(),N=ge;if(K!==0&&(H=Zc),se.bindFramebuffer(L.FRAMEBUFFER,H)&&J&&se.drawBuffers(R,H),se.viewport(C),se.scissor(P),se.setScissorTest(N),me){let Le=ue.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,K)}else if(Ae){let Le=V;for(let Ze=0;Ze<R.textures.length;Ze++){let Je=ue.get(R.textures[Ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ze,Je.__webglTexture,K,Le)}}else if(R!==null&&K!==0){let Le=ue.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Le.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(R,V,K,J,H,me,Ae,Ne=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){se.bindFramebuffer(L.FRAMEBUFFER,Le);try{let Ze=R.textures[Ne],Je=Ze.format,Xe=Ze.type;if(!Q.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-J&&K>=0&&K<=R.height-H&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ne),L.readPixels(V,K,J,H,We.convert(Je),We.convert(Xe),me))}finally{let Ze=A!==null?ue.get(A).__webglFramebuffer:null;se.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,V,K,J,H,me,Ae,Ne=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(V>=0&&V<=R.width-J&&K>=0&&K<=R.height-H){se.bindFramebuffer(L.FRAMEBUFFER,Le);let Ze=R.textures[Ne],Je=Ze.format,Xe=Ze.type;if(!Q.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.bufferData(L.PIXEL_PACK_BUFFER,me.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ne),L.readPixels(V,K,J,H,We.convert(Je),We.convert(Xe),0);let ot=A!==null?ue.get(A).__webglFramebuffer:null;se.bindFramebuffer(L.FRAMEBUFFER,ot);let z=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qf(L,z,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,me),L.deleteBuffer(ft),L.deleteSync(z),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,K=0){let J=Math.pow(2,-K),H=Math.floor(R.image.width*J),me=Math.floor(R.image.height*J),Ae=V!==null?V.x:0,Ne=V!==null?V.y:0;ve.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Ae,Ne,H,me),se.unbindTexture()};let Ca=L.createFramebuffer(),Kc=L.createFramebuffer();this.copyTextureToTexture=function(R,V,K=null,J=null,H=0,me=null){me===null&&(H!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=H,H=0):me=0);let Ae,Ne,Le,Ze,Je,Xe,ft,ot,z,X=R.isCompressedTexture?R.mipmaps[me]:R.image;if(K!==null)Ae=K.max.x-K.min.x,Ne=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,Ze=K.min.x,Je=K.min.y,Xe=K.isBox3?K.min.z:0;else{let Wn=Math.pow(2,-H);Ae=Math.floor(X.width*Wn),Ne=Math.floor(X.height*Wn),R.isDataArrayTexture?Le=X.depth:R.isData3DTexture?Le=Math.floor(X.depth*Wn):Le=1,Ze=0,Je=0,Xe=0}J!==null?(ft=J.x,ot=J.y,z=J.z):(ft=0,ot=0,z=0);let q=We.convert(V.format),ce=We.convert(V.type),Te;V.isData3DTexture?(ve.setTexture3D(V,0),Te=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ve.setTexture2DArray(V,0),Te=L.TEXTURE_2D_ARRAY):(ve.setTexture2D(V,0),Te=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let ze=L.getParameter(L.UNPACK_ROW_LENGTH),kt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=L.getParameter(L.UNPACK_SKIP_PIXELS),Rn=L.getParameter(L.UNPACK_SKIP_ROWS),oo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,X.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,X.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);let Lt=R.isDataArrayTexture||R.isData3DTexture,Gn=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Wn=ue.get(R),_n=ue.get(V),Sn=ue.get(Wn.__renderTarget),Jc=ue.get(_n.__renderTarget);se.bindFramebuffer(L.READ_FRAMEBUFFER,Sn.__webglFramebuffer),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,Jc.__webglFramebuffer);for(let _s=0;_s<Le;_s++)Lt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,H,Xe+_s),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.get(V).__webglTexture,me,z+_s)),L.blitFramebuffer(Ze,Je,Ae,Ne,ft,ot,Ae,Ne,L.DEPTH_BUFFER_BIT,L.NEAREST);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||ue.has(R)){let Wn=ue.get(R),_n=ue.get(V);se.bindFramebuffer(L.READ_FRAMEBUFFER,Ca),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,Kc);for(let Sn=0;Sn<Le;Sn++)Lt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wn.__webglTexture,H,Xe+Sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wn.__webglTexture,H),Gn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_n.__webglTexture,me,z+Sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_n.__webglTexture,me),H!==0?L.blitFramebuffer(Ze,Je,Ae,Ne,ft,ot,Ae,Ne,L.COLOR_BUFFER_BIT,L.NEAREST):Gn?L.copyTexSubImage3D(Te,me,ft,ot,z+Sn,Ze,Je,Ae,Ne):L.copyTexSubImage2D(Te,me,ft,ot,Ze,Je,Ae,Ne);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Gn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Te,me,ft,ot,z,Ae,Ne,Le,q,ce,X.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Te,me,ft,ot,z,Ae,Ne,Le,q,X.data):L.texSubImage3D(Te,me,ft,ot,z,Ae,Ne,Le,q,ce,X):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,me,ft,ot,Ae,Ne,q,ce,X.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,me,ft,ot,X.width,X.height,q,X.data):L.texSubImage2D(L.TEXTURE_2D,me,ft,ot,Ae,Ne,q,ce,X);L.pixelStorei(L.UNPACK_ROW_LENGTH,ze),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,kt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Rn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,oo),me===0&&V.generateMipmaps&&L.generateMipmap(Te),se.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ve.setTextureCube(R,0):R.isData3DTexture?ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ve.setTexture2DArray(R,0):ve.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){T=0,w=0,A=null,se.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Rp=new Ui(.98,.98),Ip={chosen:["#ffcb58","#fff1a7"],move:["#11dbba","#92fff2"],take:["#ff485d","#ffe0c7"],origin:["#8ca6ff","#bcd4ff"],land:["#6ca7ff","#c1e9ff"],hover:["#e3f6ff","#ffffff"],check:["#ff404e","#ffcfb5"]};function oy(i){let[e,t]=Ip[i],n=document.createElement("canvas");n.width=n.height=192;let s=n.getContext("2d");s.translate(96,96),s.lineJoin=s.lineCap="round";let r=(d,u)=>{s.strokeStyle=d,s.lineWidth=u,s.stroke()},o=(d,u)=>{r("#061433d9",u+6),r(d,u)},a=d=>{s.beginPath(),s.arc(0,0,d,0,2*Math.PI)},l=i==="origin"||i==="land",c=i==="hover";if(s.fillStyle=e+(c?"1b":i==="origin"?"52":l?"90":i==="move"?"63":"9e"),s.fillRect(-96,-96,192,192),i==="move")a(29),s.fillStyle="#04293b",s.fill(),r(t,5),a(18),s.fillStyle=t,s.fill();else if(l||c)s.beginPath(),s.roundRect(-89,-89,178,178,10),i==="origin"&&s.setLineDash([14,13]),o(t,c?4:8);else{for(let d=0;d<4;d++)s.beginPath(),s.moveTo(-88,-48),s.lineTo(-88,-88),s.lineTo(-48,-88),o(t,9),i!=="chosen"&&(s.beginPath(),s.moveTo(-23,-87),s.lineTo(0,-63),s.lineTo(23,-87),s.closePath(),s.fillStyle=e,s.fill(),r("#fff7d6",4)),s.rotate(Math.PI/2);i==="chosen"&&(a(75),o("#ffe59b",5))}let h=new mi(n);return h.colorSpace=Nt,new _t({map:h,transparent:!0,depthWrite:!1,fog:!1})}function Pp(i,e){let t=new gt;i.add(t);let n=Object.fromEntries(Object.keys(Ip).map(l=>[l,oy(l)])),s=[],r=new Map;function o(l,c,h){if(!r.has(l)){let u=document.createElement("canvas");u.width=u.height=64;let f=u.getContext("2d");f.font="bold 52px Segoe UI",f.textAlign="center",f.textBaseline="middle",f.fillStyle="#ffdf9f",f.fillText(l,32,29);let g=new mi(u);g.colorSpace=Nt,r.set(l,new Yn({map:g,depthWrite:!1,transparent:!0,fog:!1}))}let d=new si(r.get(l));d.position.set(c,-.023,h),d.scale.setScalar(.244),t.add(d)}for(let l=0;l<8;l++)for(let c of[-1,1])o("ABCDEFGH"[l],l-3.5,c*4.135),o(String(l+1),c*4.135,3.5-l);let a=new Qe(Rp,n.hover);return a.rotation.x=-Math.PI/2,a.visible=!1,a.renderOrder=4,t.add(a),{layer:t,hover(l){a.visible=!!l,l&&(a.position.copy(e[l].position).y=.018)},mark(l,c,h,d){let u=new Map;h&&(u.set(h.from,"origin"),u.set(h.to,"land"));for(let g of c)u.set(g.to,g.captured?"take":"move");l&&u.set(l,"chosen"),d&&u.set(d,"check");let f=0;for(let[g,x]of u){if(!s[f]){let p=new Qe(Rp,n[x]);p.rotation.x=-Math.PI/2,p.renderOrder=1,t.add(p),s.push(p)}let m=s[f++];m.visible=!0,m.material=n[x],m.position.copy(e[g].position).y=.007}for(;f<s.length;)s[f++].visible=!1;a.visible=!1}}}var wu=new Map,Tu=new On({vertexColors:!0,roughness:.54,metalness:.24,flatShading:!0});function Hs(i,e){if(!wu.has(e)){let t=[],n=[],s=new D;for(let o of i.children){if(!o.isMesh)continue;o.updateMatrix();let{index:a,attributes:{position:l}}=o.geometry;for(let c=0;c<(a||l).count;c++){s.fromBufferAttribute(l,a?a.getX(c):c).applyMatrix4(o.matrix),t.push(s.x,s.y,s.z);let h=o.material.color;n.push(h.r,h.g,h.b)}}let r=new bt;r.setAttribute("position",new pt(t,3)),r.setAttribute("color",new pt(n,3)),r.computeVertexNormals(),wu.set(e,r)}i.remove(...i.children.filter(t=>t.isMesh)),i.add(new Qe(wu.get(e),Tu))}function Lp(i,e){let r=new gt,o=new gt;i.add(r,o);for(let a=0;a<32;a++){let u=function(f,g,x,m,p,b,y,_=0){let S=e(f===16759892?o:r,f,c*g+h*_,x,h*g-c*_,m,p,b,y);return S.rotation.y=l,S},l=a*Math.PI/16,c=Math.sin(l),h=Math.cos(l),d=a%4===0?2.2:a%2===0?.6:-1.1;u(3753571,10,-4,2.12,5,.74),u(1516610,10,-1.55,2.14,.19,.88);for(let f=-2;f<=2;f++)u(3753571,10,-1.28,.21,.4,.67,void 0,f*.4);if(!(a%2)){u(3753571,10,d-4,1.58,8,1.58,1);for(let f of[0,-.28,-2.1])u(1516610,10,d+f,1.83,.15,1.83,1);u(11567173,10,d-.15,1.78,.05,1.78,1),u(1516610,10,d+1,2,2,2,0),u(11567173,10,d+2.1,.065,.85,.065),u(a%4?11608898:14060084,10,d+2.34,.7,.29,.04,void 0,.34);for(let f of[-.29,0,.29])for(let g of[-.94,-2.83])u(1516610,9.26,d+g,.2,.66,.12,void 0,f),u(16759892,9.18,d+g,.081,.42,.05,void 0,f)}}Hs(r,"castle"),Hs(o,"lights"),o.children[0].material=new _t({color:16762477}),i.fog=new Cs(4543613,.027),Tu.fog=!1,r.children[0].material=Tu.clone(),r.children[0].material.fog=!0}function Pc(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new mi(n);return s.colorSpace=Nt,s.anisotropy=4,s}var Eu=4431;function li(){return Eu=Eu*16807%2147483647,Eu/2147483647}function ay(i,e,t){let n=i.createLinearGradient(0,0,0,t);for(let[r,o]of[[0,"#05091d"],[.33,"#122546"],[.49,"#597ca4"],[.55,"#ffb691"],[.73,"#263756"],[1,"#0c1324"]])n.addColorStop(r,o);i.fillStyle=n,i.fillRect(0,0,e,t);for(let r=0;r<3500;r++)i.fillStyle="rgba(208,233,255,"+li()+")",i.fillRect(li()*e,li()*t*.47,li()*2,1);for(let r=0;r<4;r++){i.fillStyle=["#536883","#374e6d","#1b324e","#11233d"][r],i.beginPath(),i.moveTo(0,t);for(let o=0;o<=e;o+=2){let a=o*Math.PI*2/e;i.lineTo(o,485+36*r+37*Math.cos(a*16+r)+19*Math.sin(a*37+r*7)+9*Math.sin(a*92)+li()*6)}i.lineTo(e,t),i.fill()}let s=i.createLinearGradient(0,440,0,650);s.addColorStop(0,"#9cc7ff00"),s.addColorStop(.57,"#91b8dd77"),s.addColorStop(1,"#101a32"),i.fillStyle=s,i.fillRect(0,440,e,t)}function ly(i,e){let t=i.createRadialGradient(e/2,e/2,60,e/2,e/2,e*.48);t.addColorStop(0,"#505976"),t.addColorStop(.39,"#303951"),t.addColorStop(1,"#111426"),i.fillStyle=t,i.fillRect(0,0,e,e),i.translate(e/2,e/2);let n=(s,r,o)=>{i.lineWidth=o,i.strokeStyle=r,i.beginPath(),i.arc(0,0,s,0,Math.PI*2),i.stroke()};for(let s=0;s<9;s++){let r=143+116*s;n(r,"#080a19",4),n(r+2,"#8294b0",1),i.save();let o=10+s*6;for(let a=0;a<o;a++)i.rotate(2*Math.PI/o),i.fillStyle="#05091b",i.fillRect(r,0,116,2),i.fillStyle="#8392a3",i.fillRect(r,2,116,.7);i.restore()}for(let s of[101,143,378,390,465,476,739,870])n(s,"#141426",11),n(s,"#bd925e",4),n(s-2,"#e3ce9c",1);for(let s=0;s<72;s++)i.rotate(Math.PI/36),i.strokeStyle="#c4985d",i.lineWidth=2,i.beginPath(),i.moveTo(397,0),i.lineTo(427,15),i.lineTo(458,0),i.lineTo(427,-15),i.closePath(),i.stroke(),i.fillStyle=s%3?"#907b67":"#bbe7fd",i.fillRect(415,-2,24,4),s%9===0&&(i.beginPath(),i.moveTo(27,0),i.lineTo(127,20),i.lineTo(315,0),i.lineTo(127,-20),i.closePath(),i.stroke());for(let s=0;s<97e3;s++)i.fillStyle=li()>.47?"#d9daf61c":"#04051627",i.fillRect((li()-.5)*e,(li()-.5)*e,1+li()*5,li()*3)}function Dp(i){let e=Pc(256,256,(t,n)=>{let s=t.createLinearGradient(0,0,n,n);for(let[r,o]of[[0,"#eff5ff"],[.38,"#ffffff"],[1,"#e6e9f1"]])s.addColorStop(r,o);t.fillStyle=s,t.fillRect(0,0,n,n),t.lineWidth=1;for(let r=0;r<52;r++){t.strokeStyle=r%3?"#54617d0a":"#ffffff55",t.beginPath();for(let o=0;o<=n;o+=2){let a=27*Math.sin(.015*o+r*.027)+6*Math.sin(.043*o+r*.06)+o*.43-131+r*8;t.lineTo(o,a+li()*2)}t.stroke()}t.lineWidth=3,t.strokeStyle="#35415a66",t.strokeRect(1,1,n-2,n-2),t.lineWidth=1,t.strokeStyle="#ffffffee",t.strokeRect(4,4,n-8,n-8)});for(let t of new Set(Object.values(i).map(n=>n.base)))t.map=e,t.metalness=.27,t.roughness=.33}function cy(){let i=new gt,e=new Qe(new ri(7.3,80),new On({map:Pc(1536,1536,ly),metalness:.26,roughness:.45}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0;let t=new Qe(new un(15,15,22,96,1,!0),new _t({side:tn,map:Pc(4096,1024,ay),fog:!1}));t.position.y=1.65,i.add(e,t);let n=new gt,s=new gt,r=2503761,o=9726016,a=1317940,l=new un(1,1,1,10),c=new Tn,h=new Bo(1,1,8),d=Pc(96,96,x=>{let m=x.createRadialGradient(48,48,1,48,48,48);m.addColorStop(0,"#ffecb3"),m.addColorStop(.14,"#ffb338aa"),m.addColorStop(.48,"#ff550035"),m.addColorStop(1,"#ff620000"),x.fillStyle=m,x.fillRect(0,0,96,96)}),u=new Yn({map:d,blending:vn,depthWrite:!1}),f=[];for(let x=0;x<20;x++){let y=function(S,T,w,A,M,v,C,P=0,N=n){let F=new Qe(S,{color:new it(C)});return F.position.set(p*T+b*P,w,b*T-p*P),F.scale.set(A,M,v),F.rotation.y=m,N.add(F),F},m=x*Math.PI/10,p=Math.sin(m),b=Math.cos(m);y(c,6.6,-.13,2.18,.52,.37,r),y(c,6.6,.15,2.18,.074,.45,o),y(l,6.6,1.97,.18,4,.18,r);for(let S of[.22,.56,2.82,3.42])y(l,6.6,S,.29,.24,.29,a),y(l,6.6,S+.13,.3,.038,.3,o);for(let S of[-1,1])y(c,6.59,3,.19,1.8,.28,a,S*.54).rotation.z=-S*.72,y(c,6.43,3.03,.035,1.8,.03,o,S*.54).rotation.z=-S*.72;if(y(c,6.6,4,2.15,.69,.41,r),y(c,6.4,3.61,2.14,.031,.048,o),x%2===0){y(c,6.33,2.59,.63,1.87,.03,6101040);for(let S of[-1,1])y(c,6.3,2.59,.019,1.85,.032,o,S*.272);y(c,6.28,2.1,.19,.19,.034,o).rotation.z=.785}y(l,5.95,.37,.13,.74,.13,a),y(l,5.95,.72,.223,.08,.223,o);for(let S=-1;S<=1;S++)y(h,5.95,.904,.075,.32-.085*Math.abs(S),.085,16768653,S*.075,s);let _=new si(u);_.position.set(p*5.87,.94,b*5.87),f.push(_),i.add(_)}Hs(n,"duel-colonnade"),Hs(s,"duel-fire"),s.children[0].material=new _t({color:16768664}),i.add(n,s);let g=new gt;return g.add(n,s,...f,t,e),i.add(g),{group:i,lamps:f,scenery:g}}function Up(i,e,t){let n,s=new ki(16766644,1.65);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-2.8,right:2.8,top:2.8,bottom:-2.8,near:.5,far:13}),s.shadow.normalBias=.009,s.shadow.bias=-32e-5,s.shadow.radius=2,e.shadowMap.type=sa;let r=i.fog,o=new Cs(4219282,.105),a=i.children.find(c=>c.isHemisphereLight),l=i.children.filter(c=>c.isDirectionalLight);return(c,h,d,u,f)=>{if(c&&!n&&(n=cy(),n.group.add(s,s.target),s.position.set(-2,4.5,2.7),i.add(n.group)),!n)return;if(n.active!==!!c){n.active=n.group.visible=!!c,e.shadowMap.enabled=!!c&&f!=="low";for(let m of t)m.visible=!c;i.fog=c?o:r,a.intensity=c?1.02:1.7;for(let m of l)m.intensity=c?.85:2.4}if(!c)return;let g=Math.hypot(u.position.x-c.x,u.position.z-c.z),x=Math.max(1,1.18/u.aspect,g/5.24);n.scenery.scale.set(x,1,x),n.group.position.copy(c),n.group.position.y=0,n.group.rotation.y=d,n.lamps.forEach((m,p)=>{m.visible=f!=="low"||p%2===0,m.scale.setScalar(1.37+.09*Math.sin(.013*h+p*6.7))})}}var hy={n:"\u265E",b:"\u265D",k:"\u265A",q:"\u265B",r:"\u265C"},Au=new Map;function uy(i){if(!Au.has(i)){let t=document.createElement("canvas");t.width=t.height=96;let n=t.getContext("2d");n.fillStyle="#081225",n.strokeStyle=i[0]==="w"?"#92ebff":"#daa4ff",n.lineWidth=5,n.beginPath(),n.arc(48,48,44,0,Math.PI*2),n.fill(),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.fillStyle=n.strokeStyle,n.font='62px "Segoe UI Symbol",serif',n.fillText(hy[i[1]],48,49);let s=new mi(t);s.colorSpace=Nt,Au.set(i,new Yn({map:s,depthTest:!1,depthWrite:!1,transparent:!0}))}let e=new si(Au.get(i));return e.scale.set(.34,.34,1),e.renderOrder=8,e}function Np(i){let e=new gt;i.add(e);let t=[];return function(n,s,r){if(e.visible=s,!s)return;let o=0;for(let a of Object.values(n)){if(a.t==="p")continue;let l=t[o];(!l||l.userData.key!==a.key)&&(l&&e.remove(l),l=t[o]=uy(a.key),l.userData.key=a.key,e.add(l)),o++,l.visible=!0,l.position.copy(a.position),l.position.x+=.36*Math.sin(r+.7),l.position.z+=.36*Math.cos(r+.7),l.position.y=.08}for(;o<t.length;o++)t[o].visible=!1}}var Gi=document.querySelector("dialog");function Fp(){Gi.innerHTML=`<form><small>GAME SETTINGS</small><h2>Time per player</h2>
 <select id="minutes"><option value="0">Untimed</option><option value="3">3 minutes</option><option value="5">5 minutes</option><option value="10">10 minutes</option></select>
 <span>Computer and two-player games only. Ranked games give each player 5 minutes.</span>
 <h2>Battle presentation</h2>
 <div class="fields">
 <label>Combat<select id="speed"><option value="6400">Full cinematic</option><option value="3200">Fast</option><option value="0">Skip</option></select></label>
 <label>Playback<select id="playback"><option value=".75">0.75\xD7</option><option value="1">1\xD7</option><option value="1.25">1.25\xD7</option><option value="1.5">1.5\xD7</option><option value="2">2\xD7</option></select></label>
 <label>Graphics<select id="quality"><option value="auto">Balanced</option><option value="high">High</option><option value="low">Performance</option></select></label>
 <label>Effects<select id="effects"><option value="full">Full</option><option value="low">Reduced</option></select></label>
 </div>
 <span>Performance mode reduces effects and turns off arena shadows. Ranked duels respect the server clock.</span>
 <hr><button>Save settings</button> <button type="button">Cancel</button></form>`;let i=Gi.querySelector("#minutes"),e=Gi.querySelector("#speed");i.value=localStorage.minutes||"0",e.value=localStorage.speed==="0"?"0":["2100","3200"].includes(localStorage.speed)?"3200":"6400";let t=["playback","quality","effects"].map(n=>Gi.querySelector("#"+n));for(let n of t)n.value=localStorage[n.id]||{playback:"1",quality:"auto",effects:"full"}[n.id];Gi.querySelector("form").onsubmit=n=>{n.preventDefault(),localStorage.minutes=i.value,localStorage.speed=e.value;for(let s of t)localStorage[s.id]=s.value;Gi.close()},Gi.querySelector("[type=button]").onclick=()=>Gi.close(),Gi.showModal()}var Gr,Cu;function Ru(i,e=0){let t=Number(localStorage.minutes||0)*6e4;Gr=i||{w:t,b:t},Cu=performance.now()+e}function Op(){Cu=performance.now()}function Lc(i,e,t=!1){if(!Gr||!Gr.w&&!Gr.b)return!1;let n=performance.now();for(let s of["w","b"]){let r=Math.max(0,Gr[s]-(e&&i===s?Math.max(0,n-Cu):0));t&&(Gr[s]=r);let o=document.getElementById("time"+s),a=Math.ceil(r/1e3);if(o){let l=Math.floor(a/60)+":"+String(a%60).padStart(2,"0");o.textContent!==l&&(o.textContent=l),o.classList.toggle("urgent",a<=20)}if(r===0&&i===s)return!0}return!1}function Bp(i){let e={w:"",b:""};for(let t of i.history({verbose:!0}))t.captured&&(e[t.color]+={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B"}[t.captured]);return'<div class="scores">'+["w","b"].map(t=>`<div class="${i.turn()===t?"active":""}">${t==="w"?"Frost \xB7 White":"Eclipse \xB7 Black"}<strong id="time${t}">\u221E</strong><span>Captured</span><div class="pieces">${e[t]||"\u2014"}</div></div>`).join("")+"</div>"}function kp(){let i=document.createElement("div");i.className="confetti",document.body.append(i);for(let e=0;e<54;e++){let t=document.createElement("div");i.append(t),t.animate([{transform:"translate(0,0)"},{transform:"translate("+(Math.random()-.5)*110+"vw,-"+(10+Math.random()*38)+"vh) rotate(280deg)",offset:.36},{transform:"translate("+(Math.random()-.5)*120+"vw,65vh) rotate(700deg)",opacity:0}],{duration:1600+Math.random()*900,fill:"forwards"})}setTimeout(()=>i.remove(),2600)}var kn=document.querySelector("dialog"),zp=i=>typeof i=="string"&&/^[a-zA-Z0-9 _-]{2,18}$/.test(i.trim()),sn={name:zp(localStorage.alias)?localStorage.alias:"Knight "+(localStorage.knight||"").slice(0,6).toUpperCase(),level:["Easy","Normal","Hard"].includes(localStorage.level)?localStorage.level:"Normal",ranked:[]};function Vp(i,e){let t=i.findIndex(n=>n.me)+1;return`<div class="identity"><i>\u265B</i><div><strong>${sn.name}</strong><span>${t?"Rank #"+t:"Unranked"} \xB7 ${e?"Connected":"Offline"}</span></div><button id="edit">Edit</button></div>
 <div class="rail"><h1>Play chess</h1><button id="armory" data-mode="forge">\u265C Armory</button></div>
 <div class="levels">${["Easy","Normal","Hard"].map(n=>'<button data-level="'+n+'" aria-pressed="'+(sn.level===n)+'">'+n+"</button>").join("")}</div>
 <button class="primary" data-mode="pc"><i>\u265E</i><div>Play vs computer<span>${sn.level} \xB7 You play Frost</span></div></button>
 <button data-mode="net"><i>\u2694</i><div>Play online<span>Find a ranked opponent</span></div></button>
 <button data-mode="local"><i>\u265F</i><div>Two players<span>Share this device</span></div></button>
 <button id="history">Match history</button><button id="settings">\u2699 Game settings</button>`}function Hp(i){kn.innerHTML=`<form><small>PLAYER PROFILE</small><h2>Display name</h2>
 <input required maxlength="18" aria-label="Display name" value="${sn.name}">
 <span>2\u201318 letters, numbers, spaces, underscores or hyphens. Visible to other players.</span><hr>
 <button>Save name</button> <button type="button">Cancel</button></form>`;let e=kn.querySelector("input");e.oninput=()=>e.setCustomValidity(zp(e.value)?"":"Enter a valid display name"),kn.querySelector("form").onsubmit=t=>{t.preventDefault(),sn.name=localStorage.alias=e.value.trim(),kn.close(),i()},kn.querySelector("[type=button]").onclick=()=>kn.close(),kn.showModal()}var Gp=()=>JSON.parse(localStorage.records||"[]");function Iu(i,e,t){let n={played:Date.now(),opponent:e==="pc"?"Computer \xB7 "+sn.level:"Two players",outcome:t,moves:i.history().join(" ")};localStorage.records=JSON.stringify([n,...Gp()].slice(0,30))}function Wp(){kn.innerHTML="<small>RECENT GAMES</small><h1>Match history</h1><button>Close</button>",kn.querySelector("button").onclick=()=>kn.close();let i=[...Gp(),...sn.ranked].sort((e,t)=>t.played-e.played).slice(0,30);for(let e of i){let t=document.createElement("details");t.innerHTML="<summary><strong></strong><span></span></summary><p></p>",t.querySelector("strong").textContent=e.outcome+" \xB7 "+(sn.ranked.includes(e)?"Online vs ":"")+e.opponent,t.querySelector("span").textContent=new Date(e.played).toLocaleString(),t.querySelector("p").textContent=e.moves||"No moves played",kn.append(t)}i.length||kn.insertAdjacentHTML("beforeend","<p>Finish a game to see its result and moves here.</p>"),kn.showModal()}var fa=D,Pu=It.clamp;function Lu(i,e,t){let n=new fa(i.s,0,0);i.shoulder.quaternion.setFromUnitVectors(n,e.normalize()),i.elbow.quaternion.setFromUnitVectors(n,t.normalize().applyQuaternion(i.shoulder.quaternion.clone().invert()))}function Wr(i,e){let t=e.s>0?i.arm:i.shield;t.position.copy(e.hand.position).applyQuaternion(e.elbow.quaternion).add(e.elbow.position),t.position.applyQuaternion(e.shoulder.quaternion).add(e.shoulder.position),t.position.applyQuaternion(i.spine.quaternion).add(i.spine.position)}function vt(i,e,t,n){let s=i.spine.quaternion.clone().invert(),r=t.clone().sub(i.spine.position).applyQuaternion(s).sub(e.shoulder.position),o=e.elbow.position.length(),a=e.hand.position.length(),l=Pu(r.length(),Math.abs(o-a)+.001,o+a-1e-4),c=r.normalize(),h=new fa(e.s*.8,-1,-.22);h.addScaledVector(c,-h.dot(c)).normalize();let d=(l*l+o*o-a*a)/(2*l),u=c.clone().multiplyScalar(d).addScaledVector(h,Math.sqrt(Math.max(0,o*o-d*d))),f=c.multiplyScalar(l).sub(u),g=e.shoulder.quaternion.clone(),x=e.elbow.quaternion.clone();Lu(e,u,f),e.shoulder.quaternion.slerp(g,1-n),e.elbow.quaternion.slerp(x,1-n),Wr(i,e)}function Gs(i,e,t,n,s=0,r=0){let o=Math.max(.052,.34-t-n),a=Pu(Math.hypot(o,e),.041,.34),l=Math.acos(Pu((a*a-.15**2-.19**2)/.057,-1,1)),c=-Math.atan2(e,o)-Math.atan2(.19*Math.sin(l),.15+.19*Math.cos(l));i.thigh.rotation.set(c,0,s,"ZXY"),i.knee.rotation.x=l,i.ankle.rotation.set(r-c-l,0,-s)}function ls(i,e=0,t=0,n=0,s=0){let{arm:r,weapon:o}=i,a=o==="Hammer",l=o==="Lance",c=o==="Staff"||o==="Scepter",h=o==="Greatsword",d=(a||h)&&i.guard==="None",u=d?.081:c?.267:.239,f=a?.598:c?.56:h?.57:.551,g=a?.036:c?.046:h?.052:.107,x=new fa(u+.016*e,f+t*.048+s*.08,.123+(d?.056:0)-g*e);if(vt(i,i.sides[1],x,1),r.rotation.set((a?.19:l?.75:c?.08:h?.17:.31)-n*(a?.59:.3)+s*.58,a?-.51:l?.38:-.17,(d?-.73:c?-.24:-.37)+.09*e,"YXZ"),d){let m=r.position.clone().add(new fa(0,a?.141:.094,0).applyQuaternion(r.quaternion));vt(i,i.sides[0],m,1)}else vt(i,i.sides[0],new fa(-.221,.544+.036*t,(i.guard==="None"?.077:.167)+e*g),1);i.shield.rotation.set(-.12-n*.28,-.32,.074*e)}var Du=new Map,qp=new On({vertexColors:!0,metalness:.44,roughness:.29,fog:!1});qp.onBeforeCompile=i=>{i.vertexShader=`attribute float enamel; varying float lightVein;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lightVein=enamel;`),i.fragmentShader=`varying float lightVein;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 r=reflect(-normalize(vViewPosition),normal);
 float shine=smoothstep(.87,.996,abs(dot(r,normalize(vec3(.46,.79,.44)))));
 float strip=pow(max(0.,1.-abs(r.y+.28)),19.);
 float metal=smoothstep(.024,.23,max(diffuseColor.r,diffuseColor.b));
 outgoingLight+=metal*(.08+shine*.59+strip*.27)*mix(diffuseColor.rgb,vec3(.76,.87,1.),.27);
 outgoingLight+=lightVein*(1.28*diffuseColor.rgb+vec3(.035));
 #include <opaque_fragment>`)};var Uu={Sword:.442,Greatsword:.604,Hammer:.437,Lance:.746,Staff:.567,Scepter:.518};function Dc(i,e,t,n){if(e==="None")return;let s=e+n+t;Du.has(s)||Du.set(s,dy(e,t,n));let r=new Qe(Du.get(s),qp);return r.castShadow=!0,i.add(r),r}function dy(i,e,t){let n=e?14019583:12694492,s=e?7967926:8549015,r=e?2504278:3219519,o=1053474,a=e?14198117:13009240,l=e?1655419:5249653,c=[],h=[],d=[];function u(S,T,w,A){let M=new it(A);for(let v of[S,T,w])c.push(...v.map(C=>C*.001)),h.push(M.r,M.g,M.b),d.push(A===t?1:0)}function f(S,T,w,A,M){u(S,T,w,M),u(S,w,A,M)}function g(S,T=12,w="y",A=0,M=0,v=0){let C=([P,N],F)=>{let U=(F+.5)*Math.PI*2/T,O=N*Math.cos(U),W=N*Math.sin(U);return w==="y"?[A+O,M+P,v+W]:[A+O,M-W,v+P]};for(let P=1;P<S.length;P++)for(let N=0;N<T;N++){let F=S[P-1],U=S[P];f(C(F,N),C(U,N),C(U,N+1),C(F,N+1),U[2])}}function x(S,T,w,A,M=2,v=n){let C=S.map(([F,U])=>new xe(F,U)),P=new $o(new Pr(C),{depth:w,bevelEnabled:!!M,bevelSize:M,bevelThickness:M,bevelSegments:1}),N=P.attributes.position;for(let F=0;F<N.count;F+=3){let U=[0,1,2].map(O=>[N.getX(F+O),N.getY(F+O),T+N.getZ(F+O)]);u(...U,F<P.groups[0].count?A:v)}P.dispose()}function m(S,T,w,A,M,v,C=t){let P=[S,T+M,w],N=[S+A,T,w],F=[S,T-M,w],U=[S-A,T,w],O=[S,T,w+v];u(U,F,O,C),u(F,N,O,C),u(N,P,O,C),u(P,U,O,C)}function p(S,T,w,A){m(S,T,w,30*A,42*A,10*A,a),m(S,T,w+6*A,22*A,33*A,12*A,o),m(S,T,w+11*A,16*A,26*A,15*A)}function b(S){return[...S,...S.slice(1,-1).reverse().map(([T,w])=>[-T,w])]}function y(S,T,w,A,M=6){for(let v=0;v<M;v++){let C=v*2*Math.PI/M,P=(N,F)=>[S+N*Math.cos(C)-F*Math.sin(C),T+N*Math.sin(C)+F*Math.cos(C),w];f(P(0,0),P(.58*A,-.052*A),P(A,0),P(.58*A,.052*A),t);for(let N of[-1,1])u(P(.44*A,0),P(.68*A,.17*A*N),P(.58*A,0),t)}}if(i==="Grip"){for(let S=0;S<4;S++){let T=S*17-26,w=33-Math.abs(S-1.7)*2;g([[T-8,15],[T-8,w-3,o],[T-5,w,r],[T+4,w,r],[T+7,w-2,s],[T+8,14,o]],10),x([[-13,T-5],[8,T-6],[15,T],[8,T+5],[-13,T+5]],w-2,2,r,1,s)}x([[-18,24],[-9,35],[15,21],[27,7],[19,-2]],25,8,r,2,s)}else if(i==="Kite"||i==="Round"){if(i==="Kite"){let S=b([[0,192],[84,146],[161,128],[145,-24],[96,-118],[0,-212]]);for(let[T,w,A,M]of[[1,26,r,6],[.96,44,n,3],[.87,56,a,2],[.83,61,l,3],[.72,66,r,2]])x(S.map(([v,C])=>[T*v,T*C]),w,7,A,M,s);for(let T of[-1,1]){x([[T*124,94],[T*84,-40],[T*20,-131],[T*65,-32]],75,3,s,2,n);for(let[w,A]of[[130,103],[119,-22],[82,-90],[55,125]])m(w*T,A,58,5,6,5,a)}}else g([[28,0],[28,148,r],[38,162,s],[49,166,n],[60,153,a],[59,141,o],[65,135,n],[65,125,s],[71,108,l],[72,0,r]],32,"z");y(0,18,80,95,e?6:8),p(0,18,82,.86)}else{let S=i==="Hammer",T=i==="Lance",w=i==="Greatsword",A=S?-198:T?-286:i==="Staff"?-359:w?-159:-109;g([[A-30,0],[A-12,21,s],[A,23,n],[A+6,16,a],[87,14,o],[91,19,s],[95,0,n]]);for(let M=A+9;M<80;M+=16)g([[M,15],[M+4,17,r],[M+9,17,4534852],[M+12,15,r]],10);for(let M of[A+9,-62,60,76])g([[M,15],[M+2,19,a],[M+7,19,s],[M+9,15,n]]);if(p(0,A-9,20,.39),S){g([[78,21],[95,25,n],[103,15,a],[257,18,r],[276,25,s],[283,25,a],[293,21,o],[313,36,n],[345,39,r],[471,32,s],[488,21,a],[515,0,n]]);for(let v=0;v<7;v++)g([[115+v*19,17],[119+v*19,19,s],[121+v*19,16,a]]);let M=[[0,85],[57,85,r],[66,94,a],[78,94,n],[84,81,s],[106,76,o],[112,81,t],[118,81,r],[139,102,s],[151,104,n],[164,94,s],[164,78,o],[174,76,n],[174,0,s]];g(M,8,"z",0,416),g(M.map(([v,C,P])=>[-v,C,P]).reverse().map(([v,C],P)=>[v,C,M[M.length-P]?.[2]]),8,"z",0,416);for(let v=0;v<8;v++){let C=v*Math.PI/4,P=(N,F)=>[N*Math.cos(C)-F*Math.sin(C),416+N*Math.sin(C)+F*Math.cos(C),175];f(P(9,0),P(33,-7),P(67,0),P(33,7),v%2?a:n)}m(0,416,176,19,23,5);for(let v of[-1,1]){let C=(N,F,U)=>[v*U,416+F,N],P=[[0,90],[64,0],[0,-90],[-64,0]];for(let N=0;N<4;N++){let F=P[N],U=P[(N+1)%4];for(let[O,W,k,Y]of[[1,.8,76,n],[.8,.68,82,a],[.68,.43,88,l],[.43,0,94,t]]){let j=C(F[0]*O,F[1]*O,k),le=C(U[0]*O,U[1]*O,k),Se=C(U[0]*W,U[1]*W,k+6),ge=C(F[0]*W,F[1]*W,k+6);f(...v>0?[j,le,Se,ge]:[le,j,ge,Se],Y)}}}}else if(i==="Staff"||i==="Scepter"){let M=i==="Staff",v=M?464:431;g([[80,16],[104,23,n],[122,14,a],[v-157,11,r],[v-145,20,s],[v-130,22,a],[v-108,18,l],[v-85,38,n],[v-73,36,a],[v-29,0,r]]);for(let C of[-1,1]){let P=M?[[0,-88],[46,-61],[79,-2],[79,46],[51,96],[74,81],[109,21],[98,-48],[48,-102]]:[[0,-98],[29,-57],[54,7],[89,44],[83,-28],[48,-89]];x(P.map(([N,F])=>[C*N,v+F]),-10,20,r,5,n),x(P.map(([N,F])=>[C*N*.94,v+F*.91]),16,2,a,1),m(C*79,v-19,20,11,27,8)}if(!M)for(let C=-2;C<=2;C++){let P=C*21;x([[P-8,v+35],[P*1.48,v+110-Math.abs(C)*14],[P+9,v+35]],-5,10,a,2,n)}g([[-64,0],[-22,37,t],[12,32,l],[67,0,t]],6,"y",0,v),p(0,v-91,36,.68)}else{T&&g([[76,21],[110,28,a],[137,16,s],[417,10,r],[444,19,n],[459,17,a],[474,23,s],[495,0,n]]);let M=T?470:93,v=Uu[i]*1e3-M,C=w?43:T?34:31,P=T?[[0,-23],[40,-4],[65,63],[26,38],[0,49]]:[[0,-26],[50,-6],[104,17],[127,52],[85,36],[45,19],[0,36]],N=w?1:.78;x(b(P).map(([O,W])=>[O*N,M+W*N]),-14,28,r,4,n);for(let O of[-1,1])m(O*(T?35:72)*N,M+(T?24:14)*N,19,8,9,6,a);let F=T?[[0,.34],[.32,1.21],[.44,.85],[1,0]]:[[0,1.08],[.14,1.22],[.22,.88],[.74,.72],[1,0]],U=[[-1,0],[-.68,9],[-.28,14],[-.13,11],[.13,11],[.28,14],[.68,9],[1,0]];for(let O of[-1,1])for(let W=1;W<F.length;W++)for(let k=1;k<U.length;k++){let Y=(j,le)=>{let[Se,ge]=F[j],[Ge,Ye]=U[le];return[O*Ge*C*ge,M+Se*v,O*Ye*Math.min(1,ge*1.35)]};f(Y(W-1,k-1),Y(W-1,k),Y(W,k),Y(W,k-1),[n,s,r,t,l,s,n][k-1])}p(0,M+8,19,w?1.23:.92);for(let O=0;O<3;O++)m(0,M+55+24*O,16,7,9,3,O===1?a:t)}}let _=new bt;for(let[S,T,w]of[["position",c,3],["color",h,3],["enamel",d,1]])_.setAttribute(S,new pt(T,w));return _.computeVertexNormals(),_}var Ws={p:"Pawn",n:"Knight",b:"Bishop",r:"Rook",q:"Queen",k:"King"},fy={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B",k:"\u265A"},py={p:"Sword",n:"Sword",b:"Staff",r:"Hammer",q:"Scepter",k:"Greatsword"},Xp={Frost:"#2bcaff",Eclipse:"#af57ff",Jade:"#1ee5a6",Amethyst:"#b181ff",Sun:"#ffbf44",Rose:"#ff68ac"},Yp=i=>({dye:i[0]==="w"?"Frost":"Eclipse",weapon:py[i[1]],crest:"Original",shield:i[1]==="p"?"Kite":i[1]==="r"?"Round":"None",size:100,name:""}),yn=JSON.parse(localStorage.crownModels||'{"items":[],"active":{}}'),Uc=i=>yn.items.find(e=>e.id===yn.active[i]&&e.key===i)||Yp(i),$p=i=>Xp[i.dye],Ft="wr",Zt;function Zp(i,e,t){function n(){e(Ft,Zt)}function s(){let r=(h,d,u)=>"<label>"+d+'<select id="'+h+'">'+u.map(f=>"<option"+(Zt[h]===f?" selected":"")+">"+f+"</option>").join("")+"</select></label>";i.innerHTML=`<div class="rail"><small>ARMORY</small><button data-mode="">\u2190 Menu</button></div>
 <div class="levels">${["Frost","Eclipse"].map((h,d)=>'<button data-team="'+"wb"[d]+'" aria-pressed="'+("wb"[d]===Ft[0])+'">'+h+"</button>").join("")}</div>
 <div class="classes">${Object.keys(Ws).map(h=>'<button data-piece="'+h+'" aria-label="'+Ws[h]+'" title="'+Ws[h]+'" aria-pressed="'+(Ft[1]===h)+'">'+fy[h]+"</button>").join("")}</div>
 <div class="rail"><h1>${Ws[Ft[1]]}</h1><button id="march">\u25B6 Walk</button></div>
 <div class="swatches">${Object.entries(Xp).map(([h,d])=>'<button aria-label="'+h+' armor" title="'+h+'" data-dye="'+h+'" style="--dye:'+d+'" aria-pressed="'+(Zt.dye===h)+'"></button>').join("")}</div>
 <div class="fields">${r("weapon","Weapon",["Sword","Greatsword","Lance","Hammer","Staff","Scepter"])}${r("crest","Helmet",["Original","Wings","Horns","Halo"])}${r("shield","Guard",["None","Kite","Round"])}
 <label>Build<input id="size" type="range" min="85" max="115" value="${Zt.size}"></label></div>
 <input id="design" aria-label="Design name" maxlength="24" placeholder="Name your design">
 <div class="rail actions"><button class="primary" id="save">Save & equip</button><button id="restore">Default</button></div>
 <div class="rail"><select id="saved" aria-label="Saved designs"><option value="">My designs (${yn.items.length})</option></select><button id="remove">Delete</button></div>
 <span id="notice" role="status">Saved on this device. Choose a design to edit it.</span>`;let o=h=>i.querySelector("#"+h),a=o("saved");for(let h of yn.items)a.add(new Option(Ws[h.key[1]]+" \xB7 "+h.name+(yn.active[h.key]===h.id?" \u2713":""),h.id));a.value=Zt.id||"",o("remove").disabled=!Zt.id,o("design").value=Zt.name,o("design").oninput=h=>Zt.name=h.target.value;function l(h,d=Uc(h)){Ft=h,Zt={...d},s(),n()}a.onchange=()=>{let h=yn.items.find(d=>d.id===a.value);h?l(h.key,h):l(Ft,Yp(Ft))},i.querySelectorAll("[data-team]").forEach(h=>h.onclick=()=>l(h.dataset.team+Ft[1])),i.querySelectorAll("[data-piece]").forEach(h=>h.onclick=()=>l(Ft[0]+h.dataset.piece)),i.querySelectorAll("[data-dye]").forEach(h=>h.onclick=()=>{Zt.dye=h.dataset.dye,s(),n()});for(let h of["weapon","shield","crest","size"])o(h).oninput=d=>{Zt[h]=h==="size"?Number(d.target.value):d.target.value,n()};o("march").onclick=t;let c=()=>localStorage.crownModels=JSON.stringify(yn);o("save").onclick=()=>{let h=Zt.name.trim()||Zt.dye+" "+Ws[Ft[1]],d=yn.items.find(g=>g.key===Ft&&g.name===h),u=d?.id||Date.now().toString(36),f={...Zt,name:h,id:u,key:Ft};d?Object.assign(d,f):yn.items.push(f),yn.active[Ft]=u,c(),l(Ft,f),o("notice").textContent="Equipped for "+(Ft[0]==="w"?"Frost":"Eclipse")+" \xB7 "+Ws[Ft[1]]+". Rename to save a copy."},o("restore").onclick=()=>{delete yn.active[Ft],c(),l(Ft)},o("remove").onclick=()=>{if(Zt.id){if(o("remove").textContent==="Delete"){o("remove").textContent="Confirm";return}yn.items=yn.items.filter(h=>h.id!==Zt.id),yn.active[Ft]===Zt.id&&delete yn.active[Ft],c(),l(Ft)}}}Zt={...Uc(Ft)},s(),n()}var Nc={};async function Jp(){await Promise.all(["w","b"].flatMap(i=>[..."prnbqk"].map(async e=>{let t=i+e,[n,s]=await Promise.all([fetch("./assets/"+t+".bin").then(c=>{if(!c.ok)throw Error(t);return c.arrayBuffer()}),new jo().loadAsync("./assets/"+t+".webp")]),r=new DataView(n).getUint32(0,!0),o=new Int16Array(n,4,r*8),a=new bt,l=0;for(let[c,h]of[["position",3],["normal",3],["uv",2]]){let d=new Float32Array(h*r);for(let u=0;u<r;u++)for(let f=0;f<h;f++)d[h*u+f]=o[u*8+l+f]/28e3;a.setAttribute(c,new Rt(d,h)),l+=h}a.setIndex(new Rt(new Uint16Array(n,4+r*16),1)),s.anisotropy=4,s.colorSpace=Nt,Nc[t]={geo:a,map:s}})))}var my={wp:[.725,.397],wr:[.7,.469],wn:[.693,.427],wb:[.69,.422],wq:[.713,.431],wk:[.683,.425],bp:[.717,.441],br:[.697,.478],bn:[.688,.42],bb:[.696,.433],bq:[.714,.427],bk:[.7,.412]},Kt=It.smoothstep;function gy(i,e){let[t,n]=my[i],s=Nc[i].geo,r=[];function o(d,u,f,g){let x=new Cr;return d.add(x),x.position.set(u,f,g),r.push(x),x}let a=o(e,0,0,0),l=[-1,1].map(d=>{let u=o(a,.097*d,.425,0),f=o(u,.009*d,-.15,0),g=o(a,d*.142,t,0),x=o(g,d*(n*.65-.142),0,0),m=o(x,d*n*.245,0,0);return{thigh:u,knee:f,shoulder:g,elbow:x,hand:m,s:d}}),c=o(a,0,.45,0),h=o(c,0,.333,0);for(let d of l)c.add(d.shoulder),d.shoulder.position.y-=.45,d.ankle=o(d.knee,0,-.19,0);if(!s.attributes.skinIndex){let d=s.attributes.position;for(let g of[-1,1]){let x=new D,m=0;for(let p=0;p<d.count;p++)d.getX(p)*g>n*.89&&(x.add(new D().fromBufferAttribute(d,p)),m++);if(m){x.divideScalar(m);for(let p=0;p<d.count;p++){let b=d.getX(p)*g,y=Kt(b,n*.46,n*.897);y!==0&&(d.setY(p,d.getY(p)-(x.y-t)*y),d.setZ(p,d.getZ(p)-x.z*y))}}}let u=new Uint16Array(d.count*4),f=new Float32Array(u.length);for(let g=0;g<d.count;g++){let x=d.getX(g),m=d.getZ(g),p=Math.abs(x),b=d.getY(g),y=x<0?1:6,_=g*4;if(b<.47){let T=(1-.84*Math.max(Kt(Math.abs(m),.06,.095)*Kt(b,.26,.32)*(1-Kt(p,.048,.086)),Kt(-m,.062,.105)*Kt(b,.13,.21)))*Kt(p,0,.048),w=(1-Kt(b,.31,.46))*T,A=1-Kt(b,.24,.31);u[_+1]=y,u[_+2]=y+1,f[_]=1-w,f[_+1]=w*(1-A),f[_+2]=w*A;let M=1-Kt(b,.063,.13);u[_+3]=x<0?13:14,f[_+3]=f[_+2]*M,f[_+2]*=1-M}else{let S=Kt(p,.123,.211)*(1-Kt(Math.abs(b-t),.064,.132)),T=Kt(p,n*.6,n*.697),w=Kt(p,n*.795,n*.87);if(u[_+1]=y+2,u[_+2]=y+3,u[_+3]=y+4,f[_]=1-S,f[_+1]=S*(1-T),f[_+2]=S*T*(1-w),f[_+3]=S*w,u[_]=11,b>.765&&p<.138){let A=Kt(b,.765,.824)*(1-Kt(p,.1,.138));u[_+3]=12,f[_+3]=f[_]*A,f[_]-=f[_+3]}b<.55&&(u[_+3]=0,f[_+3]=f[_]*(1-Kt(b,.47,.55)),f[_]-=f[_+3])}}s.setAttribute("skinIndex",new Rt(u,4)),s.setAttribute("skinWeight",new Rt(f,4))}return e.updateMatrixWorld(!0),{sides:l,spine:c,head:h,skeleton:new Uo(r)}}var Nu=new Map;function Fu(i,e,t=!1){let n=i+e+(t?"_fall":"");if(Nu.has(n))return Nu.get(n);let s=new On({map:Nc[i].map,side:zt,roughness:.48,metalness:.16,fog:!1});return s.userData.burn={value:0},s.userData.power={value:1},s.onBeforeCompile=r=>{r.uniforms.burn=s.userData.burn,r.uniforms.power=s.userData.power,r.vertexShader=`varying vec3 restPoint;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
restPoint=position;`),r.uniforms.tint={value:new it(e)},r.uniforms.original={value:(i[0]==="w"?e==="#2bcaff":e==="#af57ff")?1:0},r.fragmentShader=`varying vec3 restPoint; uniform float burn; uniform float power; uniform vec3 tint; uniform float original;
`+r.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 vec3 tex=diffuseColor.rgb;
 float crystal=smoothstep(0.045,0.22,tex.b-min(tex.r,tex.g));
 vec3 jewel=mix(tex,vec3(.008+tex.b*.035)+tint*tex.b*.78,crystal);
 jewel=mix(jewel,tex,original);
 diffuseColor.rgb=jewel;
 totalEmissiveRadiance+=power*(jewel*.24+tint*crystal*pow(tex.b,3.)*.74);
 diffuseColor.rgb*=mix(.4,1.,power);
 if(burn>0.){
   vec3 cell=floor(restPoint*38.);
   float noise=fract(sin(dot(cell,vec3(17.3,43.2,72.6)))*4138.);
   float edge=noise-1.02*burn;
   if(edge<0.)discard;
   totalEmissiveRadiance+=(tint*2.+vec3(.32))*(1.-smoothstep(0.,.065,edge));
 }`)},Nu.set(n,s),s}var _y=new Fn,xy=new un(1,1,1,10),vy=new un(0,1,1,8),Qp=new Uint8Array(4096*4);for(let i=0;i<4096;i++){let e=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5);Qp.set([255,255,255,Math.round(255*(1-Kt(e,9,32)))],i*4)}var Bu=new Di(Qp,64,64);Bu.magFilter=Ln;Bu.needsUpdate=!0;var yy=new ri(1.29,32),My=new _t({map:Bu,color:198425,transparent:!0,opacity:.66,depthWrite:!1}),by=[14848255,7793407].map(i=>new _t({color:i})),Kp=new oi(1,.052,6,32),Ou=new Map;function Sy(i,e,t){if(!Ou.has(e)){let s=function(r,o,a,l,c,h,d,u,f=0){let g=new Qe(r,{color:new it(o)});return g.position.set(a,l,c),g.scale.set(h,d,u),g.rotation.z=f,n.add(g),g},n=new gt;t(s),n.children.length&&Hs(n,"equipment"+e),Ou.set(e,n)}i.add(Ou.get(e).clone())}function jp(i,e){let t=i[1],n=$p(e),s=i[0]==="w",r=new gt,o=new gt;r.add(o);let{sides:a,spine:l,head:c,skeleton:h}=gy(i,o),d=new Do(Nc[i].geo,Fu(i,n));r.dissolve=_=>{_>0&&d.material.userData.burn.value===0&&(d.material=Fu(i,n,!0)),d.material.userData.burn.value=_},d.castShadow=!0,d.frustumCulled=!1,d.bind(h,new lt),o.add(d);let u=new gt,f=new gt,g=new gt;o.add(u,f,g);let x={p:.95,r:1.29,n:1.19,b:1.29,q:1.37,k:1.46}[t];o.scale.set(x*e.size/100,x,x),Object.assign(r,{t,key:i,dye:n,body:o,arm:u,shield:f,base:g,sides:a,mesh:d,spine:l,head:c,guard:e.shield,legs:a.map(_=>_.thigh),weapon:e.weapon});let m=s?14872063:11577036,p=s?5267847:4470102,b=new Qe(yy,My);b.rotation.x=-Math.PI/2,b.position.y=.009,b.scale.set(.35,.32,1),r.add(b),r.shadow=b;let y=new Qe(Kp,by[Number(s)]);return y.rotation.x=Math.PI/2,y.position.y=.014,y.scale.setScalar(.296/x),g.add(y),Sy(c,n+e.crest+i[0],_=>{for(let S of[-1,1]){if(e.crest==="Wings")for(let T=0;T<4;T++)_(_y,T%2?m:n,S*(.098+T*.018),.906+T*.018,-.02,.023,.105,.034,-S*(.3+T*.21));e.crest==="Horns"&&(_(xy,p,S*.118,.908,0,.036,.116,.036,-S*1.12),_(vy,m,S*.171,.99,0,.038,.155,.037,-S*.19))}e.crest==="Halo"&&(_(Kp,n,0,1.054,0,.155,.155,.155).rotation.x=1.37)}),c.children[0].position.y=-.783,Dc(u,e.weapon,s,n),r.glove=Dc(u,"Grip",s,n),a[1].hand.scale.x=.19,Dc(f,e.shield,s,n),t==="r"&&f.scale.set(1.46,1.75,1),r.power=_=>{d.material=Fu(i,n,!0),d.material.userData.power.value=_,r.spent||(r.spent=u.children[0].material.clone(),u.children[0].material=r.spent),r.spent.color.setScalar(.065+.935*_)},r.tip=Uu[e.weapon],ls(r),r}var ym=Ra(pa());var wy=new D(0,1,0),cs=It.smoothstep,Ty=matchMedia("(prefers-reduced-motion: reduce)");function tm(i,e){for(let t of e){let n=t.last?.07:.044,s=(i-t.at)/n;if(Math.abs(s)<1)return i-n*s*(1-s*s)**2*(t.last?.88:.55)}return i}var Ey={level:[.33,1,.39,-.19,.1],siege:[.12,1.04,.49,-.35,.06],vault:[-.22,1.13,.56,-.22,.02],low:[-.31,1.08,.31,-.25,.05],speed:[.29,1.05,-.62,.39,.085],hero:[-.26,1.09,.7,-.37,.06],spell:[.4,1.14,.79,-.48,.08],sky:[.69,1.19,-1.04,.56,.01],orbit:[.27,1.13,1.12,-.56,.08],flank:[.06,1.02,-.73,.42,.05],high:[.89,1.14,.42,-.27,.11],storm:[-.1,1.15,-.95,.48,.025]};function nm(i,e,t,n,s){let{a:r,d:o,plan:a}=i,[l,c,h,d,u]=Ey[a.camera],f=Ty.matches||a.reduced,g=cs(e,0,.097)*(1-cs(e,.917,1)),x=cs(e,.54,.712)*(1-cs(e,.726,.806)),m=cs(e,.722,.826),p=cs(e,.849,.915),b=f?0:(d+h*cs(e,.09,.85)+.06*Math.sin(e*8))*a.flip,y=t.mid.clone(),_=t.liftA+t.liftD,S="bqrk".includes(r.t)||"bqkr".includes(o.t);y.y+=.042*x-.026*m+(S?.123:.034),y.lerp(r.position.clone().setY((a.victory==="raise"?.735:.587)*r.body.scale.y),p);let T=Math.max(r.body.scale.y+t.liftA,o.body.scale.y+t.liftD),w=1.19+.29*_,A=Math.max((S?2.65:2.4)*T,(r.position.distanceTo(o.position)+w)*1.74/n.aspect),M=Math.max(r.body.scale.y*(a.victory==="raise"?2.83:2.42),1.84/n.aspect),v=It.lerp(A*c*(1-u*x+.09*m),M,p),C=t.side.clone().negate().applyAxisAngle(wy,b),P=y.clone().addScaledVector(C,v);if(P.y+=f?.43:Math.max(-y.y+.17,l+.28*_+.39*m-.52*p),!f&&!t.miss&&t.age>=0){let N=(1-cs(t.age,0,.038))*(t.heavy?.041:t.last?.026:.012);P.addScaledVector(t.axis,Math.cos(382*e)*N),P.y+=N*Math.sin(457*e)}return n.position.lerp(P,g),s.lerp(y,g),g}var zu=Ra(pa());var ku=new Map;function An(i,...e){let t=["spine","arm"].map((s,r)=>{let o=e.flatMap(a=>new cn().setFromEuler(new Dn(...a.slice(r*3,r*3+3),"YXZ")).toArray());return new Fi(s+".quaternion",[0,.36,.68,1],o)}),n=new Qo(i,1,t);ku.set(i,n.tracks.map(s=>s.createInterpolant()))}An("cut",[0,.08,0,.4,0,-.4],[-.15,.84,-.26,-.65,0,-1.5],[.25,-.6,.13,1.2,0,.24],[.15,-.9,.28,1.6,0,1.1]);An("reverse",[0,-.2,0,.38,0,-.4],[.1,-.88,.23,1,0,1.47],[.2,.43,-.12,1.46,0,-.34],[.08,.71,-.23,1.1,0,-1.27]);An("low",[.1,.1,0,.8,0,-.41],[.46,.65,-.22,2.33,0,-.78],[.32,-.45,.12,1.12,0,.22],[-.14,-.75,.1,.3,0,.7]);An("point",[0,0,0,.49,0,-.4],[-.16,.61,-.09,1.55,0,-.34],[.39,-.56,.04,1.48,0,.09],[.25,-.48,.12,1.61,0,.08]);An("overhead",[0,0,0,.26,0,-.3],[-.4,.38,-.12,-1.1,-.3,-.62],[.51,-.3,.24,1.8,0,.03],[.67,-.44,.19,2.29,0,.03]);An("ram",[.16,0,0,.3,0,-.6],[.33,-.46,-.2,.15,.3,-.9],[.37,.43,.17,.22,.4,-1],[.26,.61,.17,.36,.2,-.9]);An("invoke",[0,.1,0,.08,0,-.31],[-.22,.38,-.12,-.36,0,-.49],[.14,-.29,.06,.85,0,.12],[.21,-.38,.05,1.1,0,.17]);An("ascend",[0,0,0,.23,0,-.25],[-.24,-.39,.21,-.25,0,-1.2],[-.15,.25,.05,.09,0,-.15],[.11,.41,.02,.28,0,.05]);An("broken",[0,0,0,.4,0,-.4],[-.53,.17,.23,1.35,0,-.71],[.49,.07,.35,1.73,0,-1.4],[.37,-.11,.4,2,0,-1]);An("kneel",[0,0,0,.31,0,-.4],[-.08,-.2,.13,.86,0,-.31],[.24,.05,.13,1.25,0,-.61],[.41,.04,.09,1.46,0,-.57]);An("salute",[.2,-.28,.1,1,0,-.7],[-.09,.21,-.09,.41,0,.1],[-.14,.17,-.05,.01,0,.25],[0,0,0,.12,0,.1]);An("land",[.36,-.41,.22,1.7,0,-.65],[.49,-.69,.23,2,0,-1],[.23,-.48,.14,1.44,0,-1.06],[0,-.16,.07,.59,0,-.82]);An("lower",[.2,-.25,.1,.85,0,.5],[.14,.33,-.04,1.55,0,-.6],[.05,.24,-.04,2.27,0,-.4],[0,.17,0,2.16,0,-.4]);An("raise",[.1,.14,.12,.72,0,-.63],[-.01,.21,-.1,.06,0,-.4],[-.25,.45,-.15,-.33,0,-.44],[-.18,.32,-.1,-.05,0,-.32]);var Ay={riposte:"reverse",staff:"reverse",spin:"reverse",cross:"reverse",rise:"low",joint:"low",sweep:"low",thrust:"point",dash:"point",punch:"point",pierce:"point",bash:"ram",charge:"ram",catch:"ram",vault:"overhead",crush:"overhead",slam:"overhead",cleave:"overhead",thunder:"overhead",dive:"overhead",seal:"ascend",nova:"ascend",storm:"ascend",duality:"ascend",meteor:"ascend",bind:"ascend"},im=new cn;function qs(i,e,t,n=1){let[s,r]=ku.get(e);i.spine.quaternion.slerp(im.fromArray(s.evaluate(t)),n),i.arm.quaternion.slerp(im.fromArray(r.evaluate(t)),n)}function sm(i,e,t){let n=Ay[i]??(t?"invoke":"cut");return[t||!["cut","reverse","low"].includes(n)?n:e==="Lance"?"point":e==="Hammer"&&i==="cut"?"overhead":n,n,t?"invoke":"cut"].find(r=>ku.has(r))}var Vu=new Map,Cy={w:{storm:3586815,arcane:16761936,spark:15858431,trail:13759999,stone:9296639},b:{storm:16720966,arcane:12608511,spark:16738366,trail:7156060,stone:16068931}},qi=i=>Cy[i.key[0]],Ry=i=>["bolt","blades","seal","chain","beam","nova","shatter","duality","storm","bind","burst","meteor","prism","lance","pierce"].includes(i),Xi=i=>"kn".includes(i.t)?qi(i).storm:"qb".includes(i.t)?qi(i).arcane:i.t==="r"?qi(i).stone:qi(i).spark;function ht(i,e,t,n,s,...r){let o=Vu.get(i)||[],a=r.map(([l,c,h,d,u,f,g=0],x)=>({at:l/100,actor:c,move:h,reply:d,angle:u*Math.PI/180,range:f,push:g,last:x===r.length-1}));o.push({id:i+"-"+(o.length+1),title:e,entrance:t,camera:n,victory:s,beats:a}),Vu.set(i,o)}ht("pp","Infantry Duel","march","level","salute",[20,"d","cut","shield",-9,,.23],[34,"a","riposte","shield",6,,.12],[47,"d","thrust","parry",19,,.25],[58,"a","bash","shield",34,,.1],[72,"a","rise","ribs",46]);ht("pb","Warrior Against Magic","brace","siege","lower",[22,"d","bolt","shield",6,1.83],[39,"a","cut","ward",12],[54,"d","staff","shield",-11,,.18],[72,"a","thrust","focus",-28]);ht("nr","Thunder Against Stone","circle","vault","land",[22,"d","bash","sidestep",-38,,.34],[38,"a","dash","shield",-78,,.28],[52,"d","punch","duck",-106,,.5],[72,"a","vault","shoulder",-162]);ht("pp","The Shield Bind","brace","flank","lower",[22,"a","thrust","parry",12],[37,"d","riposte","duck",28,,.26],[54,"a","bash","shield",-4,,.08],[72,"a","cut","shoulder",-24]);ht("pp","Turning the Blade","flank","speed","raise",[21,"d","sweep","sidestep",-24,,.28],[35,"a","cut","shield",-43],[48,"d","cut","shield",-29,,.12],[59,"a","riposte","deflect",-12],[72,"a","thrust","focus",5]);ht("pn","Underdog Victory","ambush","speed","land",[21,"d","dash","sidestep",18,,.61],[36,"d","cut","shield",35,,.46],[55,"a","bash","parry",52,,.21],[72,"a","rise","ribs",72]);ht("pr","Giant Slayer","flank","low","salute",[24,"d","crush","evade",-26,,.24],[41,"a","cut","shield",-58],[54,"d","bash","sidestep",-87,,.19],[72,"a","joint","joint",-134]);ht("pq","Impossible Victory","brace","orbit","raise",[21,"d","bind","trapped",-5,2.03],[36,"a","riposte","ward",-18],[53,"d","blades","shield",-31,1.42],[72,"a","rise","focus",-57]);ht("pk","Fall of a Monarch","rush","hero","lower",[24,"d","thunder","shield",6,,.26],[41,"d","cleave","duck",21,,.41],[56,"a","riposte","deflect",36],[72,"a","thrust","ribs",48]);ht("np","Lightning Execution","rush","speed","lower",[21,"a","dash","shield",-16],[34,"d","thrust","evade",-31,,.22],[46,"a","cut","parry",-47],[57,"a","riposte","shield",-57],[72,"a","cross","ribs",-85]);ht("nn","Elite Sword Duel","circle","speed","land",[19,"a","dash","parry",19],[31,"d","riposte","deflect",38,,.26],[44,"a","spin","duck",59],[57,"d","rise","parry",87,,.26],[72,"a","cross","shoulder",116]);ht("nn","The Passing Cut","ambush","flank","salute",[20,"d","dive","sidestep",-26,,.48],[34,"a","thrust","deflect",-55],[48,"d","spin","parry",-74,,.35],[59,"a","rise","parry",-98],[72,"a","dash","ribs",-134]);ht("nn","Split Second","flank","high","raise",[22,"a","spin","parry",-28],[38,"d","dash","duck",6,,.52],[53,"d","cut","deflect",39,,.24],[72,"a","dive","focus",74]);ht("nb","Speed Against Sorcery","flank","siege","land",[19,"d","bolt","sidestep",22,2.47],[35,"d","bolt","evade",-12,1.87],[53,"a","dash","ward",14],[72,"a","spin","focus",49]);ht("nq","Arcane Blade Duel","rush","orbit","salute",[22,"d","blades","deflect",-27,2.21],[37,"d","blades","parry",-52,1.69],[54,"a","spin","ward",-71],[72,"a","thrust","ribs",-94]);ht("nk","Lightning Rebellion","circle","storm","lower",[21,"d","thunder","parry",34,,.34],[36,"a","rise","deflect",59],[52,"d","cleave","sidestep",81,,.27],[72,"a","dash","focus",126]);ht("bp","Celestial Judgment","invoke","high","salute",[22,"d","thrust","ward",-7,,.58],[38,"a","seal","snare",-22,1.64],[54,"d","cut","ward",-25,,.39],[72,"a","burst","ribs",-12,1.93]);ht("bn","Magic Against Speed","ambush","speed","lower",[23,"d","dash","ward",25,,.72],[38,"a","staff","parry",53,,.47],[54,"a","seal","stagger",64,1.54],[72,"a","beam","focus",86,2.36]);ht("bb","Sorcerer's Duel","float","orbit","raise",[22,"d","bolt","ward",-12,2.25],[37,"a","seal","absorb",-26,1.92],[54,"d","beam","clash",-43,2.37],[72,"a","duality","focus",-64,2.23]);ht("br","Breaking the Fortress","charge","low","raise",[19,"a","bolt","shield",6,2.23,.16],[34,"d","bash","ward",19,,.58],[51,"a","chain","trapped",29,1.52,.44],[72,"a","beam","shoulder",34,2.08,.28]);ht("bq","Battle of Supreme Magic","float","spell","salute",[18,"d","blades","ward",18,2.47],[32,"a","beam","absorb",32,2.24],[46,"d","prism","clash",48,2.56],[57,"a","seal","ward",55,1.83],[72,"a","meteor","focus",71,2.43]);ht("bk","Divine Reckoning","brace","storm","raise",[23,"d","storm","ward",-27,2.09],[42,"d","thunder","absorb",-33,,.38],[56,"a","bind","snare",-49,1.82],[72,"a","lance","focus",-62,2.56]);ht("rp","Fortress Crush","march","low","raise",[23,"d","cut","shield",11,,.21],[42,"a","bash","shield",16],[57,"d","thrust","shield",24,,.11],[72,"a","crush","shoulder",29]);ht("rn","Stopping the Lightning","ambush","flank","land",[21,"d","dash","shield",-29,,.64],[38,"d","spin","shield",-61,,.45],[54,"a","catch","trapped",-75,,.32],[72,"a","sweep","ribs",-88]);ht("rb","Stone Against Magic","brace","siege","lower",[21,"d","bolt","shield",-8,2.38],[37,"d","beam","shield",-14,1.7],[54,"a","bash","ward",-19],[72,"a","slam","ribs",-28]);ht("rr","Clash of Titans","charge","low","raise",[22,"a","bash","shield",-6,,.39],[36,"d","punch","shield",8,,.33],[48,"a","punch","shield",18,,.12],[59,"d","charge","shield",22,,.35],[72,"a","crush","shoulder",34]);ht("rr","The Broken Wall","march","hero","land",[23,"d","bash","shield",16,,.28],[39,"a","sweep","shield",-3],[55,"a","charge","stagger",-22],[72,"a","slam","ribs",-43]);ht("rq","Fortress Breakthrough","rush","storm","salute",[18,"d","blades","shield",18,2.59],[35,"d","nova","shield",31,1.91],[53,"a","charge","ward",45],[72,"a","bash","ribs",49]);ht("rk","Siege of the Throne","march","hero","raise",[21,"d","storm","shield",-7,2.6],[39,"d","thunder","shield",-24,,.24],[58,"a","punch","parry",-32],[72,"a","cleave","shoulder",-43]);ht("qp","Royal Arcane Execution","invoke","level","lower",[22,"a","seal","shield",8,1.96],[39,"d","thrust","ward",16,,.58],[53,"a","bind","snare",25,1.62],[72,"a","pierce","focus",31,1.29]);ht("qn","Arcane Trap","ambush","high","salute",[21,"d","dash","ward",-33,,.65],[39,"d","spin","evade",-68,,.49],[55,"a","chain","trapped",-81,1.76,.23],[72,"a","burst","ribs",-88,2.34]);ht("qb","Supreme Sorcery","float","orbit","raise",[21,"d","beam","absorb",23,2.27],[34,"a","blades","ward",43,1.83],[49,"d","bolt","clash",66,2.23],[59,"a","prism","ward",79,2.01],[72,"a","nova","focus",94,2.13]);ht("qr","Magic Against the Fortress","float","sky","lower",[22,"d","charge","evade",-27,,.62],[37,"a","blades","shield",-62,1.96,.32],[54,"a","prism","stagger",-94,2.32],[72,"a","burst","shoulder",-119,1.87]);ht("qq","Battle of Empresses","sky","sky","raise",[21,"d","prism","ward",-23,2.45],[39,"a","blades","absorb",-45,2.14],[55,"d","duality","clash",-68,2.47],[72,"a","nova","focus",-94,2.42]);ht("qq","Orbit of Crowns","sky","orbit","salute",[19,"a","blades","ward",22,1.92],[33,"d","bind","snare",46,2.27],[47,"a","shatter","clash",68,2.57],[59,"d","beam","absorb",82,2.21],[72,"a","prism","ribs",105,1.83]);ht("qk","Fall of the Thunder Emperor","float","storm","raise",[24,"d","storm","absorb",12,2.54],[42,"d","thunder","ward",36,,.47],[55,"a","prism","deflect",53,1.73],[72,"a","shatter","focus",76,2.48]);ht("kp","Royal Judgment","march","hero","salute",[25,"d","thrust","parry",-13,,.35],[44,"a","cut","shield",-18],[57,"a","rise","deflect",-27],[72,"a","thunder","shoulder",-32]);ht("kn","Thunder Sword Duel","ambush","speed","raise",[19,"d","dash","parry",25,,.57],[31,"d","riposte","deflect",47,,.49],[44,"a","cut","parry",62],[56,"d","spin","parry",87,,.37],[72,"a","thunder","ribs",104]);ht("kb","Thunder Against Celestial Magic","brace","storm","lower",[22,"d","seal","parry",-7,2.1],[39,"d","beam","deflect",-18,1.72],[55,"a","storm","ward",-31,1.44],[72,"a","thunder","focus",-39]);ht("kr","Clash of Giants","charge","low","land",[21,"d","bash","parry",21,,.43],[36,"a","thunder","shield",37],[53,"d","crush","deflect",48,,.27],[72,"a","cleave","shoulder",61]);ht("kq","Storm Against Arcane Power","flank","hero","raise",[19,"d","blades","deflect",-18,2.43],[34,"d","prism","parry",-33,2.17],[49,"a","storm","ward",-45,1.89],[59,"a","storm","stagger",-52,1.5],[72,"a","thunder","focus",-59]);ht("kk","Battle of Monarchs","march","storm","salute",[19,"a","thunder","parry",12],[32,"d","cleave","deflect",24,,.34],[45,"a","riposte","parry",39],[57,"d","storm","absorb",48,1.84],[72,"a","thunder","shoulder",58]);function Hu(i,{preview:e=!1,ordinal:t=0,important:n=!1,ranked:s=!1,options:r=localStorage}={}){let{a:o,d:a}=i,l=o.t+a.t;if(a.t==="k"&&!e)throw Error("Kings are preview opponents only");let c=Vu.get(l);if(!c)throw Error("Unknown duel "+l);let h=c[t%c.length],d=i.from.distanceTo(i.to),u=zu.default.tier(o.t,a.t,d,n),f=["3200","2100"].includes(r.speed),g=Number(r.playback)||1,x=zu.default.battle(u,f,g,s),m=r.effects==="low"||r.quality==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches,p=h.beats.map(y=>{let _=i[y.actor],S=_===o?a:o,T=["bash","charge","catch"].includes(y.move),w=T&&_.guard!=="None",A=T&&!w?"punch":y.move,M=y.reply==="shield"&&S.guard==="None"?"parry":y.reply,v=Ry(A),C=["sidestep","duck","evade"].includes(M),P=_.weapon==="Hammer"||_.t==="r";return{...y,source:_,victim:S,move:A,reply:M,magic:v,miss:C,heavy:P,shieldDrive:w,clip:sm(A,_.weapon,v),sound:C?"air":v?"spell":P?"crush":M==="shield"?"guard":"steel",tint:v&&A!=="storm"?qi(_).arcane:Xi(_)}}),b=Math.min(2.65,Math.max(1.44,d*.37)+(h.entrance==="circle"?.45:0));return{...h,beats:p,opening:b,duration:x,tier:u,reduced:m,preview:e,flip:o.key[0]==="b"?-1:1}}var Fc=[[.0336,.7863,.0552,-.0832,1.2225,.1362,-.2401,1.112,.0762,-.3581,.9925,-.0536,-.4813,1.0393,.1302,.1094,1.1697,.1472,.318,1.1433,.1765,.2198,.9795,.2979,-.181,1.4519,.2106],[.0564,.7749,.0576,-.0805,1.204,.1453,-.2354,1.0915,.0839,-.3435,.9611,-.044,-.4693,.9908,.1415,.1117,1.1511,.1523,.3186,1.1102,.1754,.2213,.9468,.2979,-.1635,1.4393,.2177],[.0741,.7669,.0555,-.0746,1.1882,.157,-.2277,1.0751,.0923,-.3199,.9282,-.03,-.4395,.9345,.1618,.117,1.1349,.1586,.3181,1.0697,.1776,.2203,.9053,.2984,-.154,1.423,.2339],[.0802,.7666,.0473,-.0652,1.1821,.1701,-.2203,1.0732,.1029,-.2882,.9093,-.0135,-.3921,.8916,.1866,.1258,1.1271,.1644,.3178,1.0385,.1829,.2213,.8698,.2987,-.1443,1.4136,.2564],[.0693,.7744,.0344,-.0537,1.1886,.1812,-.2154,1.0886,.1159,-.2632,.9165,.0011,-.3431,.8796,.2094,.1359,1.129,.1659,.3194,1.0247,.1878,.2279,.8482,.2957,-.13,1.4175,.2763],[.0419,.7863,.0202,-.0433,1.2028,.1851,-.2145,1.1156,.1258,-.2801,.9521,.0074,-.3154,.9188,.2283,.1417,1.1325,.1588,.322,1.0228,.1804,.2408,.8416,.2889,-.1154,1.4293,.2887],[.0051,.791,.0096,-.0406,1.2119,.1791,-.223,1.1463,.1256,-.3522,1.0186,.0158,-.3488,1.0137,.2419,.1348,1.1234,.1447,.3202,1.0207,.1556,.2573,.8383,.2737,-.1092,1.4343,.2933],[-.0294,.7698,.0039,-.0534,1.1961,.165,-.2415,1.149,.1124,-.434,1.114,.03,-.3996,1.1293,.2531,.1124,1.0925,.1283,.3073,1.0095,.1169,.2721,.8266,.2453,-.1171,1.412,.2945],[-.0519,.7183,.0014,-.0824,1.1478,.1515,-.2723,1.1145,.0969,-.4575,1.1995,.0376,-.4402,1.2218,.262,.0804,1.04,.116,.279,.9835,.0667,.2779,.8053,.2059,-.1388,1.3551,.2982],[-.0649,.6542,7e-4,-.111,1.084,.1429,-.3022,1.0834,.0977,-.4522,1.225,.0479,-.4878,1.2663,.2674,.0514,.9756,.1088,.2361,.931,.0143,.2729,.7633,.1615,-.1607,1.276,.3122],[-.0742,.6009,3e-4,-.1254,1.0295,.1416,-.3153,1.0381,.0994,-.4578,1.1898,.0573,-.509,1.2304,.2739,.0354,.9192,.108,.197,.8624,-.0172,.2588,.6942,.1208,-.179,1.204,.3285],[-.0795,.5671,-.0018,-.124,.9931,.1474,-.3162,.9955,.109,-.4716,1.1362,.0758,-.5027,1.1553,.299,.0344,.8826,.1058,.1772,.8009,-.0282,.245,.6254,.0974,-.183,1.1665,.3334],[-.0776,.5546,-.0031,-.1143,.9774,.1568,-.3088,.9758,.1291,-.4743,1.1076,.1124,-.4864,1.1229,.3377,.0401,.8686,.1,.1662,.7682,-.0381,.2432,.5934,.0831,-.1653,1.1582,.3375],[-.0735,.5646,-.0013,-.095,.9845,.1679,-.2921,.9751,.1557,-.4641,1.0991,.1457,-.4788,1.1317,.369,.0533,.8771,.0945,.1661,.7791,-.0562,.2669,.612,.0582,-.1339,1.1699,.3466],[-.0736,.5994,.0046,-.0728,1.0182,.1764,-.2712,.999,.1774,-.4485,1.1149,.1643,-.485,1.1539,.3841,.0659,.9096,.0876,.1693,.8334,-.0813,.3074,.6889,.0247,-.0962,1.2112,.3491],[-.0759,.6495,.0145,-.0592,1.0727,.1744,-.257,1.0431,.1868,-.4411,1.1479,.1734,-.5047,1.196,.385,.0718,.9621,.0764,.1684,.9071,-.1044,.3437,.8089,-4e-4,-.0618,1.2778,.3342],[-.0783,.7038,.029,-.062,1.1379,.1601,-.2594,1.1038,.1726,-.4531,1.1893,.1585,-.5133,1.2435,.3697,.0717,1.0227,.0705,.1736,.9689,-.1076,.3732,.9443,-.0041,-.0573,1.3602,.2955],[-.082,.7506,.0481,-.0835,1.1993,.1334,-.2801,1.1605,.1225,-.483,1.2119,.0871,-.4895,1.2453,.3107,.067,1.0819,.0791,.2037,1.0066,-.0647,.3922,1.0715,.0423,-.1054,1.4426,.2227],[-.0846,.7888,.0716,-.1101,1.2477,.0962,-.2954,1.1938,.0408,-.495,1.1813,-.0303,-.4742,1.2213,.1913,.0571,1.1393,.1048,.2451,1.0584,.0488,.3813,1.2053,.154,-.1628,1.4999,.1355],[-.0853,.8176,.0942,-.132,1.2758,.0492,-.2826,1.1929,-.0545,-.4484,1.1053,-.1539,-.4709,1.1895,.0548,.0305,1.198,.1369,.2284,1.1593,.2029,.3027,1.3651,.2603,-.2005,1.5278,.0736],[-.0855,.839,.1108,-.138,1.2881,.0101,-.2255,1.1747,-.1303,-.3386,1.0312,-.2383,-.4332,1.1517,-.0719,-.016,1.256,.1666,.142,1.305,.2996,.1304,1.5301,.2811,-.2224,1.5341,.0429],[-.0889,.8552,.1215,-.1325,1.2965,-.0094,-.1519,1.1652,-.1598,-.2008,.984,-.2589,-.3621,1.113,-.1667,-.0714,1.2988,.1822,-7e-4,1.4158,.3445,-.0911,1.6054,.2604,-.224,1.5376,.0233],[-.0928,.864,.1258,-.1222,1.302,-.0165,-.0953,1.1645,-.1598,-.098,.9676,-.2389,-.2952,1.0745,-.2095,-.1068,1.3125,.1838,-.1885,1.3811,.3672,-.2883,1.5525,.2584,-.2174,1.54,.0159],[-.0919,.8652,.121,-.1092,1.3078,-.0078,-.055,1.1753,-.1478,-.0184,.9721,-.1967,-.2317,1.0402,-.2292,-.1283,1.3033,.1924,-.3166,1.2834,.2883,-.4269,1.4646,.2095,-.1998,1.5482,.0198],[-.0859,.8615,.114,-.1029,1.3098,.0078,-.0262,1.1895,-.1326,.0406,.9911,-.1672,-.1739,1.02,-.2328,-.146,1.2865,.2027,-.3488,1.2314,.2321,-.4996,1.3495,.1117,-.1839,1.5538,.0375],[-.0764,.8532,.1087,-.0966,1.3054,.0215,-.0067,1.1966,-.1204,.0773,1.0044,-.1529,-.1335,1.0037,-.2348,-.1508,1.265,.2105,-.3487,1.191,.1899,-.5071,1.2801,.0553,-.1721,1.5498,.0618],[-.0661,.8393,.1053,-.0821,1.2948,.0352,.004,1.1945,-.1152,.1031,1.0109,-.1539,-.1002,.979,-.2478,-.1315,1.239,.2212,-.3271,1.1707,.1751,-.4909,1.2666,.0521,-.163,1.5385,.0753],[-.0606,.8246,.1026,-.0626,1.2829,.0477,.0074,1.1866,-.1134,.1273,1.0195,-.1655,-.0625,.9465,-.2644,-.1019,1.2223,.2348,-.3038,1.1841,.182,-.4673,1.2994,.0762,-.1577,1.5259,.0606],[-.0614,.8182,.1083,-.046,1.2761,.0521,.0179,1.1722,-.1069,.1567,1.0183,-.1528,-.0068,.9162,-.271,-.09,1.2334,.2435,-.2956,1.2275,.1915,-.4401,1.3832,.1138,-.1636,1.5057,.0078],[-.0596,.8158,.1252,-.0425,1.2689,.046,.0468,1.1492,-.0878,.1881,.991,-.095,.0558,.895,-.2513,-.1182,1.2642,.2321,-.3236,1.2817,.1817,-.4124,1.4836,.1311,-.1867,1.4661,-.0447],[-.0521,.8033,.1425,-.0555,1.2491,.0358,.0675,1.1224,-.0592,.2004,.9622,-.0178,.0992,.8774,-.2015,-.1645,1.2763,.2009,-.3662,1.3187,.1505,-.365,1.5332,.0787,-.2225,1.419,-.0659],[-.0394,.7865,.1557,-.0672,1.2242,.0289,.0749,1.103,-.0442,.2003,.9549,.0417,.1302,.8552,-.1488,-.1921,1.2626,.1783,-.3882,1.2991,.1058,-.322,1.4638,-.0345,-.2477,1.3831,-.0658],[-.0324,.7781,.1615,-.0712,1.2095,.0191,.0775,1.0948,-.0513,.1965,.9608,.0625,.1524,.8254,-.1132,-.199,1.2363,.1702,-.3873,1.2129,.0752,-.3359,1.2694,-.1378,-.2553,1.3762,-.0518],[-.0325,.7707,.1632,-.0711,1.1969,.0076,.0788,1.0843,-.0631,.2007,.9584,.0565,.1671,.7971,-.0985,-.1955,1.2051,.1652,-.3701,1.1182,.0817,-.3797,1.061,-.137,-.2507,1.3745,-.0454],[-.034,.7616,.1592,-.0727,1.1844,-.0049,.0736,1.0691,-.0789,.2068,.9494,.035,.1774,.7803,-.1122,-.1933,1.1927,.1556,-.3652,1.0722,.1246,-.4314,.9519,-.0552,-.2434,1.3729,-.0473],[-.0338,.7603,.1546,-.0792,1.1811,-.0134,.0575,1.0596,-.0957,.2042,.9432,.0042,.1717,.773,-.1411,-.1856,1.1872,.1572,-.3592,1.0667,.1768,-.4712,.9217,.0442,-.2415,1.3792,-.0414],[-.0302,.7703,.1482,-.0952,1.1903,-.0155,.0303,1.0659,-.1104,.1896,.9452,-.0388,.1417,.7771,-.1823,-.181,1.1948,.1663,-.3541,1.0785,.2055,-.4927,.9205,.1219,-.253,1.3935,-.0285],[-.021,.7851,.1386,-.117,1.205,-.009,-.002,1.0849,-.1213,.1646,.9569,-.0908,.0925,.8003,-.2372,-.1784,1.2065,.1824,-.35,1.086,.2155,-.4947,.9244,.1513,-.2698,1.4129,-.0032],[-.0091,.7916,.1236,-.1373,1.2128,.006,-.0289,1.109,-.1271,.1316,.9717,-.1473,.0256,.8383,-.2961,-.1784,1.2003,.2024,-.3357,1.0582,.2116,-.4857,.9111,.1276,-.2863,1.4229,.0319],[4e-4,.7916,.103,-.1524,1.2147,.0255,-.0495,1.1367,-.1278,.0972,.9983,-.1938,-.0403,.8958,-.3413,-.1745,1.1727,.2207,-.3118,1.0119,.2024,-.4714,.8782,.1139,-.2813,1.4351,.0726],[-.0023,.8013,.0754,-.1593,1.2303,.0536,-.0828,1.1744,-.1231,.0599,1.0551,-.2253,-.0925,.9643,-.3657,-.146,1.1526,.238,-.2713,.9857,.199,-.4462,.8641,.1229,-.2535,1.4652,.1141],[-.0217,.825,.0465,-.1502,1.2637,.0784,-.1178,1.221,-.1149,.0208,1.1276,-.2458,-.131,1.0195,-.3739,-.1009,1.1583,.2406,-.2231,.9897,.1996,-.4226,.8953,.1498,-.2309,1.5046,.1396],[-.0501,.8514,.0321,-.1322,1.3001,.0851,-.141,1.2606,-.1113,-.0121,1.1726,-.255,-.1576,1.0515,-.3788,-.0627,1.1801,.2278,-.1953,1.0177,.1946,-.415,.9639,.1991,-.2131,1.5427,.1433],[-.075,.8668,.0417,-.1101,1.3256,.0695,-.1239,1.2752,-.124,-.0106,1.1614,-.2627,-.1701,1.0564,-.3838,-.0549,1.2054,.2178,-.2118,1.063,.2066,-.4321,1.0661,.2583,-.1973,1.5674,.1236],[-.0887,.8723,.061,-.0895,1.3348,.0448,-.0703,1.2588,-.1398,.0224,1.1052,-.253,-.1592,1.0426,-.3724,-.0827,1.2403,.2206,-.2641,1.1316,.2386,-.4742,1.1774,.3088,-.189,1.5705,.1007],[-.0905,.8764,.0751,-.0842,1.3362,.0255,-.0263,1.2353,-.1379,.0506,1.054,-.2172,-.134,1.0171,-.3425,-.125,1.2779,.2132,-.3211,1.2206,.2707,-.5159,1.3165,.3341,-.1885,1.5656,.0866],[-.0827,.8809,.0777,-.0931,1.3379,.0163,-.0151,1.2232,-.1288,.0565,1.0298,-.1791,-.1237,.9888,-.3094,-.1543,1.3111,.2059,-.354,1.3458,.2686,-.5424,1.4696,.2877,-.198,1.5642,.0807],[-.066,.8865,.0743,-.1002,1.3414,.0138,-.0183,1.224,-.1266,.0475,1.026,-.1655,-.1469,.987,-.2742,-.1518,1.3445,.2068,-.3375,1.4471,.2113,-.5342,1.5589,.2114,-.204,1.5646,.0896],[-.0497,.888,.0714,-.0949,1.3422,.0172,-.0294,1.227,-.1331,.0289,1.0274,-.1754,-.1885,1.0401,-.2366,-.1121,1.3407,.2167,-.2926,1.4477,.185,-.4832,1.5629,.1451,-.195,1.5609,.1111],[-.0349,.8834,.0688,-.0619,1.341,.025,-.0415,1.2309,-.1414,-.0151,1.0279,-.1974,-.2207,1.1219,-.203,-.0356,1.2981,.2198,-.2339,1.3714,.2012,-.4323,1.4561,.1332,-.1743,1.5519,.1263],[-.017,.8716,.0625,-.0299,1.3311,.0325,-.0631,1.2343,-.14,-.0897,1.0396,-.2203,-.2501,1.1931,-.1771,.0401,1.2599,.206,-.1535,1.2594,.2929,-.3359,1.2809,.1609,-.1537,1.5362,.1366],[.0043,.8411,.0535,-.0155,1.3007,.0542,-.1111,1.2214,-.1035,-.1773,1.06,-.2244,-.2949,1.2364,-.1456,.1071,1.2138,.1862,.0252,1.1105,.3525,-.16,1.0961,.2234,-.1406,1.5061,.1591],[.0264,.7954,.0456,-3e-4,1.2518,.0854,-.1541,1.1854,-.0256,-.2468,1.0818,-.186,-.3675,1.2402,-.0789,.164,1.1572,.1495,.2618,1.041,.2977,.049,.9834,.2468,-.1307,1.4558,.1847],[.0406,.7516,.0395,.0067,1.202,.1103,-.1708,1.137,.0421,-.2985,1.0839,-.1189,-.4619,1.1869,-.0012,.1888,1.1185,.1208,.3922,1.0735,.1616,.2117,.9538,.2271,-.1233,1.4013,.2157],[.0428,.7246,.0329,-.0015,1.1695,.1202,-.1822,1.097,.0704,-.3378,1.0641,-.0703,-.5327,1.1153,.0324,.1896,1.1076,.1108,.3999,1.1215,.0861,.2786,.9664,.1975,-.1259,1.3644,.2397],[.0366,.725,.024,-.0325,1.1649,.1138,-.2088,1.0826,.0636,-.3617,1.0404,-.0775,-.5625,1.0756,.0204,.1628,1.1176,.1055,.3729,1.1471,.0998,.2539,.9782,.1919,-.1579,1.3595,.2331],[.0267,.7535,.0152,-.0885,1.1861,.0944,-.2478,1.0982,.0093,-.3582,1.0454,-.1641,-.5499,1.0607,-.0451,.1052,1.1393,.1209,.3123,1.1359,.167,.1582,.9815,.2267,-.2221,1.3871,.1928],[.0099,.7971,.0156,-.1517,1.222,.0601,-.2558,1.1379,-.0898,-.2689,1.0581,-.286,-.469,1.0513,-.1808,.0128,1.1618,.1567,.1837,1.0959,.2638,-.0077,.9755,.2582,-.2912,1.429,.1378],[-.0178,.835,.0301,-.1919,1.2593,.0266,-.1883,1.193,-.1629,-.0916,1.0831,-.3165,-.3169,1.0639,-.3152,-.1045,1.177,.1851,-.0305,1.0589,.3452,-.2157,.958,.2634,-.3482,1.4552,.1011],[-.0541,.8546,.046,-.2064,1.2859,-8e-4,-.1,1.2356,-.163,.0662,1.1375,-.2513,-.1426,1.1014,-.3304,-.219,1.1921,.1749,-.2516,1.0581,.3362,-.4203,.9479,.2333,-.3972,1.4465,.0692],[-.0857,.8578,.0544,-.2073,1.296,-.019,-.0509,1.2474,-.1336,.143,1.1612,-.1364,-.0295,1.133,-.2799,-.2895,1.2066,.1403,-.3985,1.0708,.2617,-.5637,.9506,.1648,-.4184,1.4319,.0306],[-.1035,.8541,.0599,-.21,1.294,-.0243,-.038,1.2416,-.1111,.1496,1.1581,-.0574,.025,1.1428,-.2455,-.3218,1.2102,.1196,-.4733,1.0808,.1923,-.6415,.9607,.1002,-.4218,1.4317,.0081],[-.1101,.8461,.0641,-.2119,1.2862,-.0232,-.0333,1.2327,-.095,.1456,1.1464,-.0203,.0409,1.1319,-.2203,-.3389,1.2044,.1088,-.5085,1.0843,.1521,-.6693,.9522,.0634,-.4204,1.4306,-.0025],[-.1102,.8389,.0659,-.2077,1.2799,-.0205,-.0275,1.2249,-.0871,.1466,1.1288,-.0127,.0366,1.1211,-.2102,-.3413,1.2008,.1066,-.4957,1.0607,.1461,-.6514,.9282,.0491,-.4153,1.4268,-.0069],[-.1014,.8338,.0654,-.1974,1.276,-.0153,-.0218,1.2184,-.0914,.1533,1.1159,-.0291,.027,1.1136,-.2167,-.3257,1.1996,.1189,-.4591,1.0392,.1577,-.6135,.9093,.0555,-.4038,1.4254,-7e-4],[-.0807,.833,.0641,-.1854,1.275,-.0057,-.02,1.2176,-.1022,.1631,1.113,-.0782,.0019,1.1133,-.2369,-.2992,1.2027,.1433,-.427,1.0373,.1797,-.5867,.9132,.0782,-.3894,1.4268,.0232],[-.0498,.8433,.0606,-.1698,1.2836,.0133,-.0335,1.2274,-.1219,.1393,1.1121,-.1652,-.0638,1.1244,-.264,-.2372,1.2068,.1861,-.3899,1.0629,.2175,-.5485,.9334,.1212,-.3695,1.4401,.0598],[-.0205,.8547,.0552,-.1409,1.2969,.0457,-.0869,1.23,-.1356,.0424,1.1073,-.2509,-.1826,1.1218,-.2698,-.1226,1.2193,.2296,-.2733,1.0826,.2899,-.4348,.9525,.1994,-.36,1.4316,.0909],[.0043,.847,.0527,-.106,1.291,.072,-.1672,1.2031,-.0981,-.1023,1.0986,-.271,-.3197,1.0648,-.2183,.012,1.2218,.2179,-.0406,1.0753,.3621,-.2236,.9641,.2893,-.3406,1.393,.1253],[.0307,.801,.0548,-.0862,1.2399,.103,-.2159,1.1373,-.0113,-.2185,1.0671,-.2116,-.3943,.9708,-.1068,.0936,1.1845,.1705,.225,1.126,.3264,.0614,.9702,.3377,-.296,1.3754,.1789],[.0498,.732,.0556,-.0587,1.1657,.1474,-.2154,1.0618,.0763,-.2472,.992,-.1216,-.4018,.9017,.0165,.1394,1.134,.1613,.3389,1.2026,.1841,.3044,1.0113,.2999,-.2255,1.3445,.2371],[.0586,.6817,.0561,-.0306,1.1123,.1777,-.1904,.9984,.1335,-.2381,.9076,-.0523,-.3788,.8475,.1143,.1691,1.0996,.1581,.3319,1.2019,.0682,.3935,1.0367,.2099,-.16,1.3091,.2888],[.068,.665,.0579,-.0231,1.091,.192,-.1789,.967,.1644,-.2469,.8603,-.006,-.3598,.8026,.1813,.1731,1.0859,.1477,.3268,1.1532,.0178,.4155,.9989,.1574,-.1395,1.2891,.3145],[.0769,.6666,.0576,-.0243,1.0887,.1983,-.18,.9639,.1732,-.2659,.8489,.0169,-.3617,.7965,.2149,.1705,1.0782,.1492,.3349,1.1121,.0193,.4258,.9457,.1427,-.1491,1.2839,.3165],[.0813,.6747,.0561,-.0271,1.0933,.2026,-.1837,.9714,.1695,-.2797,.8578,.0181,-.3732,.8156,.2197,.169,1.0797,.1606,.3437,1.0978,.0415,.4173,.9132,.1496,-.157,1.2903,.3113]];var $e=D,ci=cn,us=new $e(0,1,0),Xt=(i,e,t)=>It.smoothstep(i,e,t),qr=(i,e,t)=>1-Xt(Math.abs(i-e),0,t),fn=It.clamp,hs=(i,e)=>i.body.localToWorld(e),Py=(i,e,t)=>Math.sin(Math.PI*fn((i-e)/(t-e),0,1)),Ly=i=>"bq".includes(i.t),Dy=i=>i.sides[1].elbow.position.length()+i.sides[1].hand.position.length(),Mn=i=>i.body.scale.y;function Uy(i){let e=fn(i,0,Fc.length-1.001),t=Math.floor(e);return Array.from({length:9},(n,s)=>new $e().fromArray(Fc[t],s*3).lerp(new $e().fromArray(Fc[t+1],s*3),e-t))}function Ny(i,e,t,n,s){if(!t)return;let r=i.weapon==="Hammer",o=r?new $e(0,.416,.174):new $e(0,i.tip,0),a=o.length(),l=i.sides[1],c=Dy(i)-.003,h=l.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),d=i.body.worldToLocal(e.clone()).sub(h),u=d.length()-fn(d.length(),a-c,a+c);if(u!==0&&!s){let A=d.clone().setY(0),M=Math.sqrt(Math.max(0,(d.length()-u)**2-d.y**2));A.setLength((A.length()-M)*t),i.position.add(A.clone().multiply(i.body.scale).applyQuaternion(i.quaternion));for(let v of i.sides){let C=(v.s>0?.115:-.118)-Math.min(.102,A.z*.47);Gs(v,C,Math.max(.056,-i.body.position.y/Mn(i)),v.s<0?.044*t:0,v.s*.11,v.s<0?.35*t:0)}}let f=i.sides[1],g=i.body.worldToLocal(e.clone()),x=f.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),m=g.clone().sub(x),p=m.length(),b=m.normalize(),y=fn((p*p+c*c-a*a)/(2*p),-c,c),_=new $e(r?-.32:.72,n?.81:-.59,-.25);_.addScaledVector(b,-_.dot(b)).normalize();let S=x.addScaledVector(b,y).addScaledVector(_,Math.sqrt(Math.max(0,c*c-y*y)));vt(i,f,S,t);let T=g.sub(i.arm.position).normalize(),w=new ci().setFromUnitVectors(us,T);if(r){let A=new $e(0,-1,0).addScaledVector(T,T.y).normalize(),M=T.clone().cross(A).normalize();w.setFromRotationMatrix(new lt().makeBasis(M,T,A)),w.multiply(new ci().setFromAxisAngle(new $e(1,0,0),-Math.atan2(o.z,o.y)))}i.arm.quaternion.slerp(w,t)}function Fy(i,e,t,n){let s=i.sides[t?0:1],r=s.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),o=t?new $e(0,.018,.102).multiply(i.shield.scale).applyQuaternion(i.shield.quaternion):new $e,a=i.body.worldToLocal(e.clone()).sub(o).sub(r),l=s.elbow.position.length()+s.hand.position.length()-.001,c=fn(a.y,-.94*l,.94*l),h=(a.y-c)*n;if(Math.abs(h)>1e-5){i.body.position.y+=h*Mn(i);let x=fn(-i.body.position.y/Mn(i),0,.26);for(let m of i.sides)Gs(m,.097*m.s,x,0,m.s*.068)}let d=Math.sqrt(l*l-c*c),u=new $e(s.s*-.28,0,1).setLength(d).setY(c).add(r);vt(i,s,u,n);let f=t?lm(i):i.arm.getWorldPosition(new $e),g=e.clone().sub(f).multiplyScalar(n);i.position.add(g.setY(0))}function Oy(i,e,t){let n=e.shield,s=n.worldToLocal(Oc(i)),r=n.worldToLocal(i.arm.getWorldPosition(new $e)),o=new $e,a=0;for(let h=0;h<=6;h++){o.lerpVectors(s,r,h/6);let d=Math.max(Math.abs(o.x)/.16,Math.abs(o.y)/.19),u=(.102-o.z)*(1-Xt(d,1,1.65));a=Math.max(a,u)}if(!a)return;let l=new $e(0,0,1).applyQuaternion(e.quaternion),c=n.worldToLocal(n.getWorldPosition(new $e).add(l)).z;i.position.addScaledVector(l,a*(1-Xt(Math.abs(t),.049,.07))/c)}function By(i,e){let{block:t,attack:n,wind:s,recoil:r,dodge:o,finish:a,fall:l,step:c,frame:h,leap:d}=e,u=Uy(h),f=u[5].clone().sub(u[2]),g=u[1].clone().sub(u[0]),x=i.t==="r",m=Ly(i),b=.41*fn(-Math.atan2(f.z,f.x),-1.34,1.34)+.56*s-.78*n+.24*t+.65*o;i.spine.rotation.set(.52*g.z-.31*s+.41*n-.59*r+.76*o,b,-.18*s+.28*n+.53*o-.16*t,"YXZ"),i.head.rotation.set(-.16*n+.24*r-.43*o,-b*.68,-.22*o);let y=.047+fn(.82-u[0].y,0,.29)*.14+.051*s+.041*t+.099*o+.044*r;i.body.position.set(0,(-y+d)*Mn(i),0),i.body.rotation.set(-1.53*l,0,l*.16),i.body.position.y+=(y+.129)*Mn(i)*l,i.base.visible=!1;for(let[T,w]of i.sides.entries()){let A=T?5:2,M=i.spine.quaternion.clone().invert(),v=u[A+1].clone().sub(u[A]).applyQuaternion(M),C=u[A+2].clone().sub(u[A+1]).applyQuaternion(M);Lu(w,v,C),Wr(i,w);let P=w.s===1,N=(P?.107:-.099)+(P?.062:-.042)*n+c*w.s*.075,F=(P?Math.max(0,c):Math.max(0,-c))*.073+d*(P?.17:.02),U=Math.max(.055,.34-y-F),O=Math.min(.3399,Math.hypot(U,N)),W=Math.acos(fn((O*O-.15**2-.19**2)/.057,-1,1)),k=-Math.atan2(N,U)-Math.atan2(.19*Math.sin(W),.15+.19*Math.cos(W));w.thigh.position.y=.425,w.thigh.rotation.set(k*(1-l*.85),0,w.s*.115),w.knee.rotation.x=W*(1-.9*l),w.ankle.rotation.x=-(k+W)*(1-l)}let _=new $e(x?.086:m?.249:.171,.605,.173);_.y+=s*(x?.29:.21)+m*.055+n*.06,_.x+=s*.079-n*.105,_.z-=s*.21,vt(i,i.sides[1],_,.71+.27*s),vt(i,i.sides[0],new $e(-.156+.12*t,.6+.12*t,.105+.195*t),.62+t*.38),i.shield.rotation.set(-.22*t,.18,-.21*t);let S=i.t==="k"||i.t==="q";i.arm.rotation.set(.4+n*1.6-s*(x?1.8:1.12)+r*.74,0,-.37+(S?1.81:.91)*n-.65*s,"ZXY"),a&&x&&i.guard==="None"&&(i.arm.rotation.x-=.58*s,vt(i,i.sides[0],i.arm.position.clone().add(new $e(-.08,-.025,.01)),s*.93))}function am(i,e){if(i.guard!=="None"||!["Greatsword","Hammer","Lance"].includes(i.weapon))return;let t=new $e(0,1,0).applyQuaternion(i.arm.quaternion),s=i.sides[0].shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position).sub(i.arm.position).dot(t),r=i.weapon==="Greatsword"?-.081:fn(s,.083,.153);vt(i,i.sides[0],i.arm.position.clone().addScaledVector(t,r),e)}var lm=i=>i.shield.localToWorld(new $e(0,.018,.102)),Oc=i=>i.arm.localToWorld(i.weapon==="Hammer"?new $e(0,.416,.174):new $e(0,i.tip,0)),ky=(i,e,t)=>1-Xt(i,e,t),Gu=It.lerp,zn=(i,e,t,n,s)=>Xt(i,e,t)*ky(i,n,s),Wu=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,rm=(i,e,t)=>2*Math.PI*Xt(i,e,t),cm=(i,e,t)=>{let n=fn((i-e)/(t-e),0,1);return 4*n*(1-n)};function zy(i){let{source:e,victim:t,reply:n,move:s}=i;if(i.range)return i.range;let r=n==="shield"?.3:n==="parry"?.33:n==="ward"?.39:.107,o=i.shieldDrive?.31:s==="punch"?.25:e.tip+.115;return i.miss?Mn(e)*o+Mn(t)*.36:Mn(e)*(o-(n==="joint"?.09:0))+r*Mn(t)}function Vy(i,e){let{a:t,d:n,from:s,to:r,plan:o}=i,a=r.clone().sub(s).normalize(),l=o.opening,c=0,h=0,d=0,u=.078;for(let U of o.beats){let O=U.at-.009,W=Xt(e,u,O);l=Gu(l,zy(U),W),c=Gu(c,U.angle*o.flip,W),h=Gu(h,U.push,W),d+=Py(e,u,O)*(U.actor==="a"?1:-1),u=U.at+.014}let f=Xt(e,0,.098),g=Xt(e,.894,1),x=a.clone().applyAxisAngle(us,c),m=x.clone().cross(us),p=i.defenderFrom??=n.position.clone();n.position.lerpVectors(p,r,f).addScaledVector(a,-h);let b=n.position.clone().addScaledVector(x,-l);t.position.lerpVectors(s,b,f);let y=0,_=0,S=0,T=0,w=0,A=0,M=zn(e,0,.105,.116,o.beats[0].at),v=o.entrance;(v==="circle"||v==="flank")&&t.position.addScaledVector(m,M*(v==="circle"?.58:-.37)*o.flip),(v==="charge"||v==="ambush")&&n.position.addScaledVector(a,M*.52),(v==="float"||v==="sky")&&(S=.34*zn(e,.07,.26,.74,.9)),v==="sky"&&(T=.41*zn(e,.09,.32,.72,.825)),v==="rush"&&t.position.addScaledVector(a,-M*.43);for(let U of o.beats){let O=e-U.at,W=U.source,k=U.victim;if(U.miss){let Y=zn(O,-.093,-.009,.006,.078);k===t?y+=Y:_+=Y;let j=k===t?1:-1;k.position.addScaledVector(m,(U.reply==="duck"?.095:.43)*Y*j*o.flip),U.reply==="evade"&&k.position.addScaledVector(x,-j*Y*.26)}if(U.move==="vault"||U.move==="dive"){let Y=cm(O,-.176,.065),j=(U.move==="vault"?.72:.43)*Y;W===t?S+=j:T+=j,W.position.addScaledVector(m,Y*.33*o.flip)}if((U.move==="spin"||U.move==="cross")&&(W===t?w+=rm(O,-.132,-.009):A+=rm(O,-.132,-.009)),!U.last&&!U.miss){let Y=qr(O,.034,.034)*(U.heavy?.139:.064);k.position.addScaledVector(x,k===t?-Y:Y)}}let C=fn((e-.725)/.116,0,1),P={p:.34,r:.13,b:.31,k:.24,n:.51,q:.43}[n.t]*(t.t==="r"?1.72:1);n.position.addScaledVector(x,P*C*(2-C)),t.position.lerp(r,g);let N=n.position.clone().sub(t.position).normalize(),F=Math.atan2(N.x,N.z);return i.startYaw??=[t.rotation.y,n.rotation.y],t.rotation.y=Wu(i.startYaw[0],F,f)+w,t.rotation.y=Wu(t.rotation.y,t.key[0]==="w"?Math.PI:0,g),n.rotation.y=Wu(i.startYaw[1],F+Math.PI,f)+A,{axis:x,side:m,gap:l,step:d,enter:f,leave:g,dodgeA:y,dodgeD:_,liftA:S,liftD:T,out:C}}function om(i,e,t,n,s,r,o){let a=i.plan,l=e===i.a,c=0,h=0,d=0,u=0;for(let b of a.beats){let y=t-b.at;e===b.source?(h+=qr(y,-.066,.054),c+=zn(y,-.064,-.006,.008,.075)):(!b.last&&!b.miss&&(d+=zn(y,-.084,-.009,.01,.069)),b.miss||(u+=qr(y,.036,.036)*(b.last?1.27:.53)))}let f=zn(t,0,.087,.89,1),g=zn(t,.079,.15,.165,.26),x=a.entrance==="march"?Math.sin(t*55):a.entrance==="brace"?-.68:0,m=a.entrance==="rush"||a.entrance==="circle"?.44:0;l&&(n+=g*m);let p=l?2+68*Xt(t,.13,.765):1+67*Xt(t,.07,.686);By(e,{block:d,wind:h,attack:c,recoil:u,dodge:n,finish:t>.55,fall:o,step:r*.79+g*x*.48,leap:s/Mn(e),frame:p}),l&&a.entrance==="brace"&&(vt(e,e.sides[0],new $e(-.11,.674,.25),g),e.spine.rotation.x+=.22*g);for(let b of a.beats){let y=t-b.at;if(b.source===e){let _=zn(y,-.117,-.058,.009,.066);if(!_)continue;if(qs(e,b.clip,fn(.68+y*5.65,0,1),_),b.magic){let S=["storm","seal","nova","meteor","duality","bind"].includes(b.move);vt(e,e.sides[1],new $e(.19,S?.876:.72,.156),_),vt(e,e.sides[0],new $e(-.18,S?.82:.685,.22),_)}b.shieldDrive?(b.move==="charge"&&(e.spine.rotation.z+=.32*_),vt(e,e.sides[0],new $e(-.066,.643,.264),_)):b.move==="punch"&&(vt(e,e.sides[1],new $e(.085,.648,.264),_),e.arm.quaternion.slerp(new ci().setFromAxisAngle(us,-.3),_),vt(e,e.sides[0],new $e(-.255,.562,.025),_)),(b.move==="vault"||b.move==="dive")&&(e.spine.rotation.z-=.43*h*_,vt(e,e.sides[1],new $e(.2,.95,.04),h*_))}else{let _=zn(y,-.086,-.014,.011,.071);if(!_)continue;if(b.reply==="parry"||b.reply==="deflect"){vt(e,e.sides[1],new $e(.142,.573,.207),_);let S=b.reply==="deflect"?-.89:-.7;e.arm.quaternion.slerp(new ci().setFromUnitVectors(us,new $e(S,.69,.35).normalize()),_)}else if(b.reply==="ward"||b.reply==="absorb"||b.reply==="clash")vt(e,e.sides[0],new $e(-.082,.71,.227),_),vt(e,e.sides[1],new $e(.186,.767,.135),_),e.arm.rotation.x-=.31*_;else if(b.reply==="shield")vt(e,e.sides[0],new $e(-.07,.638,.229),_),e.shield.rotation.set(-.1*_,.11*_,-.12*_);else if(["trapped","stagger","snare"].includes(b.reply))e.spine.rotation.x-=.29*_,e.arm.rotation.z-=.83*_;else if(b.last){let S=zn(y,-.085,-.019,.009,.061);vt(e,e.sides[0],new $e(-.32,.49,.05),S),vt(e,e.sides[1],new $e(.316,b.reply==="focus"?.83:.518,.071),S),e.arm.rotation.z-=.65*S}}}if(l&&a.entrance==="invoke"&&(vt(e,e.sides[0],new $e(-.204,.828,.132),g),e.arm.rotation.z-=g*.77),s>0?e.shadow.scale.setScalar(.35/(1+s)):e.shadow.scale.set(.35,.32,1),!l&&t>.72){let b=Xt(t,.729,.86),y=cm(t,.726,.848),_=e.t==="r";qs(e,_||e.t==="k"?"kneel":"broken",b,Xt(t,.72,.776));let S={p:.22,n:-.84,r:.06,k:-.21,b:.51,q:-.45}[e.t];e.body.rotation.z+=S*o,e.body.position.y+=y*{p:.086,n:.21,r:.005,k:.04,b:.16,q:.23}[e.t]*(i.a.t==="r"?1.72:1),_&&(e.body.position.y-=.14*qr(t,.786,.055),e.spine.rotation.x+=.54*qr(t,.795,.059)),e.t==="k"&&e.power(1-b)}if(l&&t>.755){let b=zn(t,.755,.822,.917,.99),y=a.victory;qs(e,y,Xt(t,.755,.9),b);let _=y==="raise"||y==="salute";vt(e,e.sides[1],new $e(_?.148:.26,y==="raise"?.896:_?.667:.531,.146),b),vt(e,e.sides[0],new $e(-.204,.539,.129),b),e.head.rotation.x-=b*(_?.17:.035);let S=qr(t,.868,.083),T={p:.19,n:.08,b:-.04,r:.26,q:-.14,k:.31}[i.d.t];e.head.rotation.x+=T*S,e.t==="p"&&vt(e,e.sides[0],new $e(-.11,.692,.173),S),e.t==="r"&&(e.spine.rotation.x+=S*.22),e.t==="b"&&vt(e,e.sides[0],new $e(-.21,.758,.122),S),e.t==="n"&&(e.arm.rotation.z-=.84*S),e.t==="q"&&(e.arm.rotation.z+=.54*S),e.t==="k"&&(e.spine.rotation.y+=.35*S)}if(f<1&&l||t<.087){let b=1-f;e.body.position.multiplyScalar(f),e.spine.quaternion.slerp(new ci,b),e.head.quaternion.slerp(new ci,b);for(let w of e.sides)for(let A of[w.thigh,w.knee,w.ankle])A.quaternion.slerp(new ci,b);let y=e.arm.quaternion.clone(),_=e.shield.quaternion.clone(),S=e.sides.flatMap(w=>[w.shoulder,w.elbow]),T=S.map(w=>w.quaternion.clone());ls(e),S.forEach((w,A)=>w.quaternion.slerp(T[A],f)),e.arm.quaternion.slerp(y,f),e.shield.quaternion.slerp(_,f)}for(let b of e.sides)Wr(e,b);am(e,f*(1-o))}function Hy(i){let e=i.victim;switch(i.reply){case"shield":return lm(e);case"deflect":case"parry":return e.arm.localToWorld(new $e(0,Math.min(.243,e.tip*.66),0));case"ward":case"absorb":return hs(e,new $e(0,.634,.4));case"clash":return i.source.position.clone().lerp(e.position,.5).setY((Mn(i.source)+Mn(e))*.32+(i.source.body.position.y+e.body.position.y)*.5);case"duck":return hs(e,new $e(-.085,1.15,.11));case"evade":case"sidestep":return hs(e,new $e(-.37,.77,.39));case"focus":return hs(e,new $e(.132,.72,.102));case"joint":return hs(e,new $e(.087,.34,.1));case"shoulder":return hs(e,new $e(.104,.746,.089));case"ribs":return hs(e,new $e(-.046,.53,.095));default:return hs(e,new $e(.018,.615,.096))}}function hm(i,e){let{a:t,d:n,plan:s}=i,r=Vy(i,e),{axis:o,side:a,step:l,dodgeA:c,dodgeD:h,liftA:d,liftD:u}=r,f=Xt(e,n.t==="r"?.78:.744,n.t==="r"?.872:.854);om(i,t,e,c,d,l,0),om(i,n,e,h,u,-l,f);let g=s.beats,x=0;for(;x<g.length-1&&e>(g[x].at+g[x+1].at)/2;)x++;let m=g[x],{source:p,victim:b,move:y,last:_,magic:S,miss:T}=m,w=e-m.at,A=Hy(m),M=zn(w,-.056,-.005,.006,.049);M>0&&!S&&(m.shieldDrive||y==="punch"?T||Fy(p,A,m.shieldDrive,M):(Ny(p,A,M,["overhead","reverse"].includes(m.clip),T),am(p,1))),m.reply==="shield"&&!S&&!m.shieldDrive&&y!=="punch"&&Math.abs(w)<.07&&Oy(p,b,w),w>=0&&i.lock!==x&&(i.lock=x,i.contact=A.clone()),w>=0&&A.copy(i.contact);let v=Xt(e,.832,.924);n.dissolve(v),n.visible=v<1,n.shadow.scale.multiplyScalar(1-v),n.shield.scale.set(n.t==="r"?1.46:1,n.t==="r"?1.75:1,1).multiplyScalar(1-Xt(e,.803,.87)),n.head.children[0].visible=e<.899,Gy(i,e,o,a);let C=t.position.clone().lerp(n.position,.5);return C.y=Math.max(Mn(t)+d,Mn(n)+u)*.513,{...r,...m,index:x,age:w,contact:A,mid:C,fall:f,liftA:d,liftD:u}}function Gy(i,e,t,n){let s=i.d,r=s.arm;if(e<.739)return;if(s.glove.visible=!1,s.sides[1].hand.scale.x=1,!i.drop){let T=r.getWorldPosition(new $e),w=r.getWorldQuaternion(new ci),A=t.clone().addScaledVector(n,.76).normalize(),M=A.clone().cross(us).normalize(),v=new ci().setFromRotationMatrix(new lt().makeBasis(M,A,us));i.drop={start:T,q:w,flat:v}}let{start:o,q:a,flat:l}=i.drop,c=fn((e-.739)/.17,0,1),h=c*(2-c),d=s.weapon==="Hammer"?.53:.64,u=fn(c/d,0,1),f=fn((c-d)/(1-d),0,1),g=new ci().setFromAxisAngle(n,Math.PI*2*u),x=a.clone().premultiply(g).slerp(l,Xt(u,.68,1)),m=us.clone().applyQuaternion(x),p=Mn(s),b={Hammer:.22,Staff:.39,Lance:.317,Greatsword:.19}[s.weapon]||.14,y=s.weapon==="Hammer"?.176:.046,_=p*(y+Math.max(-m.y*s.tip,m.y*b)),S=o.clone().addScaledVector(n,-.95*h).addScaledVector(t,.54*h);S.y=Math.max(_,o.y*(1-u*u)+_*u*u+.87*u*(1-u))+.083*Math.sin(f*Math.PI),r.position.copy(s.body.worldToLocal(S)),r.quaternion.copy(s.body.getWorldQuaternion(new ci).invert().multiply(x)),r.scale.setScalar(1-Xt(e,.879,.927))}var Ys=D,Xs=new Ys(0,1,0),um=new Ys(0,0,1),Xr=It.smoothstep,Wy=It.clamp,dm={transparent:!0,blending:vn,depthWrite:!1,side:zt};function fm(i){let e=new At,t=new it;function n(m,p,b){let y=new Un(m,new _t({...dm,opacity:b}),p);return i.add(y),y.frustumCulled=!1,y.instanceMatrix.setUsage(ua),y}let s=n(new un(.78,1,1,5),148,.88),r=n(new Fn(1),72,.92),o=n(new oi(1,.018,5,56),16,.76),a=new Qe(new ri(1,40),new _t({...dm,opacity:.18}));i.add(a);function l(m,p,b,y,_,S,T){e.position.copy(p),e.quaternion.copy(b),e.scale.set(y,_,S),e.updateMatrix(),m.setColorAt(m.count,t.set(T)),m.setMatrixAt(m.count++,e.matrix)}let c=(m,p)=>new cn().setFromUnitVectors(m,p.clone().normalize());function h(m,p,b,y,_=s){let S=p.clone().sub(m);l(_,m.clone().lerp(p,.5),c(Xs,S),b,S.length()*(_===s?1:.5),b,y)}function d(m,p,b,y,_,S=.06){let T=m;for(let w=1;w<=12;w++){let A=w/12,M=Math.sin(A*Math.PI)*S,v=m.clone().lerp(p,A);v.x+=M*Math.cos(37*w+_),v.y+=M*Math.sin(17*w+_),v.z+=M*Math.sin(63*w-_),h(T,v,b,y),T=v}}function u(m,p,b,y,_,S){let T=c(um,p);if(l(o,m,T,b,b,b,y),!!S){l(o,m,T,b*.81,b*.81,b,y);for(let w=0;w<12;w++){let A=_*4+w*Math.PI/6,M=v=>new Ys(Math.cos(v),Math.sin(v),0).applyQuaternion(T).multiplyScalar(b*.82).add(m);h(M(A),M(A+Math.PI*(w%2?2/3:1/19)),.006,y)}}}function f(m,p,b,y,_,S){a.visible=!0,a.quaternion.copy(c(um,p)),a.position.copy(m),a.scale.setScalar(b),a.material.color.set(y),u(m,p,b,y,_,S)}function g(m,p,b,y){for(let _=0;_<2;_++){let S;for(let T=0;T<=16;T++){let w=T*Math.PI/8+_*2+b*5,A=new Ys(Math.cos(w)*.36,.39+_*.28+Math.sin(w)*.145,Math.sin(w)*.36);A.multiplyScalar(m.body.scale.y).add(m.position),S&&h(S,A,y?.018:.01,p,T%2?s:r),S=A}}}function x(m,p,b,y,_,S,T){for(let w=0;w<S;w++){let A=T+2*Math.PI*w/S,M=m.clone().addScaledVector(b,Math.cos(A)*.69);M.y+=.79*Math.sin(A)+.23;let v=p.clone().sub(M).normalize();M.lerp(p,Xr(_,0,.92+.08*(w%3)/2));let C=M.clone().addScaledVector(v,S===1?-.67:-.43);h(C,M,.048,y,r),h(C,M,.011,16775661);let P=v.clone().cross(b).normalize();h(C.clone().addScaledVector(P,-.084),C.clone().addScaledVector(P,.084),.013,y)}}return(m,p,b)=>{let{source:y,victim:_,age:S,move:T,reply:w,contact:A,side:M,axis:v,tint:C,last:P}=b,N=Oc(y),F=Oc(_),U=m.plan.reduced,O=Xr(S,-.115,-.024)*(1-Xr(S,.003,.057)),W=Wy(1+S/.079,0,1);s.count=r.count=o.count=0,a.visible=!1;let k=S>=0?1-Xr(S,0,.115):0;for(let Y of m.plan.beats){let j=p-Y.at;if(j<-.045||j>.15)continue;let le=Xr(j,-.045,0)*(1-Xr(j,.079,.15));Y.move==="chain"||Y.move==="bind"?(g(Y.victim,Y.tint,p,le>.28),U||u(Y.victim.position.clone().setY(.039),Xs,.61*le,Y.tint,p,!1)):Y.move==="seal"&&u(Y.victim.position.clone().setY(.027),Xs,.67*le,Y.tint,p,!0)}if(O>0){let Y=Xi(_);if((w==="ward"||w==="absorb")&&f(A,v,.54*O,Y,p,!U),w==="clash"){let j=N.clone().lerp(A,W),le=F.clone().lerp(A,W);u(N,v,.38*O,C,p,!0),u(F,v,.37*O,Y,-p,!0),h(N,j,.036,C),h(F,le,.038,Y),U||d(F,le,.013,Y,p*118)}if(["beam","prism","lance","duality","shatter","burst"].includes(T)){let j=N.clone().lerp(A,W);h(N,j,(T==="burst"?.083:.042)*O,C),h(N,j,.016*O,16775661),u(N,v,(P?.46:.23)*O,C,p,!U),U||d(N,j,.013,C,p*125,.135)}if((T==="blades"||T==="prism"||T==="pierce")&&x(N,A,M,C,W,T==="pierce"?1:U?3:6,p*5),T==="nova"||T==="meteor"||T==="duality"){let j=A.clone().addScaledVector(Xs,1.15);u(j,Xs,.76*O,C,p,!U),x(j,A,v,C,W,U?3:9,p*6)}if(T==="storm"||T==="thunder"||T==="meteor"){let j=N.clone().addScaledVector(Xs,2.84);d(j,N,.027*O,C,p*118,.23),T==="storm"&&d(N,N.clone().lerp(A,W),.022,C,p*78)}if("nk".includes(y.t)&&!b.magic&&(d(y.arm.getWorldPosition(new Ys),N,.015*O,C,p*253),y.t==="n"&&!U)){let j=y===m.a?1:-1;for(let le=0;le<12;le++){let Se=y.position.clone().addScaledVector(M,.21*Math.sin(le*6.7));Se.y+=.18+le*.067+Math.max(0,y.body.position.y),h(Se,Se.clone().addScaledVector(v,-j*O*(.32+le*.044)),.006,le%2?C:qi(y).trail)}}"nk".includes(_.t)&&["parry","deflect"].includes(w)&&d(_.arm.getWorldPosition(new Ys),F,.012*O,Y,p*141)}if(k&&(b.heavy||T==="slam"||T==="nova"||T==="shatter"||T==="meteor")&&!b.miss){let Y=A.clone().setY(.026);if(u(Y,Xs,.06+(1-k)*(P?1.36:.74),C,p,!1),!U)for(let j=0;j<19;j++){let le=new Ys(Math.sin(j*2.4),0,Math.cos(j*2.4)),Se=Y.clone().addScaledVector(le,(1-k)*(.38+j*.047));Se.y+=Math.sin(k*Math.PI)*(.12+j*.018),h(Se,Se.clone().addScaledVector(le,.14*k),.034*k,C,r)}}for(let Y of[s,r,o])Y.visible=Y.count>0,Y.visible&&(Y.instanceMatrix.needsUpdate=!0,Y.instanceColor.needsUpdate=!0)}}function pm(i){let e={transparent:!0,blending:vn,depthWrite:!1},t=64,n=new Uint8Array(t*t*4);for(let w=0;w<t*t;w++){let A=Math.hypot(w%t-31.5,Math.floor(w/t)-31.5)/32;n.set([255,255,255,Math.round(255*Math.max(0,1-A)**3)],4*w)}let s=new Di(n,t,t);s.needsUpdate=!0;let r=new si(new Yn({...e,map:s})),o=new Un(new Ui(1,1),new _t({transparent:!0,map:s,depthWrite:!1,side:zt,color:1642025}),9);o.frustumCulled=!1,i.add(o);let a=new ki(10078975,.8);i.add(r,a,a.target);let l=new gt,c=new _t({...e,side:zt}),h=new Un(new Tn(.026,.012,.15),c,32);l.add(h);for(let w=0;w<32;w++){let A=new At,M=w*Math.PI/16;A.position.set(.88*Math.sin(M),0,.88*Math.cos(M)),A.rotation.y=M,w%4===0&&A.scale.set(2,1,2),A.updateMatrix(),h.setMatrixAt(w,A.matrix)}let d=new Qe(new Ps(.728,.745,64),c);d.rotation.x=-Math.PI/2,l.add(d),i.add(l);let u=new bt,f=new Rt(new Float32Array(96),3);u.setAttribute("position",f);let g=[];for(let w=0;w<30;w+=2)g.push(w,w+1,w+2,w+1,w+3,w+2);u.setIndex(g);let x=new Qe(u,new _t({...e,side:zt}));x.frustumCulled=!1,i.add(x);let m=new Un(new Fn(1),new _t({...e}),84);m.frustumCulled=!1;let p=new At;i.add(m);let b=new gt,y=new _t({...e}),_=Array.from({length:26},()=>{let w=new Qe(new un(.005,.007,1,5),y);return b.add(w),w});i.add(b);let S=new D(0,1,0);function T(w,A,M,v,C){let P=A;w.forEach((N,F)=>{let U=(F+1)/w.length,O=Math.sin(U*Math.PI)*C,W=A.clone().lerp(M,U);W.x+=O*Math.sin(F*13.5+v),W.y+=O*Math.cos(F*21.73+v),W.z+=O*Math.cos(F*7.48+v*2),N.position.lerpVectors(P,W,.5),N.scale.y=P.distanceTo(W)+.009,N.quaternion.setFromUnitVectors(S,W.clone().sub(P).normalize()),P=W})}return function(w,A,M,v,C,P,N,F,U,O,W){let k=w.plan.reduced;a.color.set(M.key[0]==="w"?10936319:16747420),a.target.position.copy(C),a.position.copy(C).addScaledVector(U,-3).y+=2;let Y=v>=0?Math.max(0,1-v/.056):0;if(o.visible=!k&&!O&&M.key[0]==="b"&&v>=0&&v<.132,o.visible){let ge=v/.132;o.material.opacity=.55*(1-ge);for(let Ge=0;Ge<o.count;Ge++)p.position.copy(C).addScaledVector(U,(Ge%3-1)*.16),p.position.x+=Math.cos(Ge*2.4)*ge*.54,p.position.z+=Math.sin(Ge*2.4)*ge*.54,p.position.y+=ge*(.29+Ge*.061),p.quaternion.setFromUnitVectors(new D(0,0,1),U),p.scale.setScalar(.27+ge*.91),p.updateMatrix(),o.setMatrixAt(Ge,p.matrix);o.instanceMatrix.needsUpdate=!0}r.material.color.set(W),r.visible=P.visible||!O&&Y>0,r.position.copy(P.visible?P.position:C),r.scale.setScalar(P.visible?1.65:(F?1.95:1.13)*Math.sqrt(Y)),l.visible=!k&&!!N&&F&&v>-.1&&v<.15,l.position.copy(C),l.position.y=.027,l.rotation.y=A*7,l.scale.setScalar((N?1.35:.92)+Math.max(0,v)*3),c.opacity=Math.min(1,(v+.1)*18,(.15-v)*12),c.color.set(W);let j=It.smoothstep(v,.089,.245);if(m.visible=!k&&F&&v>.089&&v<.245,m.visible){m.material.color.set(w.d.dye),m.material.opacity=Math.min(1,j*8)*(1-j);for(let ge=0;ge<m.count;ge++){let Ge=ge*2.399+j*1.75,Ye=.06+ge%9*.032+j*.55;p.position.copy(w.d.position),p.position.x+=Math.cos(Ge)*Ye,p.position.z+=Math.sin(Ge)*Ye,p.position.y=.07+ge%11*.023+j*(.48+ge%13*.121),p.rotation.set(Ge,j*8,Ge*2),p.scale.set(.025,.075,.021).multiplyScalar(1-j*.63),p.updateMatrix(),m.setMatrixAt(ge,p.matrix)}m.instanceMatrix.needsUpdate=!0}(w.swing!==M||v<-.105||w.ribbon!==w.lock&&v<-.035)&&(w.ribbon=w.lock,w.swing=M,w.samples=[]);let le=M.arm.localToWorld(new D(0,M.tip,0)),Se=M.arm.localToWorld(new D(0,.09,0));if(b.visible=!k&&P.visible&&!O&&v>-.085&&v<.067,b.visible){y.color.set(W),y.opacity=Math.min(1,(v+.085)*22,(.067-v)*18);let ge=v<0?P.position:C;T(_.slice(0,13),le,ge,A*300,.083);let Ge=M.t==="q"&&F?ge.clone().addScaledVector(S,2.2):le;T(_.slice(13),Ge,ge,-A*180,.16)}P.visible&&(le.copy(P.position),Se.copy(le),Se.y-=.13),w.samples.unshift({tip:le,base:Se,t:A}),w.samples=w.samples.filter(ge=>A-ge.t<.055).slice(0,16),w.samples.forEach((ge,Ge)=>{let Ye=(A-ge.t)/.055,ne=ge.base.clone().lerp(ge.tip,.32+.68*Ye);f.setXYZ(Ge*2,...ge.tip.toArray()),f.setXYZ(Ge*2+1,...ne.toArray())}),f.needsUpdate=!0,u.setDrawRange(0,(w.samples.length-1)*6),x.visible=!k&&v>-.098&&v<.044,x.material.color.set(N?W:qi(M).trail),x.material.opacity=Math.max(0,Math.min(.21,(v+.098)*13,(.044-v)*14))}}var ma=i=>It.smoothstep(i,0,1),mt;window.addEventListener("portalvolume",()=>{window.portalMuted&&mt?.suspend()});var gm=document.querySelector("#sound");function _m(){gm.textContent=localStorage.muted==="yes"?"Sound off":"Sound on"}_m();gm.onclick=()=>{localStorage.muted=localStorage.muted==="yes"?"no":"yes",_m()};document.addEventListener("click",()=>{window.AudioContext&&!window.portalMuted&&localStorage.muted!=="yes"&&(mt??=new AudioContext,mt.state==="suspended"&&mt.resume())});function mm(i,e,t){if(!mt||window.portalMuted||localStorage.muted==="yes")return;let n=mt.currentTime;if(Yr){let r=mt.createBufferSource(),o=mt.createBiquadFilter(),a=mt.createGain();r.buffer=Yr,o.type="lowpass",o.frequency.setValueAtTime(i?4200:7800,n),o.frequency.exponentialRampToValueAtTime(e?94:520,n+.11),a.gain.setValueAtTime(e?.42:.22,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.19),r.connect(o).connect(a).connect(mt.destination),r.start(),r.stop(n+.2)}let s={guard:[104,332,830],crush:[84,137,217],steel:[115,740,1130,1890]};for(let r of i?[330,495,660]:s[t]||s.steel){let o=mt.createOscillator(),a=mt.createGain();o.type=r<200?"triangle":"sine",o.frequency.setValueAtTime(r,n),o.frequency.exponentialRampToValueAtTime(r*(i?2:r<200?.24:.93),n+.22),a.gain.setValueAtTime((e?.095:.05)*(r>700?.42:1),n),a.gain.exponentialRampToValueAtTime(1e-4,n+(e?.65:.32)),o.connect(a).connect(mt.destination),o.start(),o.stop(n+.7)}}function $r(i){if(!mt||window.portalMuted||localStorage.muted==="yes")return;let e=mt.currentTime,t=i==="r",n="bq".includes(i);for(let s of{p:[205,620],n:[142,290],b:[554,831],q:[659,988],k:[128,390],r:[105,56,240]}[i]){let r=mt.createOscillator(),o=mt.createGain();r.type=n?"sine":"triangle",r.frequency.setValueAtTime(s,e),r.frequency.exponentialRampToValueAtTime(s*(n?1.06:.28),e+.14),o.gain.setValueAtTime(t?.14:.032,e),o.gain.exponentialRampToValueAtTime(1e-4,e+(t||n?.42:.14)),r.connect(o).connect(mt.destination),r.start(),r.stop(e+.46)}}function xm(i){let e=new gt,t=new _t({color:16765532}),n=new Bi(16755268,0,3),s=new Qe(new Zo(.135,1),t),r=new Qe(new oi(1,.022,6,48),t);r.rotation.x=Math.PI/2,e.add(n,s,r);let o=new Tn(.008,.085,.008),a=new Un(o,t,26),l=new At;a.frustumCulled=!1,a.instanceMatrix.setUsage(ua),e.add(a),i.add(e);let c=pm(e),h=fm(e);return function(u,f,g,x,m){if(e.visible=!!u?.d,!e.visible)return;let p=f;f=tm(p,u.plan.beats);let{a:b,d:y}=u,_=hm(u,f),{index:S,source:T,age:w,contact:A,magic:M,last:v,miss:C,side:P,axis:N}=_;h(u,f,_),v&&!u.charged&&(u.charged=!0,Yy(b.t,Math.max(.1,-w*u.duration/1e3))),u.drop&&!u.clatter&&f>.739+.17*(y.weapon==="Hammer"?.53:.64)&&(u.clatter=!0,mm(!1,!1));let F=v?1.16:.86;w>=-.053&&u.swoosh!==S&&(u.swoosh=S,qy(_.heavy,M)),!C&&w>=0&&u.beat!==S&&(u.beat=S,mm(M,v,_.sound),(v||_.heavy)&&Xy());let U=!C&&w>=0&&w<.11;t.color.set(_.tint),n.color.copy(t.color);let O=T.arm.localToWorld(new D(0,T.tip,0));if(s.visible=M&&["bolt","seal","chain","bind","clash"].includes(_.move)&&w>=-.079&&w<0,s.position.copy(O).lerp(A,ma(1+w/.079)),s.position.y+=.21*Math.sin(Math.PI*ma(1+w/.079)),s.scale.setScalar(v?1.13:.61),n.position.copy(s.visible?s.position:A),n.intensity=s.visible?1.36:U?(v?2.9:1.6)*(1-ma(w/.048)):0,u.plan.reduced&&(n.intensity*=.42),c(u,f,T,w,A,s,M,v,P,C,_.tint),r.visible=U&&!!M,r.position.copy(A),v?(r.rotation.set(Math.PI/2,0,0),r.position.y=.034):r.quaternion.setFromUnitVectors(new D(0,0,1),P),r.scale.setScalar(.035+ma(w/.109)*(v?1.24:.38)),a.visible=U,a.count=0,U)for(let k=0;k<(u.plan.reduced?7:26);k++){let Y=w*11,j=k*2.399,le=.33+k%7*.136;l.position.copy(A).addScaledVector(N,Math.cos(j)*le*Y*F),l.position.addScaledVector(P,Math.sin(j)*le*Y*.7),l.position.y+=Y*(k%9*.284-.64-Y*.95),!(l.position.y<=.025)&&(l.rotation.set(j,Y,-j+Y),l.scale.setScalar(F*(1-ma(Y))),l.updateMatrix(),a.setMatrixAt(a.count++,l.matrix))}U&&(a.instanceMatrix.needsUpdate=!0);let W=nm(u,p,_,g,x);for(let k of Object.values(m))k!==b&&k!==y&&(k.visible=W<.42);return _}}var Yr;function qy(i,e){if(!mt||window.portalMuted||localStorage.muted==="yes")return;let t=mt.currentTime;if(!Yr){Yr=mt.createBuffer(1,Math.floor(mt.sampleRate*.29),mt.sampleRate);let o=Yr.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1}let n=mt.createBufferSource(),s=mt.createBiquadFilter(),r=mt.createGain();n.buffer=Yr,s.type="bandpass",s.frequency.setValueAtTime(e?480:i?840:2100,t),s.frequency.exponentialRampToValueAtTime(e?3600:180,t+.26),r.gain.setValueAtTime(.001,t),r.gain.exponentialRampToValueAtTime(.125,t+.115),r.gain.exponentialRampToValueAtTime(.001,t+.275),n.connect(s).connect(r).connect(mt.destination),n.start()}function Xy(){if(!mt||window.portalMuted||localStorage.muted==="yes")return;let i=mt.currentTime,e=mt.createOscillator(),t=mt.createGain();e.frequency.setValueAtTime(135,i),e.frequency.exponentialRampToValueAtTime(39,i+.37),t.gain.setValueAtTime(.32,i),t.gain.exponentialRampToValueAtTime(1e-4,i+1.1),e.connect(t).connect(mt.destination),e.start(),e.stop(i+1.12)}function Yy(i,e){if(!mt||window.portalMuted||localStorage.muted==="yes")return;let t=mt.currentTime,n={p:164,n:247,b:330,q:440,r:65,k:110}[i];for(let s of[1,1.5,2]){let r=mt.createOscillator(),o=mt.createGain();r.type=i==="r"?"triangle":"sine",r.frequency.setValueAtTime(n*s*.45,t),r.frequency.exponentialRampToValueAtTime(n*s,t+e),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.055,t+e*.86),o.gain.exponentialRampToValueAtTime(1e-4,t+e+.16),r.connect(o).connect(mt.destination),r.start(),r.stop(t+e+.17)}}var Cn=i=>It.smoothstep(i,0,1),$y=matchMedia("(prefers-reduced-motion: reduce)"),vm=new Ps(.94,1,32);function Zy(){let i=[];function e(n,s,r,o,a){let l=Math.atan2(o-s,r-n),c=a*Math.sin(l),h=-a*Math.cos(l);i.push(n-c,0,s-h,n+c,0,s+h,r,0,o)}for(let n=0;n<9;n++){let s=n*2.4,r=0,o=0;for(let a=0;a<5;a++){let l=s+Math.sin(n*41+a*9)*.58,c=r+Math.cos(l)*.09,h=o+Math.sin(l)*.09;e(r,o,c,h,.024-a*.003),a===2&&e(r,o,r+.124*Math.cos(l+1),o+.124*Math.sin(l+1),.012),r=c,o=h}}let t=new bt;return t.setAttribute("position",new pt(i,3)),t}function Mm(i){let e=Zy(),t=new Fn(1),n=new gt;i.add(n);let s=new _t({transparent:!0,side:zt,blending:vn,depthWrite:!1}),r=Array.from({length:3},()=>new Qe(vm,s)),o=Array.from({length:24},()=>new Qe(t,s));n.add(...r,...o);function a(f,g,x,m,p){let b=f.t;n.visible="nkbq".includes(b)&&localStorage.effects!=="low"&&localStorage.quality!=="low",n.visible&&(s.color.set(Xi(f)),s.opacity=Math.min(1,p*4),r.forEach((y,_)=>{y.visible=b!=="n"&&b!=="q",y.rotation.set(Math.PI/2,0,m*6),b==="b"?(y.position.copy(f.position),y.position.y=.12+_*.41+.13*Math.sin(9*m+_),y.scale.setScalar(.36+.08*Math.sin(m*7+_))):(y.position.copy(f.position),y.position.y=.025,y.scale.setScalar(.32+_*.072))}),o.forEach((y,_)=>{let S=_*Math.PI/12+m*4;if(y.visible=!0,y.rotation.set(0,S,0),b==="q"){let T=m*9+Math.floor(_/8)*2.094-_%8*.13;y.position.copy(f.position).add(new D(Math.sin(T)*.48,.7+.3*Math.sin(T*2),Math.cos(T)*.48)),y.scale.setScalar(.066*(1-_%8/8))}else if(b==="n"){let T=Math.max(0,m-_*.011);y.position.lerpVectors(g,x,Cn(T)),y.position.y=.22+.96*Math.sin(T*Math.PI),y.scale.setScalar(.07*(1-_/24))}else y.position.copy(f.position).add(new D(Math.sin(S)*.41,b==="b"?(m*2+_/24)%1.25:.097,Math.cos(S)*.41)),y.scale.set(.023,b==="k"&&_%3===0?.15:.049,.023)}))}let l=Array.from({length:18},()=>{let f=new gt,g=(b,y)=>{let _=new Qe(b,new _t({side:zt,color:y,transparent:!0,depthWrite:!1}));return f.add(_),_},x=g(e,1183266),m=g(vm,16777215);m.rotation.x=-Math.PI/2;let p=Array.from({length:10},()=>g(t,16777215));return i.add(f),f.visible=!1,{group:f,ring:m,crack:x,bits:p}}),c=0;function h(f,g,x,m){let p=l[c++%l.length];p.start=x,p.type=f.t,p.group.visible=!0,p.group.position.copy(g),p.group.position.y=.029,p.group.rotation.y=c*2.4,p.crack.visible=f.t==="r",p.ring.material.color.set(Xi(f)),p.bits.forEach((b,y)=>b.material.color.set(f.t==="r"&&y%2?4537940:Xi(f)))}function d(f,g){for(let{group:x,ring:m,crack:p,bits:b,start:y,type:_}of l){if(!x.visible)continue;let S=_==="r",T="bq".includes(_),w=_==="k",A=(f-y)/1e3,M=A/(S?2.2:T?.87:.58);if(M>=1){x.visible=!1;continue}if(S&&!$y.matches&&localStorage.effects!=="low"&&localStorage.quality!=="low"&&A<.26){let v=(1-A/.26)*g.position.length()*.0075;g.position.x+=Math.sin(A*135)*v,g.position.y+=Math.cos(A*94)*v}p.material.opacity=1-Cn((M-.52)*2.09),p.scale.setScalar(.22+.89*Cn(A*9)),m.scale.setScalar(.08+(S?.72:w?.5:T?.35:.18)*Cn(A*2.7)),m.material.opacity=(S?.92:.67)*(1-Cn(A*2)),b.forEach((v,C)=>{let P=C*2.4,N=A*(.72+C*.091),F=T?N*.73:N*(S?1.7:w?.96:.67)-N*N*2.7;v.visible=F>0&&M<1,v.visible&&(v.position.set(Math.cos(P)*N*.62,F,Math.sin(P)*N*.62),v.rotation.set(N*9,P,N*4),v.scale.setScalar((S?.064:T?.029:.021)*(1-M)),v.scale.y*=T?2.8:1,v.material.opacity=1-M)})}}function u(f,g,x){let{a:m,from:p,to:b}=f,y=m.t,_=p.distanceTo(b),S=Math.min(1,Math.max(0,(g-f.start)/(f.duration||(0,ym.default)(y,_)))),T=y==="r",w=y==="n",A=y==="k",M=y==="b",v=y==="q",C=m.body.scale.y,P=Math.max(3,1+Math.ceil(_/(C*(T?.344:A?.32:.369)))),N=_/((P-1)*C),F=S*P,U=Math.min(Math.floor(F),P-1),O=F-U,W=U%2?-1:1,k=Math.sin(Math.PI*O),Y=k*k,j=Cn(Math.min(S,1-S)*P*1.8),le=j*(1-Y),Se=w||M||v,ge=w?4*Cn((S-.1)/.8)*(1-Cn((S-.1)/.8)):Math.sin(S*Math.PI),Ge=O+(Cn(O)-O)*(T?.77:.18),Ye=Se?Cn(S):U===0?.5*Ge**2/(P-1):U===P-1?1-.5*(1-Ge)**2/(P-1):(U+Ge-.5)/(P-1),ne=Math.atan2(b.x-p.x,b.z-p.z);f.heading===void 0&&(f.heading=m.rotation.y);let oe=ne-f.heading;m.rotation.y=f.heading+Math.atan2(Math.sin(oe),Math.cos(oe))*Cn(S*Math.max(6,P*1.5)),m.position.lerpVectors(p,b,Ye),m.base.visible=!1;let Ce=w?ge*.98:M?.205*ge:v?.13*ge:0,Ue=w?.082*(1-ge)*Cn(Math.min(S,1-S)*18):Se?0:j*(T?.028:.012)+le*(T?.056:.044),Pe=W*Y;m.body.position.set(-Pe*(Se?0:T?.052:.024)*C,Ce-Ue*C,0),m.body.rotation.set(0,0,0);let re=-W*Math.cos(O*Math.PI)*j,Ie=Se?(v?-.45:M?.29:.51)*ge:re*(A?.094:T?.128:.22),L=w?.46*ge:T?.084*j+.16*le:A?.021*j:M?-.092*ge:.121*j;m.spine.rotation.set(L,Ie,Se?-.093*ge:Pe*(T?.113:.058),"YXZ"),m.head.rotation.set(-L*.78,-Ie*.86,-m.spine.rotation.z*.52);for(let Z of m.sides){let Q=W===Z.s,se=Math.max(0,U-1),de=Math.min(P-1,U+1),ue=((Q?It.lerp(se,de,Cn(O)):U)-Ye*(P-1))*N,ve=Q?Y*(T?.136:A?.078:.112):0,tt=Q?.33*Math.sin(2*Math.PI*O)*k:0;Se&&(ue=ge*(w?Z.s*.163:-.079+.056*Z.s),ve=ge*(w?Z.s>0?.195:.105:M?.028:.048)),Gs(Z,ue,Ue,ve,Se?Z.s*.06*ge:Pe*.085,Se?ge*(w?.22:.38):tt)}ls(m,Se?ge*.75:re,le,Se?ge:Pe,w?ge:0);let te=Se?S<.09?0:S<.908?1:2:Math.floor(F+.045);if(te>0&&f.step!==te){f.step=te;let Z=te%2?1:-1,Q=Se?m.position.clone():p.clone().lerp(b,Math.min(1,te/(P-1)));Q.x+=Math.cos(ne)*Z*.105*C,Q.z-=Math.sin(ne)*Z*.105*C,h(m,Q,g,Z),$r(y)}if(a(m,p,b,S,ge),f.castle){let{rook:Z,start:Q,end:se}=f.castle;Z.position.lerpVectors(Q,se,Cn(S)),Z.position.y=.25*ge,S>.88&&!f.placed&&(h(Z,se,g),$r("r"),f.placed=!0)}return S>=1}return{tick:d,walk:u,stamp:h,hide(){n.visible=!1},reset(){n.visible=!1;for(let f of l)f.group.visible=!1}}}var sd=Ra(pa());var ga=document.querySelector("#fullscreen"),Yi=document.documentElement;if(!window.CROWN_PORTAL&&self===top&&["localhost","127.0.0.1","[::1]",""].includes(location.hostname)){ga.hidden=!1;let i=()=>document.fullscreenElement||document.webkitFullscreenElement||Yi.classList.contains("focus"),e=()=>{ga.ariaLabel=ga.title=i()?"Exit fullscreen":"Fullscreen",ga.textContent=i()?"\u2199":"\u26F6"};ga.onclick=async()=>{let t=Yi.requestFullscreen||Yi.webkitRequestFullscreen,n=document.exitFullscreen||document.webkitExitFullscreen;try{Yi.classList.contains("focus")?Yi.classList.remove("focus"):i()?await n.call(document):t?await t.call(Yi):Yi.classList.add("focus")}catch{Yi.classList.toggle("focus")}e()},document.addEventListener("fullscreenchange",e),document.addEventListener("webkitfullscreenchange",e),document.addEventListener("keydown",t=>{t.key==="Escape"&&(Yi.classList.remove("focus"),e())}),e()}function bm(i,e,t,n){let r=matchMedia("(orientation: landscape) and (max-height: 600px)"),o=new ia,a=new D,l=null,c,h,d=null,u=null;i.title="Scroll to zoom \xB7 Left drag to pan \xB7 Right drag to orbit";let f=document.createElement("button");f.id="orbitMode",e.closest("label").before(f),e.step="0.1";let g=!0,x=0,m=!1;function p(){let re=n();m=re!==null,x=re==="b"?180:0,f.hidden=!m,f.textContent=g?"Free orbit":x?"Black side":"White side",f.title=g?"Return to your side":"Unlock 360\xB0 rotation",f.setAttribute("aria-pressed",String(g));let Ie=m&&!g?50:180;e.min=x-Ie,e.max=x+Ie}f.onclick=()=>{g=!g,p(),g||(e.value=x,d=null,Ye(0,0))};let b=[];for(let re of[-1,1])for(let Ie of[-1,1])b.push(new D(re*4.32,0,Ie*4.32),new D(re*3.65,1.34,Ie*3.65));let y=new D,_,S=null,T=!1,w=new Map,A=!1,M=!1,v,C,P,N,F=1,U=0,O=0,W,k,Y,j=!1,le=document.createElement("div");le.className="zoom",le.innerHTML='<button title="Zoom out" aria-label="Zoom out">\u2212</button><output>100%</output><button title="Zoom in" aria-label="Zoom in">+</button>',e.closest("label").after(le);let[Se,ge]=le.querySelectorAll("button"),Ge=(re,Ie)=>Math.max(-Ie,Math.min(Ie,re));function Ye(re,Ie){let L=Math.max(.34,(F-1)*.5+.29);U=Ge(re,L),O=Ge(Ie,L)}function ne(re,Ie=0,L=0){let te=F;F=Math.max(.55,Math.min(5,re)),Ye(Ie+(U-Ie)*F/te,L+(O-L)*F/te),le.querySelector("output").textContent=Math.round(F*100)+"%",Se.disabled=F<=.55,ge.disabled=F>=5}let oe=!1,Ce=[{zoom:1,x:0,y:0},{zoom:1,x:0,y:0}];Se.onclick=()=>ne(F-.15),ge.onclick=()=>ne(F+.15),i.addEventListener("wheel",re=>{!t()||re.ctrlKey||(re.preventDefault(),ne(F*Math.exp(-Ge(re.deltaY*(re.deltaMode?16:1),160)*.00135),re.offsetX/i.clientWidth-.5,re.offsetY/i.clientHeight-.5))},{passive:!1}),i.oncontextmenu=re=>re.preventDefault();let Ue=()=>{let[re,Ie]=w.values();return[(re.clientX+Ie.clientX)/2,(re.clientY+Ie.clientY)/2]},Pe=()=>{let[re,Ie]=w.values();return Math.max(1,Math.hypot(re.clientX-Ie.clientX,re.clientY-Ie.clientY))};return i.onpointerdown=re=>{if(!(w.size>=2)&&(A=!1,!!t())){if(i.setPointerCapture(re.pointerId),w.set(re.pointerId,re),v=re,C=Number(e.value),c=o.phi,h=o.theta,W=U,k=O,w.size===1&&(M=!1,j=re.pointerType==="mouse"?re.button!==2:!1),S=null,!j&&m&&!u&&_&&F>1.05){let Ie=_.position,L=new D(0,0,.5).unproject(_).sub(Ie);if(L.y<-1e-4){let te=Ie.clone().addScaledVector(L,-Ie.y/L.y);Math.max(Math.abs(te.x),Math.abs(te.z))<4.5&&(S=te)}}w.size>=2&&(P=Pe(),N=F,Y=Ue(),A=M=!0)}},i.onpointermove=re=>{if(!w.has(re.pointerId))return;w.set(re.pointerId,re);let Ie=re.clientX-v.clientX,L=re.clientY-v.clientY;if(Math.hypot(Ie,L)>5&&(A=!0),!(!A||!t())){if(i.style.cursor="grabbing",w.size>=2){ne(N*Pe()/P);let[te,Z]=Ue();{let Q=i.getBoundingClientRect(),se=(Y[0]-Q.left)/Q.width-.5,de=(Y[1]-Q.top)/Q.height-.5;Ye(se+(W-se)*F/N+(te-Y[0])/Q.width,de+(k-de)*F/N+(Z-Y[1])/Q.height);return}Ye(W+(te-Y[0])/i.clientWidth,k+(Z-Y[1])/i.clientHeight)}else if(!M&&j)Ye(W+Ie/i.clientWidth,k+L/i.clientHeight);else if(!M){let te=m&&!g&&!u,Z=re.pointerType==="touch",Q=Ie*(te?1.85:Z?3.1:3.45)/i.clientWidth,se=Z?Math.sign(L)*Math.max(0,Math.abs(L)-8)/Math.max(360,i.clientHeight):L/i.clientHeight,de=Math.max(.09,Math.min(te?1.02:1.55,c-se*(Z?1:te?1.18:1.85)));if(u)l??=o.clone(),l.theta=h-Q,l.phi=de;else{T=!0,d=de;let ue=C-x-Q*180/Math.PI;e.value=x+(te?Ge(ue,50):(ue%360+540)%360-180)}}}},i.onpointerup=i.onpointercancel=i.onlostpointercapture=re=>{w.delete(re.pointerId)&&(i.style.cursor="",w.size===1&&(v=[...w.values()][0],C=Number(e.value),M=!1,j=!1,S=null,c=o.phi,h=o.theta))},i.addEventListener("click",re=>{A&&re.stopImmediatePropagation()},!0),{configure:p,get moving(){return w.size>0},switchDuel(re){if(re===oe)return;f.hidden=re||!m,Ce[Number(oe)]={zoom:F,x:U,y:O},oe=re;let Ie=Ce[Number(re)];ne(Ie.zoom),Ye(Ie.x,Ie.y),w.clear(),i.style.cursor=""},apply(re,Ie,L){if(u!==L&&(u=L,l=null),a.subVectors(re.position,Ie),o.setFromVector3(a),l&&L){let{a:te,d:Z}=L;Ie.copy(te.position),Z.visible&&Ie.lerp(Z.position,.5),Ie.y=Math.max(te.body.scale.y,Z.body.scale.y)*.5,l.radius=Math.max(l.radius,2.35*Math.max(te.body.scale.y,Z.body.scale.y),3.8/re.aspect),o.copy(l),re.up.set(0,1,0)}else!L&&d!==null&&(o.phi=d);if((l||!L&&d!==null)&&(re.position.copy(Ie).add(a.setFromSpherical(o)),re.position.y=Math.max(.12,re.position.y)),_=re,m&&!L){re.lookAt(Ie),re.updateMatrixWorld();let te=Math.tan(re.fov*Math.PI/360),Z=r.matches,Q=Z?-1/0:0;for(let se of b){y.copy(se).applyMatrix4(re.matrixWorldInverse);let de=Z?.94:i.clientHeight<475?.89:.84,ue=Z?.92:i.clientHeight<475?.755:.79,ve=Math.max(Math.abs(y.x)/(.962*re.aspect),Math.abs(y.y)/(y.y>0?de:ue))/te;Q=Math.max(Q,ve+y.z)}(Z||Q>0)&&re.position.addScaledVector(a.subVectors(re.position,Ie).normalize(),Q),T&&S&&(re.updateMatrixWorld(),y.copy(S).applyMatrix4(re.matrixWorldInverse),Ye(-y.x*F/(2*te*re.aspect*-y.z),y.y*F/(2*te*-y.z)))}T=!1,re.zoom=F,U||O?re.setViewOffset(i.clientWidth,i.clientHeight,-U*i.clientWidth,-O*i.clientHeight,i.clientWidth,i.clientHeight):re.view?.enabled&&re.clearViewOffset()},reset(re=!1){re&&(Ce[0]=Ce[1]={zoom:1,x:0,y:0},oe=!1),l=null,S=null,T=!1,(re||!u)&&(d=null,g=!0,p()),ne(1),Ye(0,0),w.clear(),i.style.cursor=""}}}var qu=document.querySelector("#music"),pn,Xu,Zr=0,$i=0,Ky=[[50,57,65,69],[46,53,62,65],[48,55,64,67],[45,52,61,64]];function Sm(){if(!(!pn||pn.state!=="running"||localStorage.music!=="on"||document.hidden))for($i<pn.currentTime&&($i=pn.currentTime+.04);$i<pn.currentTime+.35;){let e=function(t,n,s,r){let o=pn.createOscillator(),a=pn.createGain();o.type=r<.1?"triangle":"sine",o.frequency.value=440*2**((t-69)/12),a.gain.setValueAtTime(0,$i),a.gain.linearRampToValueAtTime(n,$i+r),a.gain.exponentialRampToValueAtTime(1e-4,$i+s),o.connect(a).connect(Xu),o.start($i),o.stop($i+s)},i=Ky[Math.floor(Zr/8)%4];Zr%8===0&&(e(i[0]-12,.12,5,.6),e(i[1],.055,4,.7)),e(i[[0,1,2,1,3,2,1,2][Zr%8]],.037,1.85,.025),Zr%4===2&&e(i[Zr%8===2?2:1]+12,.02,2.6,.22),$i+=.49,Zr++}}function wm(){qu.textContent=window.AudioContext?"\u266B Music "+(localStorage.music==="on"?"on":"off"):"Music unavailable",qu.disabled=!window.AudioContext}function Yu(){let i=localStorage.music==="on"&&!document.hidden&&!window.portalMuted;i&&!pn&&window.AudioContext&&(pn=new AudioContext,Xu=pn.createGain(),Xu.connect(pn.destination),setInterval(Sm,140)),pn&&(i?pn.resume().then(Sm):pn.suspend())}wm();qu.onclick=()=>{localStorage.music=localStorage.music==="on"?"off":"on",wm()};document.addEventListener("click",Yu);window.addEventListener("portalvolume",()=>{pn&&Yu()});document.addEventListener("visibilitychange",()=>{pn&&Yu()});function Tm(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new bt,n=Array.from({length:280},()=>[Math.random()*Math.PI*2,4.9+Math.random()*4,Math.random()*6]),s=new Rt(new Float32Array(n.length*3),3);t.setAttribute("position",s);let r=new Rs(t,new rs({color:16759400,size:.042,transparent:!0,opacity:.8,blending:vn}));r.frustumCulled=!1,i.add(r);let o=new Qe(new Ko(1.32,40,24),new _t({color:16772560,fog:!1}));o.position.set(9,5.6,-24),i.add(o);let a=new Bi(10473471,2.5,6);return a.position.set(-1,2.6,1.7),i.add(a),function(l,c,h,d,u,f){let g=e.matches?0:l*.001;a.visible=h,n.forEach(([p,b,y],_)=>{let S=p+.06*g;s.setXYZ(_,Math.sin(S)*b,(y+g*.29)%6-1.4,Math.cos(S)*b)}),s.needsUpdate=!0;let x=0;for(let p of Object.values(c)){if(p===f?.a||p===f?.d)continue;let b=g*1.85+x++*2.39;p.body.rotation.x=.014*Math.sin(b),p.spine.rotation.x=.016*Math.sin(b*.79),p.shield.rotation.z=.045*Math.cos(b)}if(!h)return;let m=Math.max(6.25,6.6/d.aspect);d.position.set(.44*Math.sin(g*.18),1.28+.08*Math.cos(g*.32),m),u.set(0,1.23,0)}}var Em=Ra(pa()),_a=D,xi=It.smoothstep;function Am(i,e,t,n=localStorage){let s=Object.values(i).filter(l=>l.t==="k"),r=s.find(l=>l.key[0]!==e),o=s.find(l=>l.key[0]===e),a=["2100","3200"].includes(n.speed);return{a:r,d:o,from:r.position.clone(),to:o.position.clone(),mate:!0,start:t,duration:Em.default.battle("mate",a,Number(n.playback)||1),plan:{title:"Checkmate",reduced:n.effects==="low"||n.quality==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches}}}function Cm(i){let e=new gt,t=new Bi(16777215,0,5),n=new _t({transparent:!0,depthWrite:!1,blending:vn}),s=new Qe(new oi(1,.014,6,64),n);s.rotation.x=Math.PI/2;let r=new Un(new Fn(1),n,44),o=new At;return r.frustumCulled=!1,e.add(t,s,r),i.add(e),(a,l,c,h,d)=>{if(e.visible=!!a?.mate,!e.visible)return;let{a:u,d:f,from:g,to:x,plan:m}=a,p=x.clone().sub(g).normalize(),b=p.clone().cross(new _a(0,1,0)),y=Math.atan2(p.x,p.z),_=xi(l,0,.14)*(1-xi(l,.866,1)),S=xi(l,.23,.51)*_,T=xi(l,.46,.73)*_,w=xi(l,.43,.69),A=x.clone().lerp(g,.5),M=(U,O,W)=>{U.position.lerpVectors(O,A.clone().addScaledVector(p,W*.96),_);let k=U.key[0]==="w"?Math.PI:0,Y=y+(W>0?Math.PI:0)-k;U.rotation.y=k+Math.atan2(Math.sin(Y),Math.cos(Y))*_,U.base.visible=_<.33,U.body.rotation.set(0,0,0),U.spine.rotation.set(0,0,0),U.head.rotation.set(0,0,0),ls(U)};M(u,g,-1),M(f,x,1);let v=xi(l,.08,.2)*(1-xi(l,.29,.43));f.head.rotation.set(.24*v+.31*S,-.5*v,0),f.power(1-xi(l,.16,.42)*_),qs(f,"kneel",xi(l,.2,.52),_),f.body.position.y=-.199*f.body.scale.y*S;for(let U of f.sides){let O=U.s===-1;Gs(U,(O?-.186:.156)*S,.199*S,0,.058*U.s*S,O?.95*S:0)}vt(f,f.sides[0],new _a(-.16,.476,.19),S),vt(f,f.sides[1],new _a(.19,.561,.216),S),qs(u,"raise",xi(l,.47,.73),T),vt(u,u.sides[1],new _a(.199,.899,.119),T),vt(u,u.sides[0],new _a(-.222,.6,.07),T),u.head.rotation.x=-.135*T;for(let U of[u,f])for(let O of U.sides)Wr(U,O);l>.44&&!a.knelt&&(a.knelt=!0,$r("k")),l>.67&&!a.raised&&(a.raised=!0,$r("q"));let C=Xi(u);if(n.color.set(C),t.color.set(C),n.opacity=.82*T,t.position.copy(u.position).addScaledVector(b,-.61).y=1.56,t.intensity=T*(m.reduced?.83:2.5),s.position.copy(u.position).y=.026,s.scale.setScalar(.33+.66*T),r.visible=T>0&&!m.reduced,r.visible){for(let U=0;U<r.count;U++){let O=U*2.4+l*3,W=(U*.397+l*2.9)%1;o.position.set(.78*Math.cos(O),W*2.35,.78*Math.sin(O)).add(u.position),o.scale.set(.016,.083,.016).multiplyScalar(Math.sin(Math.PI*W)),o.updateMatrix(),r.setMatrixAt(U,o.matrix)}r.instanceMatrix.needsUpdate=!0}for(let U of Object.values(d))U!==u&&U!==f&&(U.visible=_<.35);let P=f.position.clone().lerp(u.position,.21+.58*w);P.y=.82-.19*S+.53*w;let N=Math.max(4.22,4.72/c.aspect)+(m.reduced?0:1.97*Math.sin(w*Math.PI)),F=P.clone().addScaledVector(b,-N).addScaledVector(p,1.16*(2*w-1));return F.y+=.34-.58*w,c.position.lerp(F,_),h.lerp(P,_),A}}function Jy(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function Qy(i,e,t,n,s){let r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function jy(...i){let[e,...t]=i,n=e;for(let s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function eM(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function tM(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Jr(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Jr.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}tM(Jr,Error);function $u(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Jr.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=$u("",r.line.toString().length," "),c=t[s.line-1],h=s.line===a.line?a.column:c.length+1,d=h-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+$u("",s.column-1," ")+$u("",d,"^")}else e+=`
 at `+o}return e};Jr.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function o(c){return t[c.type](c)}function a(c){var h=c.map(o),d,u;if(h.sort(),h.length>0){for(d=1,u=1;d<h.length;d++)h[d-1]!==h[d]&&(h[u]=h[d],u++);h.length=u}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function nM(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:Aa},r=Aa,o="[",a='"',l="]",c=".",h="O-O-O",d="O-O",u="0-0-0",f="0-0",g="$",x="{",m="}",p=";",b="(",y=")",_="1-0",S="0-1",T="1/2-1/2",w="*",A=/^[a-zA-Z]/,M=/^[^"]/,v=/^[0-9]/,C=/^[.]/,P=/^[a-zA-Z1-8\-=]/,N=/^[+#]/,F=/^[!?]/,U=/^[^}]/,O=/^[^\r\n]/,W=/^[ \t\r\n]/,k=jt("tag pair"),Y=Bt("[",!1),j=Bt('"',!1),le=Bt("]",!1),Se=jt("tag name"),ge=gn([["a","z"],["A","Z"]],!1,!1),Ge=jt("tag value"),Ye=gn(['"'],!0,!1),ne=jt("move number"),oe=gn([["0","9"]],!1,!1),Ce=Bt(".",!1),Ue=gn(["."],!1,!1),Pe=jt("standard algebraic notation"),re=Bt("O-O-O",!1),Ie=Bt("O-O",!1),L=Bt("0-0-0",!1),te=Bt("0-0",!1),Z=gn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Q=gn(["+","#"],!1,!1),se=jt("suffix annotation"),de=gn(["!","?"],!1,!1),ue=jt("NAG"),ve=Bt("$",!1),tt=jt("brace comment"),nt=Bt("{",!1),I=gn(["}"],!0,!1),E=Bt("}",!1),G=jt("rest of line comment"),ee=Bt(";",!1),he=gn(["\r",`
`],!0,!1),ie=jt("variation"),He=Bt("(",!1),ye=Bt(")",!1),Oe=jt("game termination marker"),Be=Bt("1-0",!1),fe=Bt("0-1",!1),Re=Bt("1/2-1/2",!1),Ke=Bt("*",!1),We=jt("whitespace"),we=gn([" ","	","\r",`
`],!1,!1),at=function(z,X){return eM(z,X)},B=function(z){return Object.fromEntries(z)},_e=function(z,X){return[z,X]},Me=function(z,X){return{root:z,marker:X}},De=function(z,X){return jy(Jy(z),...X.flat())},pe=function(z,X,q,ce,Te){return Qy(z,X,q,ce,Te)},ae=function(z){return z},ke=function(z){return z.replace(/[\r\n]+/g," ")},rt=function(z){return z.trim()},Et=function(z){return z},yt=function(z,X){return{result:z,comment:X}},$=e.peg$currPos|0,Qt=[{line:1,column:1}],bn=$,Hn=e.peg$maxFailExpected||[],be=e.peg$silentFails|0,Ki;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function Bt(z,X){return{type:"literal",text:z,ignoreCase:X}}function gn(z,X,q){return{type:"class",parts:z,inverted:X,ignoreCase:q}}function Ea(){return{type:"end"}}function jt(z){return{type:"other",description:z}}function so(z){var X=Qt[z],q;if(X)return X;if(z>=Qt.length)q=Qt.length-1;else for(q=z;!Qt[--q];);for(X=Qt[q],X={line:X.line,column:X.column};q<z;)i.charCodeAt(q)===10?(X.line++,X.column=1):X.column++,q++;return Qt[z]=X,X}function ro(z,X,q){var ce=so(z),Te=so(X),ze={source:n,start:{offset:z,line:ce.line,column:ce.column},end:{offset:X,line:Te.line,column:Te.column}};return ze}function qe(z){$<bn||($>bn&&(bn=$,Hn=[]),Hn.push(z))}function $c(z,X,q){return new Jr(Jr.buildMessage(z,X),z,X,q)}function Aa(){var z,X,q;return z=$,X=Zc(),q=V(),z=at(X,q),z}function Zc(){var z,X,q;for(z=$,X=[],q=Ca();q!==t;)X.push(q),q=Ca();return q=ot(),z=B(X),z}function Ca(){var z,X,q,ce,Te,ze,kt;return be++,z=$,ot(),i.charCodeAt($)===91?(X=o,$++):(X=t,be===0&&qe(Y)),X!==t?(ot(),q=Kc(),q!==t?(ot(),i.charCodeAt($)===34?(ce=a,$++):(ce=t,be===0&&qe(j)),ce!==t?(Te=R(),i.charCodeAt($)===34?(ze=a,$++):(ze=t,be===0&&qe(j)),ze!==t?(ot(),i.charCodeAt($)===93?(kt=l,$++):(kt=t,be===0&&qe(le)),kt!==t?z=_e(q,Te):($=z,z=t)):($=z,z=t)):($=z,z=t)):($=z,z=t)):($=z,z=t),be--,z===t&&be===0&&qe(k),z}function Kc(){var z,X,q;if(be++,z=$,X=[],q=i.charAt($),A.test(q)?$++:(q=t,be===0&&qe(ge)),q!==t)for(;q!==t;)X.push(q),q=i.charAt($),A.test(q)?$++:(q=t,be===0&&qe(ge));else X=t;return X!==t?z=i.substring(z,$):z=X,be--,z===t&&(X=t,be===0&&qe(Se)),z}function R(){var z,X,q;for(be++,z=$,X=[],q=i.charAt($),M.test(q)?$++:(q=t,be===0&&qe(Ye));q!==t;)X.push(q),q=i.charAt($),M.test(q)?$++:(q=t,be===0&&qe(Ye));return z=i.substring(z,$),be--,X=t,be===0&&qe(Ge),z}function V(){var z,X,q;return z=$,X=K(),ot(),q=ft(),q===t&&(q=null),ot(),z=Me(X,q),z}function K(){var z,X,q,ce;for(z=$,X=Le(),X===t&&(X=null),q=[],ce=J();ce!==t;)q.push(ce),ce=J();return z=De(X,q),z}function J(){var z,X,q,ce,Te,ze,kt,Zn;if(z=$,ot(),H(),ot(),X=me(),X!==t){for(q=Ae(),q===t&&(q=null),ce=[],Te=Ne();Te!==t;)ce.push(Te),Te=Ne();for(Te=ot(),ze=Le(),ze===t&&(ze=null),kt=[],Zn=Xe();Zn!==t;)kt.push(Zn),Zn=Xe();z=pe(X,q,ce,ze,kt)}else $=z,z=t;return z}function H(){var z,X,q,ce,Te,ze;for(be++,z=$,X=[],q=i.charAt($),v.test(q)?$++:(q=t,be===0&&qe(oe));q!==t;)X.push(q),q=i.charAt($),v.test(q)?$++:(q=t,be===0&&qe(oe));if(i.charCodeAt($)===46?(q=c,$++):(q=t,be===0&&qe(Ce)),q!==t){for(ce=ot(),Te=[],ze=i.charAt($),C.test(ze)?$++:(ze=t,be===0&&qe(Ue));ze!==t;)Te.push(ze),ze=i.charAt($),C.test(ze)?$++:(ze=t,be===0&&qe(Ue));X=[X,q,ce,Te],z=X}else $=z,z=t;return be--,z===t&&(X=t,be===0&&qe(ne)),z}function me(){var z,X,q,ce,Te,ze;if(be++,z=$,X=$,i.substr($,5)===h?(q=h,$+=5):(q=t,be===0&&qe(re)),q===t&&(i.substr($,3)===d?(q=d,$+=3):(q=t,be===0&&qe(Ie)),q===t&&(i.substr($,5)===u?(q=u,$+=5):(q=t,be===0&&qe(L)),q===t&&(i.substr($,3)===f?(q=f,$+=3):(q=t,be===0&&qe(te)),q===t))))if(q=$,ce=i.charAt($),A.test(ce)?$++:(ce=t,be===0&&qe(ge)),ce!==t){if(Te=[],ze=i.charAt($),P.test(ze)?$++:(ze=t,be===0&&qe(Z)),ze!==t)for(;ze!==t;)Te.push(ze),ze=i.charAt($),P.test(ze)?$++:(ze=t,be===0&&qe(Z));else Te=t;Te!==t?(ce=[ce,Te],q=ce):($=q,q=t)}else $=q,q=t;return q!==t?(ce=i.charAt($),N.test(ce)?$++:(ce=t,be===0&&qe(Q)),ce===t&&(ce=null),q=[q,ce],X=q):($=X,X=t),X!==t?z=i.substring(z,$):z=X,be--,z===t&&(X=t,be===0&&qe(Pe)),z}function Ae(){var z,X,q;for(be++,z=$,X=[],q=i.charAt($),F.test(q)?$++:(q=t,be===0&&qe(de));q!==t;)X.push(q),X.length>=2?q=t:(q=i.charAt($),F.test(q)?$++:(q=t,be===0&&qe(de)));return X.length<1?($=z,z=t):z=X,be--,z===t&&(X=t,be===0&&qe(se)),z}function Ne(){var z,X,q,ce,Te;if(be++,z=$,ot(),i.charCodeAt($)===36?(X=g,$++):(X=t,be===0&&qe(ve)),X!==t){if(q=$,ce=[],Te=i.charAt($),v.test(Te)?$++:(Te=t,be===0&&qe(oe)),Te!==t)for(;Te!==t;)ce.push(Te),Te=i.charAt($),v.test(Te)?$++:(Te=t,be===0&&qe(oe));else ce=t;ce!==t?q=i.substring(q,$):q=ce,q!==t?z=ae(q):($=z,z=t)}else $=z,z=t;return be--,z===t&&be===0&&qe(ue),z}function Le(){var z;return z=Ze(),z===t&&(z=Je()),z}function Ze(){var z,X,q,ce,Te;if(be++,z=$,i.charCodeAt($)===123?(X=x,$++):(X=t,be===0&&qe(nt)),X!==t){for(q=$,ce=[],Te=i.charAt($),U.test(Te)?$++:(Te=t,be===0&&qe(I));Te!==t;)ce.push(Te),Te=i.charAt($),U.test(Te)?$++:(Te=t,be===0&&qe(I));q=i.substring(q,$),i.charCodeAt($)===125?(ce=m,$++):(ce=t,be===0&&qe(E)),ce!==t?z=ke(q):($=z,z=t)}else $=z,z=t;return be--,z===t&&(X=t,be===0&&qe(tt)),z}function Je(){var z,X,q,ce,Te;if(be++,z=$,i.charCodeAt($)===59?(X=p,$++):(X=t,be===0&&qe(ee)),X!==t){for(q=$,ce=[],Te=i.charAt($),O.test(Te)?$++:(Te=t,be===0&&qe(he));Te!==t;)ce.push(Te),Te=i.charAt($),O.test(Te)?$++:(Te=t,be===0&&qe(he));q=i.substring(q,$),z=rt(q)}else $=z,z=t;return be--,z===t&&(X=t,be===0&&qe(G)),z}function Xe(){var z,X,q,ce;return be++,z=$,ot(),i.charCodeAt($)===40?(X=b,$++):(X=t,be===0&&qe(He)),X!==t?(q=K(),q!==t?(ot(),i.charCodeAt($)===41?(ce=y,$++):(ce=t,be===0&&qe(ye)),ce!==t?z=Et(q):($=z,z=t)):($=z,z=t)):($=z,z=t),be--,z===t&&be===0&&qe(ie),z}function ft(){var z,X,q;return be++,z=$,i.substr($,3)===_?(X=_,$+=3):(X=t,be===0&&qe(Be)),X===t&&(i.substr($,3)===S?(X=S,$+=3):(X=t,be===0&&qe(fe)),X===t&&(i.substr($,7)===T?(X=T,$+=7):(X=t,be===0&&qe(Re)),X===t&&(i.charCodeAt($)===42?(X=w,$++):(X=t,be===0&&qe(Ke))))),X!==t?(ot(),q=Le(),q===t&&(q=null),z=yt(X,q)):($=z,z=t),be--,z===t&&(X=t,be===0&&qe(Oe)),z}function ot(){var z,X;for(be++,z=[],X=i.charAt($),W.test(X)?$++:(X=t,be===0&&qe(we));X!==t;)z.push(X),X=i.charAt($),W.test(X)?$++:(X=t,be===0&&qe(we));return be--,X=t,be===0&&qe(We),z}if(Ki=r(),e.peg$library)return{peg$result:Ki,peg$currPos:$,peg$FAILED:t,peg$maxFailExpected:Hn,peg$maxFailPos:bn};if(Ki!==t&&$===i.length)return Ki;throw Ki!==t&&$<i.length&&qe(Ea()),$c(Hn,bn<i.length?i.charAt(bn):null,bn<i.length?ro(bn,bn+1):ro(bn,bn))}var kc=0xffffffffffffffffn;function Zu(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Rm(i,e){return i*e&kc}function iM(i){return function(){let e=BigInt(i&kc),t=BigInt(i>>64n&kc),n=Rm(Zu(Rm(e,5n),7n),9n);return t^=e,e=(Zu(e,24n)^t^t<<16n)&kc,t=Zu(t,37n),i=t<<64n|e,n}}var Vc=iM(0xa187eb39cdcaed8f31c4b365b102e01en),sM=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Vc()))),rM=Array.from({length:8},()=>Vc()),oM=Array.from({length:16},()=>Vc()),Ku=Vc(),mn="w",Vn="b",Ht="p",td="n",zc="b",va="r",ps="q",Yt="k",Ju="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Kr=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,h=Jt(r),d=Jt(o);this.color=n,this.piece=s,this.from=h,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let u in st)st[u]&a&&(this.flags+=$s[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf($s.CAPTURE)>-1}isPromotion(){return this.flags.indexOf($s.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf($s.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf($s.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf($s.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf($s.BIG_PAWN)>-1}},rn=-1,$s={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var st={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},nd={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},aM={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},lM={...nd,...aM},je={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Qu={b:[16,32,17,15],w:[-16,-32,-17,-15]},Im={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},cM=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],hM=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],uM={p:1,n:2,b:4,r:8,q:16,k:32},dM="pnbrqkPNBRQK",Pm=[td,zc,va,ps],fM=7,pM=6,mM=1,gM=0,Bc={[Yt]:st.KSIDE_CASTLE,[ps]:st.QSIDE_CASTLE},ds={w:[{square:je.a1,flag:st.QSIDE_CASTLE},{square:je.h1,flag:st.KSIDE_CASTLE}],b:[{square:je.a8,flag:st.QSIDE_CASTLE},{square:je.h8,flag:st.KSIDE_CASTLE}]},_M={b:mM,w:pM},ju="--";function Zs(i){return i>>4}function ya(i){return i&15}function Dm(i){return"0123456789".indexOf(i)!==-1}function Jt(i){let e=ya(i),t=Zs(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function xa(i){return i===mn?Vn:mn}function xM(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(Dm(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function vM(i,e){let t=i.from,n=i.to,s=i.piece,r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let h=e[l].from,d=e[l].to,u=e[l].piece;s===u&&t!==h&&n===d&&(r++,Zs(t)===Zs(h)&&o++,ya(t)===ya(h)&&a++)}return r>0?o>0&&a>0?Jt(t):a>0?Jt(t).charAt(1):Jt(t).charAt(0):""}function fs(i,e,t,n,s,r=void 0,o=st.NORMAL){let a=Zs(n);if(s===Ht&&(a===fM||a===gM))for(let l=0;l<Pm.length;l++){let c=Pm[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|st.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function Lm(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Ht:(e=e.toLowerCase(),e==="o"?Yt:e)}function ed(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Ma=class{_board=new Array(128);_turn=mn;_header={};_kings={w:rn,b:rn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Ju,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:rn,b:rn},this._turn=mn,this._castling={w:0,b:0},this._epSquare=rn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...lM},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:a,error:l}=xM(e);if(!a)throw new Error(l)}let r=s[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(Dm(l))o+=parseInt(l,10);else{let c=l<"a"?mn:Vn;this._put({type:l.toLowerCase(),color:c},Jt(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=st.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=st.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=st.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=st.QSIDE_CASTLE),this._epSquare=s[3]==="-"?rn:je[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=je.a8;o<=je.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===mn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==je.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[mn]&st.KSIDE_CASTLE&&(s+="K"),this._castling[mn]&st.QSIDE_CASTLE&&(s+="Q"),this._castling[Vn]&st.KSIDE_CASTLE&&(s+="k"),this._castling[Vn]&st.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==rn)if(e)r=Jt(this._epSquare);else{let o=this._epSquare+(this._turn===mn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Ht){this._makeMove({color:c,from:l,to:this._epSquare,piece:Ht,captured:Ht,flags:st.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=Jt(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return sM[s][r][e]}_epKey(){return this._epSquare===rn?0n:rM[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return oM[e]}_computeHash(){let e=0n;for(let t=je.a8;t<=je.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Ku),e}_updateSetup(e){this._history.length>0||(e!==Ju?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Ju)}get(e){return this._board[je[e]]}findPiece(e){let t=[];for(let n=je.a8;n<=je.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(Jt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(dM.indexOf(e.toLowerCase())===-1||!(n in je))return!1;let s=je[n];if(e==Yt&&!(this._kings[t]==rn||this._kings[t]==s))return!1;let r=this._board[s];return r&&r.type===Yt&&(this._kings[r.color]=rn),this._set(s,{type:e,color:t}),e===Yt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(je[e]),t&&t.type===Yt&&(this._kings[t.color]=rn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[je.e1]?.type===Yt&&this._board[je.e1]?.color===mn,t=this._board[je.e8]?.type===Yt&&this._board[je.e8]?.color===Vn;(!e||this._board[je.a1]?.type!==va||this._board[je.a1]?.color!==mn)&&(this._castling.w&=-65),(!e||this._board[je.h1]?.type!==va||this._board[je.h1]?.color!==mn)&&(this._castling.w&=-33),(!t||this._board[je.a8]?.type!==va||this._board[je.a8]?.color!==Vn)&&(this._castling.b&=-65),(!t||this._board[je.h8]?.type!==va||this._board[je.h8]?.color!==Vn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===rn)return;let e=this._epSquare+(this._turn===mn?-16:16),t=this._epSquare+(this._turn===mn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==xa(this._turn)||this._board[t]?.type!==Ht){this._hash^=this._epKey(),this._epSquare=rn;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Ht;n.some(s)||(this._hash^=this._epKey(),this._epSquare=rn)}_attacked(e,t,n){let s=[];for(let r=je.a8;r<=je.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],a=r-t;if(a===0)continue;let l=a+119;if(cM[l]&uM[o.type]){if(o.type===Ht){if(a>0&&o.color===mn||a<=0&&o.color===Vn)if(n)s.push(Jt(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(Jt(r));continue}else return!0;let c=hM[l],h=r+c,d=!1;for(;h!==t;){if(this._board[h]!=null){d=!0;break}h+=c}if(!d)if(n){s.push(Jt(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,je[e],!0):this._attacked(this._turn,je[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(xa(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,je[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,s=0;for(let r=je.a8;r<=je.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===zc&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[zc]===1||e[td]===1))return!0;if(n===e[zc]+2){let r=0,o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let s=this._moves({square:t,piece:n});return e?s.map(r=>new Kr(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=xa(a),c=je.a8,h=je.h1,d=!1;if(s)if(s in je)c=h=je[s],d=!0;else return[];for(let f=c;f<=h;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:g}=this._board[f],x;if(g===Ht){if(r&&r!==g)continue;x=f+Qu[a][0],this._board[x]||(fs(o,a,f,x,Ht),x=f+Qu[a][1],_M[a]===Zs(f)&&!this._board[x]&&fs(o,a,f,x,Ht,void 0,st.BIG_PAWN));for(let m=2;m<4;m++)x=f+Qu[a][m],!(x&136)&&(this._board[x]?.color===l?fs(o,a,f,x,Ht,this._board[x].type,st.CAPTURE):x===this._epSquare&&fs(o,a,f,x,Ht,Ht,st.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,p=Im[g].length;m<p;m++){let b=Im[g][m];for(x=f;x+=b,!(x&136);){if(!this._board[x])fs(o,a,f,x,g);else{if(this._board[x].color===a)break;fs(o,a,f,x,g,this._board[x].type,st.CAPTURE);break}if(g===td||g===Yt)break}}}}if((r===void 0||r===Yt)&&(!d||h===this._kings[a])){if(this._castling[a]&st.KSIDE_CASTLE){let f=this._kings[a],g=f+2;!this._board[f+1]&&!this._board[g]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,g)&&fs(o,a,this._kings[a],g,Yt,void 0,st.KSIDE_CASTLE)}if(this._castling[a]&st.QSIDE_CASTLE){let f=this._kings[a],g=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,g)&&fs(o,a,this._kings[a],g,Yt,void 0,st.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let u=[];for(let f=0,g=o.length;f<g;f++)this._makeMove(o[f]),this._isKingAttacked(a)||u.push(o[f]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(ju,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===Jt(r[o].from)&&e.to===Jt(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&st.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new Kr(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=xa(t);if(this._push(e),e.flags&st.NULL_MOVE){t===Vn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=rn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&st.EP_CAPTURE&&(this._turn===Vn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Yt){if(this._kings[t]=e.to,e.flags&st.KSIDE_CASTLE){let s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&st.QSIDE_CASTLE){let s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=ds[t].length;s<r;s++)if(e.from===ds[t][s].square&&this._castling[t]&ds[t][s].flag){this._castling[t]^=ds[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=ds[n].length;s<r;s++)if(e.to===ds[n][s].square&&this._castling[n]&ds[n][s].flag){this._castling[n]^=ds[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&st.BIG_PAWN){let s;t===Vn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Ht&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Ht&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=rn}else this._epSquare=rn;e.piece===Ht?this._halfMoves=0:e.flags&(st.CAPTURE|st.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Vn&&this._moveNumber++,this._turn=n,this._hash^=Ku}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new Kr(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Ku;let n=this._turn,s=xa(n);if(t.flags&st.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&st.EP_CAPTURE){let r;n===Vn?r=t.to-16:r=t.to+16,this._set(r,{type:Ht,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(st.KSIDE_CASTLE|st.QSIDE_CASTLE)){let r,o;t.flags&st.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],s=!1;for(let u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),s=!0;s&&this._history.length&&n.push(e);let r=u=>{let f=this._comments[this.fen()];if(typeof f<"u"){let g=u.length>0?" ":"";u=`${u}${g}{${f}}`}return u},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let u=o.pop();if(!u)break;if(!this._history.length&&u.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else u.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(u,f){for(let g of f.split(" "))if(g){if(u+g.length>t){for(;c();)u--;n.push(e),u=0}n.push(g),u+=g.length,n.push(" "),u++}return c()&&u--,u},d=0;for(let u=0;u<a.length;u++){if(d+a[u].length>t&&a[u].includes("{")){d=h(d,a[u]);continue}d+a[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):u!==0&&(n.push(" "),d++),n.push(a[u]),d+=a[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??nd[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=nd[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let s=nM(e);this.reset();let r=s.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&st.KSIDE_CASTLE)n="O-O";else if(e.flags&st.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&st.NULL_MOVE)return ju;if(e.piece!==Ht){let s=vM(e,t);n+=e.piece.toUpperCase()+s}e.flags&(st.CAPTURE|st.EP_CAPTURE)&&(e.piece===Ht&&(n+=Jt(e.from)[0]),n+="x"),n+=Jt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=ed(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==ju)return{color:this._turn,from:0,to:0,piece:"k",flags:st.NULL_MOVE};let s=Lm(n),r=this._moves({legal:!0,piece:s});for(let u=0,f=r.length;u<f;u++)if(n===ed(this._moveToSan(r[u],r)))return r[u];if(t)return null;let o,a,l,c,h,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(d=!0))),s=Lm(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let u=0,f=r.length;u<f;u++)if(l){if((!o||o.toLowerCase()==r[u].piece)&&je[l]==r[u].from&&je[c]==r[u].to&&(!h||h.toLowerCase()==r[u].promotion))return r[u];if(d){let g=Jt(r[u].from);if((!o||o.toLowerCase()==r[u].piece)&&je[c]==r[u].to&&(l==g[0]||l==g[1])&&(!h||h.toLowerCase()==r[u].promotion))return r[u]}}else if(n===ed(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=je.a8;t<=je.h1;t++){if(ya(t)===0&&(e+=" "+"87654321"[Zs(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===mn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=je.a8;n<=je.h1;n++)this._board[n]==null?t.push(null):t.push({square:Jt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in je){let t=je[e];return(Zs(t)+ya(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?n.push(new Kr(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[Yt,ps])t[s]!==void 0&&(t[s]?this._castling[e]|=Bc[s]:this._castling[e]&=~Bc[s]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[Yt]===void 0||t[Yt]===n[Yt])&&(t[ps]===void 0||t[ps]===n[ps])}getCastlingRights(e){return{[Yt]:(this._castling[e]&Bc[Yt])!==0,[ps]:(this._castling[e]&Bc[ps])!==0}}moveNumber(){return this._moveNumber}};var Hc="",ba="",Ut=i=>document.querySelector(i),Si=Ut("canvas"),ms=Ut("aside"),ui=Ut("dialog"),Ta=Ut("#angle"),Zi=Ut("#skip"),Gc=new Rc({canvas:Si,alpha:!0,antialias:!0}),Ot=new Po,Gt=new en(36,1,.1,100),Um=xm(Ot),Nm=Cm(Ot),Ks=document.createElement("div");Ks.id="cinema";Ut("section").append(Ks);var rd;function Xc(i){if(rd!==i&&(rd=i,document.body.classList.toggle("cinematic",!!i),i)){let e=t=>t.key[0]==="w"?"Frost":"Eclipse";Ks.textContent=e(i.a)+" "+eo[i.a.t]+"   \u2694   "+e(i.d)+" "+eo[i.d.t],i.mate&&(Ks.textContent=e(i.a)+" wins"),Ks.dataset.title=i.plan.title,Ks.dataset.sequence=i.plan.id||"mate",Ks.dataset.duration=i.duration,Zi.textContent=i.mate?"Skip ending":"Skip duel"}}var Fm=matchMedia("(pointer: coarse)"),Qs=bm(Si,Ta,()=>!!Fe,()=>["pc","local","net"].includes(Fe)?on||"w":null);Ot.add(new ea(16774108,9015756,1.7));for(let[i,e,t]of[[-5,4,16769455],[4,-6,10538751]]){let n=new ki(t,2.4);n.position.set(i,6,e),Ot.add(n)}var yM=new Tn,MM={},bM={};function no(i,e,t,n,s,r,o,a,l){let c=l===void 0?yM:bM[l]??=new un(l*.5,.5,1,10),h=new Qe(c,MM[e]??=new On({fog:!1,color:e,metalness:.32,roughness:.46,flatShading:!0}));return h.position.set(t,n,s),h.scale.set(r,o,a),i.add(h),h}var qm=15185500,Xm=1383469,gs={},Js=i=>new D(i.charCodeAt(0)-100.5,0,4.5-Number(i[1])),SM=Ot.children.length;no(Ot,Xm,0,-.31,0,8.55,.5,8.55);for(let i of[-.12,-.49])no(Ot,qm,0,i,0,8.6,.045,8.6);for(let i=0;i<8;i++)for(let e=1;e<=8;e++){let t="abcdefgh"[i]+e;gs[t]=no(Ot,(i+e)%2?3294049:10663372,i-3.5,-.056,4.5-e,.992,.11,.992),gs[t].name=t,gs[t].base=gs[t].material}for(let i of[-4.16,4.16])for(let e of[-4.16,4.16])no(Ot,qm,i,-.14,e,.36,.68,.36,1),no(Ot,Xm,i,.23,e,.32,.28,.32,0);Dp(gs);Lp(Ot,no);var wM=Tm(Ot),ww=new _t({color:593700,transparent:!0,opacity:.36,depthWrite:!1}),Tw=new ri(1,20),TM=new bt().setFromPoints(Array.from({length:2500},()=>new D().randomDirection().multiplyScalar(30)));Ot.add(new Rs(TM,new rs({size:.046,color:16768932})));var EM=Up(Ot,Gc,Ot.children.slice(SM)),yi=Mm(Ot),AM=Np(Ot),Sa=Pp(Ot,gs),ad="wr",ld,vi=null;function js({color:i,type:e,square:t},n=Uc(i+e)){let s=jp(i+e,n);return s.position.copy(Js(t)),s.rotation.y=i==="w"?Math.PI:0,Ot.add(s),s}function Ym(){for(let i of Object.values(St))i.mesh.material.userData.burn.value=0,i.mesh.material.userData.power.value=1,i.spent?.dispose(),i.mesh.skeleton.dispose(),Ot.remove(i);St={}}function cd(i,e,t=!1){Ym(),vi=null,t||yi.reset(),ad=i,ld=e;let n=St.d4=js({color:i[0],type:i[1],square:"d4"},e);n.position.set(0,0,0),n.rotation.y=.33}function CM(){cd(ad,ld),vi={a:St.d4,from:new D(-1.5,0,-1.9),to:new D(1.5,0,1.9),start:performance.now(),duration:St.d4.t==="r"?3960:St.d4.t==="n"?1640:2900}}var et,St={},Fe="",on="",Wc="",Pt="",hi="",io=[],Ve,jr=[],Mi,tr=!1,hd,$m=localStorage.knight??=Array.from(crypto.getRandomValues(new Uint8Array(24)),i=>i.toString(16).padStart(2,"0")).join("");localStorage.alias||(sn.name="Knight "+$m.slice(0,6).toUpperCase());function wa(){if(Ym(),Fe==="forge")return er("");if(!Fe){let i=St.c4=js({color:"w",type:"r",square:"c4"}),e=St.f4=js({color:"b",type:"q",square:"f4"});i.position.set(-1.29,0,0),e.position.set(1.29,0,0),i.rotation.y=.49,e.rotation.y=-.49;for(let t of[i,e])t.scale.setScalar(1.35);return er("")}et.board().flat().filter(Boolean).forEach(i=>St[i.square]=js(i)),er("")}var Yc;function er(i){hi=i,io=i?et.moves({square:i,verbose:!0}):[];let e=et.inCheck()?Object.keys(St).find(t=>St[t].t==="k"&&St[t].key[0]===et.turn()):null;Sa.mark(hi,io,Yc,e),Zm()}function Zm(){let i=Ut("#pieceInfo"),e=Ut("#destinations"),t=[...new Map(io.map(s=>[s.to,s])).values()];if(i.hidden=!hi||!!Pt,i.hidden||(i.textContent=eo[et.get(hi).type]+"  \xB7  "+hi.toUpperCase()+"   /   "+t.length+" legal move"+(t.length===1?"":"s")),!e)return;let n=Pt?"":Fe==="pc"&&et.turn()==="b"?"Computer is thinking\u2026":Fe==="net"&&on!==et.turn()?"Waiting for your opponent\u2026":"Select a piece, then choose a marked square.";e.innerHTML=!hi||Pt?'<div class="turnHint">'+n+"</div>":'<div class="choice"><b>'+eo[et.get(hi).type]+" \xB7 "+hi.toUpperCase()+"</b><span>"+(t.length?"Choose destination":"No legal moves")+'</span></div><div class="targets">'+t.map(s=>'<button class="'+(s.captured?"take":"go")+'" data-to="'+s.to+'" aria-label="'+(s.captured?"Capture "+eo[s.captured]+" on ":"Move to ")+s.to+'">'+(s.captured?"\xD7 ":"")+s.to.toUpperCase()+"</button>").join("")+"</div>"}function RM(){if(Fe==="net"&&!on)return"";let i=et.history(),e=et.inCheck()&&!Pt,t="";for(let n=Math.max(0,Math.ceil(i.length/2)*2-8);n<i.length;n+=2)t+="<div><span>"+(1+n/2)+"</span><strong>"+i[n]+"</strong><strong>"+(i[n+1]||"\u2026")+"</strong></div>";return'<div id="destinations" aria-live="polite"></div><div class="key"><span>Selected</span><span>Move</span><span>Capture</span><span>Last move</span></div><div class="moves"><small>'+(e?"CHECK \xB7 DEFEND YOUR KING":"MOVES")+"</small>"+(t||"<span>Checkmate the opposing king to win.</span>")+"</div>"}function Om(){let{w:i=0,l:e=0,d:t=0}=jr.find(n=>n.me)||{};return"<hr><small>ONLINE RECORD \xB7 "+sn.name+"</small><br><br><nav>"+[i+e+t,i,e,t].map((n,s)=>"<div>"+n+"<span>"+["Played","Won","Lost","Drawn"][s]+"</span></div>").join("")+"</nav>"}var eo={p:"Pawn",n:"Knight",r:"Rook",b:"Bishop",q:"Queen",k:"King"},Bm=(i,e,t)=>"<label>"+i+'<select id="'+e+'">'+Object.entries(eo).map(([n,s])=>'<option value="'+n+'" '+(t===n?"selected":"")+">"+s+"</option>").join("")+"</select></label>",km={};Ut("#preview").onclick=()=>Qr("demo");function bi(){if(window.crownPlay(!!(Fe&&Fe!=="forge"&&Fe!=="demo"&&!Pt&&(Fe!=="net"||on)&&!document.hidden)),document.body.classList.toggle("playing",["pc","local","net"].includes(Fe)),document.body.classList.toggle("title",!Fe),Ut("#preview").hidden=!!Fe,document.body.classList.toggle("studio",Fe==="forge"),document.body.classList.toggle("arena",Fe==="demo"),Fe==="forge"){Ut("#march")||Zp(ms,cd,CM);return}if(Fe==="demo"){Ut("#attacker")||(ms.innerHTML='<small>COMBAT PREVIEW</small><h1>Duel arena</h1><label>Attacking faction<select id="team"><option value="w">Frost</option><option value="b">Eclipse</option></select></label><div class="fields">'+Bm("Attacker","attacker","p")+Bm("Defender","defender","p")+'</div><span>King defeats are exclusive to this preview.</span><button class="primary" id="duel">Play duel</button><button data-mode="forge">Armory</button><button data-mode="">Back to menu</button>',Ut("#duel").onclick=()=>{Ve=null,wa();let i=Ut("#team").value,e=St.d4=js({type:Ut("#attacker").value,color:i,square:"d4"}),t=St.e5=js({type:Ut("#defender").value,color:i==="w"?"b":"w",square:"e5"});Ve={a:e,d:t,start:performance.now(),from:Js("d4"),to:Js("e5")};let n=e.t+t.t;km[n]??=0,Ve.plan=Hu(Ve,{preview:!0,ordinal:km[n]++}),Ve.duration=Ve.plan.duration,Zi.hidden=!1,Ut("#duel").textContent="Replay duel"},Ut("#duel").click());return}if(ms.innerHTML=Fe?"<small>"+{pc:"COMPUTER \xB7 "+sn.level,net:"ONLINE",local:"TWO PLAYERS"}[Fe]+"</small><h1>"+(Pt||(Fe==="net"&&!on?"Finding opponent\u2026":(et.turn()==="w"?"Frost":"Eclipse")+" to move"))+"</h1>"+(Wc?"You are "+(on==="w"?"Frost":"Eclipse")+" \xB7 vs "+Wc:"")+(Fe==="net"&&!on?"":Bp(et))+RM()+'<button data-mode="">'+(Fe==="net"&&!Pt?on?"Resign":"Cancel search":"Back to menu")+"</button>"+(Pt&&(Fe!=="net"||on&&tr)?"<button class=primary id=again "+(["Opponent left","Waiting for opponent"].includes(ba)?"disabled":"")+">"+(ba||"Rematch")+"</button>":"")+(et.isCheckmate()?"<small>\u265B CHECKMATE</small>":Hc)+Om():Vp(jr,tr)+Om(),Fe&&Fe!=="net"){let i=ms.querySelector("hr");for(;i?.nextSibling;)i.nextSibling.remove();i?.remove()}if(window.CROWN_PORTAL&&!window.CROWN_SOCKET){ms.querySelector("[data-mode=net]")?.remove(),ms.querySelector(".identity")?.remove(),Ut("#ranks").hidden=!0;let i=ms.querySelector("hr");if(i)for(;i.nextSibling;)i.nextSibling.remove();i?.remove()}Zm(),ud()}function ud(i=!1){return!Fe||Fe==="forge"||Fe==="demo"||Fe==="net"&&!on||Pt&&!i?((Pt&&on||Pt&&["pc","local"].includes(Fe))&&Lc(et.turn(),!1),!1):Lc(et.turn(),!Ve||Fe==="net",i)&&Fe!=="net"?(er(""),Lc(et.turn(),!0,!0),clearTimeout(hd),ui.close(),Pt=(et.turn()==="w"?"Eclipse":"Frost")+" wins on time",Iu(et,Fe,Pt),bi(),!0):!1}setInterval(ud,150);function Qr(i){Xc(null),Qs.reset(!0),vi=null,yi.reset(),clearTimeout(hd),Ve=null,Zi.hidden=!0,ui.close(),Fe==="net"&&tr&&Mi.send('{"leave":true}'),Yc=null,Hc=ba="",Ru(),Fe=i,on=Wc=Pt="",Qs.configure(),Ta.value=0,et=new Ma,i==="demo"&&et.clear(),wa(),i==="net"&&(tr?Mi.send('{"join":true}'):Pt="Server unavailable"),bi()}function Km(){tr&&Mi.send(JSON.stringify({name:sn.name})),bi()}ms.onclick=i=>{let e=i.target;if(e.dataset.to&&dd())return Qm(e.dataset.to);if(e.id==="settings")return Fp();if(e.id==="again"){Fe==="net"?Mi.send(JSON.stringify({again:!0})):window.crownStartWithAd?window.crownStartWithAd(()=>Qr(Fe),"next"):Qr(Fe);return}if(e.id==="edit")return Hp(Km);if(e.id==="history")return Wp();if(e.dataset.level)return sn.level=localStorage.level=e.dataset.level,bi();let t=i.target.closest("[data-mode]");if(t){let n=t.dataset.mode;n&&["pc","local"].includes(n)&&window.crownStartWithAd?window.crownStartWithAd(()=>Qr(n),"start"):Qr(n)}};Ut("#reset").onclick=()=>{Qs.reset(),rd||(Ta.value=on==="b"?180:0)};Ut("#reset").onpointerup=i=>{i.pointerType==="touch"&&Ut("#reset").click()};Ut("#ranks").onclick=()=>{let i=jr.findIndex(e=>e.me)+1;ui.innerHTML="<small>ONLINE \xB7 3 POINTS PER WIN \xB7 1 PER DRAW</small><h1>Leaderboard</h1><strong>"+(i?"Your rank \xB7 #"+i:"Unranked")+"</strong><table><tr><th>Player<th>Played<th>W<th>L<th>D<th>Pts</tr>"+jr.map((e,t)=>"<tr class="+(e.me?"mine":"other")+"><td>"+(t+1)+". "+e.name+(e.me?" (you)":"")+"<td>"+(e.w+e.l+e.d)+"<td>"+e.w+"<td>"+e.l+"<td>"+e.d+"<td>"+(3*e.w+e.d)+"</tr>").join("")+"</table>"+(jr.length?"":"No ranked games yet.<hr>")+"<button>Close</button>",ui.querySelector("button").onclick=()=>ui.close(),ui.showModal()};async function IM(){await Jp(),Qr(""),document.addEventListener("visibilitychange",bi),window.addEventListener("pageshow",bi),(window.CROWN_PORTAL?window.CROWN_SOCKET:location.host)&&(Mi=new WebSocket(window.CROWN_SOCKET||(location.protocol==="https:"?"wss":"ws")+"://"+location.host),Mi.onopen=()=>{tr=!0,Mi.send(JSON.stringify({id:$m})),Km()},Mi.onclose=()=>{tr=!1,bi(),Fe==="net"&&!Pt&&(Pt="Disconnected",bi())},Mi.onmessage=i=>{let e=JSON.parse(i.data);e.rows?(jr=e.rows,sn.ranked=e.history||[]):Fe==="net"&&(e.side&&(Xc(null),yi.reset(),Yc=null,Ve=null,Zi.hidden=!0,et=new Ma,wa(),Hc=ba=Pt="",on=e.side,Wc=e.enemy,Qs.reset(!0),Ta.value=on==="b"?180:0),e.clock&&Ru(e.clock,e.pause),e.rematch&&(ba=e.rematch),e.reason&&(Hc=e.reason),e.move&&qc(e.move),(e.result||e.error)&&(ui.close(),Pt=e.result||e.error)),bi()}),Gc.setAnimationLoop(LM)}function zm(i){Fe==="net"?(Mi.send(JSON.stringify({move:i})),er("")):qc(i)}var od=new na;function dd(){return!!Fe&&Fe!=="forge"&&Fe!=="demo"&&!Ve&&!Pt&&(Fe!=="pc"||et.turn()==="w")&&(Fe!=="net"||on===et.turn())}function Jm(i){return od.setFromCamera({x:i.offsetX/Si.clientWidth*2-1,y:1-i.offsetY/Si.clientHeight*2},Gt),od.intersectObjects(Object.values(gs))[0]?.object}Si.addEventListener("pointermove",i=>{let e=dd()&&!i.buttons&&i.pointerType==="mouse"&&Jm(i),t=e&&(et.get(e.name)?.color===et.turn()||io.some(n=>n.to===e.name));Sa.hover(t?e.name:null),i.buttons||(Si.style.cursor=t?"pointer":"")});Si.addEventListener("pointerleave",()=>Sa.hover(null));Si.onclick=i=>{if(!dd())return;let e=Jm(i),n=e&&(et.get(e.name)?.color===et.turn()||io.some(r=>r.to===e.name))?e:od.intersectObjects([...Object.values(gs),...Object.values(St)],!0)[0]?.object;if(!n)return;for(;n.parent!==Ot;)n=n.parent;let s=n.name||Object.keys(St).find(r=>St[r]===n);Qm(s)};function Qm(i){let e=io.find(t=>t.to===i);if(!e)return er(et.get(i)?.color===et.turn()&&i!==hi?i:"");if(e.promotion){ui.innerHTML="<h2>Promote pawn</h2>";for(let[t,n]of Object.entries({q:"Queen",r:"Rook",b:"Bishop",n:"Knight"})){let s=document.createElement("button");s.textContent=n,ui.append(s),s.onclick=()=>{ui.close(),zm({from:hi,to:i,promotion:t})}}ui.showModal()}else zm({from:hi,to:i})}function qc(i){if(Ve&&to(),Fe!=="net"&&ud(!0))return;let e=et.move(i);Yc=e,er(""),Fe!=="net"&&et.isGameOver()&&(Pt=et.isCheckmate()?(e.color==="w"?"Frost":"Eclipse")+" wins":"Draw"),Pt&&Fe!=="net"&&Iu(et,Fe,Pt);let t=St[e.from],n=e.captured&&St[e.isEnPassant()?e.to[0]+e.from[1]:e.to];if(Ve={a:t,d:n,start:performance.now(),from:Js(e.from),to:Js(e.to)},n){let r=et.history({verbose:!0}).filter(o=>o.piece===t.t&&o.captured===n.t).length-1;Ve.plan=Hu(Ve,{ordinal:r,important:et.inCheck()||!!e.promotion,ranked:Fe==="net"}),Ve.duration=Ve.plan.duration}let s=n&&Math.round(sd.default.approach(t.t,Ve.from.distanceTo(Ve.to))*Ve.duration/sd.default.battle(Ve.plan.tier));if(s){let r=Ve.to.clone().add(Ve.from.clone().sub(Ve.to).normalize());Ve.walk={a:t,from:Ve.from,to:r,start:Ve.start,duration:s},Ve.from=r,Ve.start+=s}if(e.isKingsideCastle()||e.isQueensideCastle()){let r=e.isKingsideCastle(),o=e.from[1],a=(r?"h":"a")+o;Ve.castle={rook:St[a],start:Js(a),end:Js((r?"f":"d")+o)}}n&&localStorage.speed==="0"&&to(),Zi.hidden=!n||!Ve,bi()}function to(){if(!Ve)return;if(Ve.d&&yi.reset(),Xc(null),Fe==="demo"){let e=Ve.a.t,t=Ve.a.key[0];Ve=null,Zi.hidden=!0,wa(),St.e5=js({type:e,color:t,square:"e5"});return}let i=!Ve.mate&&et.isCheckmate()&&localStorage.speed!=="0";if(Ve=null,Zi.hidden=!0,wa(),i){Ve=Am(St,et.turn(),performance.now()),Zi.hidden=!1;return}Fe!=="net"&&Op(),et.isCheckmate()&&(Fe==="local"||Fe==="pc"&&et.turn()==="b"||Fe==="net"&&on!==et.turn())&&kp(),Fe==="pc"&&!Pt&&et.turn()==="b"&&(hd=setTimeout(PM,280))}Zi.onclick=to;var id={p:1,n:3,b:3,r:5,q:9,k:0};function PM(){let i=et.moves({verbose:!0});if(sn.level==="Easy")return qc(i[Math.floor(Math.random()*i.length)]);let e=-1/0,t;for(let n of i){et.move(n);let s=Math.max(0,...et.moves({verbose:!0}).map(o=>o.san.endsWith("#")?100:id[o.captured]||0)),r=(n.san.endsWith("#")?100:0)+(id[n.captured]||0)+(id[n.promotion]||0)-s+Math.random()*.35+(/[de][45]/.test(n.to)?.2:0);sn.level==="Hard"&&(r+=n.san.includes("+")?.18:0,r+=et.moves().length*-.022,r+=et.isAttacked(n.to,"w")&&!et.isAttacked(n.to,"b")?-.23:0,r+="nb".includes(n.piece)&&n.from[1]==="8"?.38:0),et.undo(),r>e&&(e=r,t=n)}qc(t)}var Vm=-100,Hm=0,Gm=0,Wm;function LM(i){if(document.hidden||!vi&&!Ve&&!Qs.moving&&i-Vm<31)return;Vm=i,Gt.up.set(0,1,0);let e=Ve?.d&&i>=Ve.start;Xc(e?Ve:null);let t=Si.clientWidth,n=Si.clientHeight;if(!t||!n)return;let s=localStorage.quality||"auto";(Hm!==t||Gm!==n||s!==Wm)&&(Wm=s,Hm=t,Gm=n,Gc.setDrawingBufferSize(t,n,Math.min(Math.max(devicePixelRatio,Fm.matches?1:1.35),s==="low"?1:Fm.matches?1.75:2,Math.sqrt((s==="low"?84e4:s==="high"?36e5:22e5)/(t*n))))),Gt.aspect=t/n;let r=Ta.value*Math.PI/180,o=Math.max(18,18.8/Gt.aspect);n<470&&Fe&&(o*=Gt.aspect<1?.86:1.07),Gt.position.set(Math.sin(r)*.57,.822,Math.cos(r)*.57).multiplyScalar(o);let a=new D(.58*Math.sin(r),.15,.58*Math.cos(r));if(Um(null),Nm(null),yi.hide(),wM(i,St,!Fe,Gt,a,Ve),Fe==="forge"){let h=St.d4,d=vi?.start;if(vi&&yi.walk(vi,i,Gt)){let m=vi.to.clone();cd(ad,ld,!0),St.d4.position.copy(m)}let u=St.d4.position,f=St.d4.body.scale.y;a.copy(u),a.y=f*.526+Math.max(0,h.body.position.y)*.85;let g=vi?Math.sin(Math.PI*(i-d)/vi.duration):0,x=Math.max(1.18,1.06/Gt.aspect)*f*(2.02+.4*g);Gt.position.copy(a).add(new D(Math.sin(r)*x,(.12+g*.31)*f,Math.cos(r)*x))}let l=Fe==="forge"?new D:null,c=0;if(Ve){let{a:h,d,start:u,from:f,to:g}=Ve;if(Ve.mate){let x=Math.max(0,(i-u)/Ve.duration);if(x>=1)to();else{let m=Nm(Ve,x,Gt,a,St);x>.055&&x<.949&&(l=m)}}else if(!d)yi.walk(Ve,i,Gt)&&to();else if(Ve.walk&&i<u)yi.walk(Ve.walk,i,Gt);else{let x=Math.max(0,(i-u)/Ve.duration);if(x>=1)to();else{x>.041&&x<.963&&(l=g.clone().addScaledVector(g.clone().sub(f).normalize(),-.52),c=Math.atan2(g.x-f.x,g.z-f.z));let m=Um(Ve,x,Gt,a,St);!Ve.plan.reduced&&m.age>=0&&!m.miss&&m.heavy&&Ve.stomp!==m.index&&(yi.stamp(m.source,m.contact,i),Ve.stomp=m.index)}}}Sa.layer.visible=["net","pc","local"].includes(Fe)&&!Ve,AM(St,Sa.layer.visible,r),yi.tick(i,Gt),Qs.switchDuel(Fe==="demo"||!!(Ve?.d&&i>=Ve.start)),Qs.apply(Gt,a,Ve?.d&&i>=Ve.start?Ve:null),EM(l,i,c,Gt,s),Gt.lookAt(a),Gt.updateProjectionMatrix(),Gc.render(Ot,Gt),window.crownReady()}IM().catch(i=>{console.error(i),window.crownFail()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
