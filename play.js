(()=>{var m0=Object.create;var Ad=Object.defineProperty;var g0=Object.getOwnPropertyDescriptor;var _0=Object.getOwnPropertyNames;var x0=Object.getPrototypeOf,y0=Object.prototype.hasOwnProperty;var v0=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var M0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var b0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of _0(e))!y0.call(i,s)&&s!==t&&Ad(i,s,{get:()=>e[s],enumerable:!(n=g0(e,s))||n.enumerable});return i};var ah=(i,e,t)=>(t=i!=null?m0(x0(i)):{},b0(e||!i||!i.__esModule?Ad(t,"default",{value:i,enumerable:!0}):t,i));function Tt(i){let e=!!window.CROWN_PORTAL,t=window.crownSDK,n=t?.game,s=null,r="",o;function a({roomName:h}={}){if(!(!h||h===s?.room))if(i.busy()||s){let f=document.createElement("dialog");f.innerHTML='<h2>Leave this game?</h2><p>Joining your friend will close your current game.</p><form method="dialog"><button value="stay">Stay</button> <button value="join">Join friend</button></form>',f.onclose=()=>{f.remove(),f.returnValue==="join"&&d("join",h)},document.body.append(f),f.showModal()}else d("join",h)}function l(){let h=new URLSearchParams(location.hash.slice(1)).get("invite");h!==null&&(history.replaceState(history.state,"",location.pathname+location.search),a({roomName:h||"invalid"}))}function c(){if(!e)return window.addEventListener("hashchange",l),l();try{o=Promise.resolve().then(()=>t?.user?.getUser?.()).then(f=>{r=f?.username||""}).catch(()=>{}),n?.addJoinRoomListener?.(a);let h=n?.inviteParams?.roomName||n?.getInviteParam?.("roomName");h?a({roomName:h}):n?.isInstantMultiplayer&&d("create")}catch(h){console.warn("Invites unavailable",h)}}function u(){let h=document.createElement("div");h.className="onlineModes",h.innerHTML='<button id="onlinePlay" type="button">Play online<span>Bot after 30s</span></button><button id="friendPlay" type="button">Invite friend<span>Private link</span></button>',h.firstChild.onclick=()=>d(),h.lastChild.onclick=()=>d("create"),i.panel.querySelector("[data-mode=pc]").after(h)}function d(h,f){let g=!!h,y=h==="create";s?.close(),i.menu();let m=Array.from(crypto.getRandomValues(new Uint8Array(24)),X=>X.toString(16).padStart(2,"0")).join(""),p=document.createElement("dialog");p.id="searchMatch",p.setAttribute("aria-labelledby","searchTitle");let M=y?"Invite a friend":g?"Joining your friend":"Finding an opponent";p.innerHTML="<small>"+(g?"PRIVATE":"ONLINE")+' \xB7 5 MIN EACH</small><h2 id="searchTitle">'+M+"</h2>"+(g?'<div id="shareRoom" hidden><input readonly aria-label="Private invite link"><button class="primary">Copy link</button></div>':'<div class="countdown"><strong>30</strong></div>')+'<p role="status">Connecting\u2026</p><div class="nextBot"></div><button class="cancel">'+(g?"Cancel":"Cancel search")+"</button>";let v=p.querySelector(".nextBot"),_=p.querySelector("p"),T=p.querySelector("#shareRoom");v.textContent=g?"":"No match in 30s? Play "+i.botName()+" (bot).",document.body.append(p);let S,w,A,b,x,C,D=0,F=!1,I=!1,P="",U=!1,z=!1,B={},H="",J=performance.now()+3e4,se=()=>Math.max(0,Math.ceil(J-performance.now())),pe=s={side:"",room:f,label:g?"Friend":"Online opponent",rematch(){if(H==="closed")return d(g?"create":void 0);!U||H==="sent"||(H=Ee({again:!0})?"sent":"closed",i.ui())},canMove:X=>F&&!I&&X===pe.side,submit(X,j){I=Ee({move:X,ply:j})},render(X){let j=pe.side==="w"?"White":"Black";hr("#turn small").textContent=(g?"Friends":"Online")+" \xB7 You play "+j;for(let ce of["w","b"]){let ye=hr("#team"+ce.toUpperCase()+" .faction");ye&&B[ce]&&(ye.textContent=ye.title=B[ce],ye.classList.add("onlineName"))}hr(".matchActions em").textContent=X?"Menu":"Resign";let ae=hr("#again");if(ae&&(ae.disabled=H==="sent",ae.textContent=H==="closed"?g?"New invite":"Find new match":H==="sent"?"Waiting\u2026":H==="requested"?"Accept rematch":"Rematch"),P){let ce=document.createElement("span");ce.setAttribute("role","status"),ce.textContent=P,hr("#outcome").prepend(ce)}},close:De};function ue(X,j){if(pe.room=X,!(!n||!X))try{n.updateRoom?.({roomId:X,isJoinable:j,...j?{inviteParams:{roomName:X}}:{}}),z=!0}catch{}}function me(){if(z)try{n.leftRoom?.()}catch{}z=!1}async function Ce(X){ue(X,!0),_.textContent="Waiting for your friend\u2026",v.textContent="Share this link and keep this tab open. The first person to join gets Black. Link expires in 15 minutes.";try{let j=e?await n?.inviteLink?.({roomName:X}):location.origin+location.pathname+"#invite="+X;if(!j)throw Error();let ae=T.querySelector("input"),ce=T.querySelector("button");ae.value=j,ae.onclick=()=>ae.select(),ce.onclick=async()=>{try{await navigator.clipboard.writeText(j),ce.textContent="Copied!"}catch{ae.focus(),ae.select(),_.textContent="Copy the selected link to share it."}},T.hidden=!1,ce.focus()}catch{v.textContent="Invite links are unavailable here. Try the CrazyGames Friends menu."}}function te(){De(),p.innerHTML='<h2 id="searchTitle">Room unavailable</h2><p>This invitation has expired, the room is full, or the host has left.</p><button>Back to menu</button>',p.oncancel=null,p.onclose=()=>{p.open||p.remove()},p.querySelector("button").onclick=()=>p.close(),document.body.append(p),p.showModal()}function ne(){clearInterval(w),clearTimeout(b),clearTimeout(x),p.close(),p.remove()}function Ee(X){return S?.readyState!==1?!1:(S.send(JSON.stringify(X)),!0)}function De(){s===pe&&(s=null,ne(),clearTimeout(A),clearTimeout(C),me(),Ee({leave:!0}),S?.close())}function Z(){if(g||s!==pe||pe.side)return;De(),i.fallback();let X=document.createElement("div");X.id="botNotice",X.setAttribute("role","status"),X.textContent="No opponent found \xB7 Playing "+i.botName()+" (bot)",hr("#outcome").append(X),setTimeout(()=>X.remove(),3500)}function Se(X,j){U||(U=!0,P=j,clearTimeout(A),clearTimeout(C),i.end(X))}function qe(){if(s!==pe||U)return;if(!g&&!pe.side&&!se())return Z();let X;try{X=S=new WebSocket("wss://crownfall-pages.utkarshhgupta24.workers.dev/play")}catch{return N()}X.onopen=async()=>{if(o&&await Promise.race([o,new Promise(j=>setTimeout(j,1200))]),s!==pe||S!==X)return X.close();Ee({token:m,resume:!!pe.side,remaining:se(),action:h,room:g?pe.room:void 0,name:r})},X.onmessage=j=>{if(s!==pe||S!==X)return;let ae=JSON.parse(j.data);if(F=!0,D=0,ae.unavailable)return te();if(ae.room)return Ce(ae.room);if(ae.ended)return H="closed",me(),Se("Match ended","Unable to resume");if(ae.rematch)return H=ae.rematch,H==="closed"&&me(),i.ui();if(!(U&&!ae.side)){if(ae.waiting){p.querySelector("p").textContent="Looking for another player\u2026";return}if(ae.fallback)return Z();if(ae.side&&(ne(),clearTimeout(C),C=null,U=!1,H="",B=ae.names||{},ue(ae.roomId,!1),pe.side=ae.side,I=!1,P=ae.notice||"",i.begin(pe,ae.moves)),ae.clock&&i.resetClock(ae.clock,ae.pause),ae.move&&(I=!1,i.apply(ae.move)),ae.result)return Se(ae.result,ae.notice);"notice"in ae&&(P=ae.notice),i.ui()}},X.onclose=()=>{s!==pe||S!==X||(U?(H="closed",me(),i.ui()):N())}}function N(){F=!1,pe.side?(P="Reconnecting\u2026",i.ui(),C??=setTimeout(()=>{H="closed",me(),S?.close(),Se("Disconnected","Match closed")},32e3)):p.querySelector("p").textContent="Reconnecting\u2026",A=setTimeout(qe,Math.min(4e3,500*2**D++))}if(p.oncancel=X=>{X.preventDefault(),De()},p.querySelector(".cancel").onclick=De,p.showModal(),g)return qe();let le=p.querySelector("strong"),re=p.querySelector(".countdown");w=setInterval(()=>{let X=se();le.textContent=Math.ceil(X/1e3),re.style.setProperty("--left",X/3e4*360+"deg")},150),b=setTimeout(()=>{if(!Ee({check:!0}))return Z();x=setTimeout(Z,2e3)},3e4),qe()}return window.addEventListener("pagehide",()=>{s&&(s.close(),i.menu())}),{menu:u,init:c}}var hr,$e=v0(()=>{hr=i=>document.querySelector(i)});var Hc=M0((uw,ms)=>{$e();ms.exports=function(e,t){return Math.round(({r:660,p:300,n:535,b:330,k:450,q:320}[e]||400)+t*({r:272,p:138,n:83,b:78,k:153,q:82}[e]||100))};var Gv={common:3650,important:4850,major:6100,mate:7600};ms.exports.battle=(i,e=!1,t=1)=>{let n=Gv[i]*(e?.5:1)/Math.max(.75,Math.min(2,t));return Math.round(n)};ms.exports.tier=(i,e,t,n=!1)=>"qk".includes(e)||i===e&&"rn".includes(i)?"major":n||"rkbq".includes(i)||e==="r"||t>4?"important":"common";ms.exports.preview=i=>ms.exports.battle(ms.exports.tier(i[0],i[1],Math.SQRT2));ms.exports.approach=(i,e,t=1)=>{let n={p:620,n:1080,b:820,r:1050,q:790,k:800}[i],s={p:125,n:110,b:148,r:255,q:145,k:175}[i],r=Math.min(2650,n+s*Math.max(0,e-1));return Math.round(r*t)}});$e();$e();$e();$e();var mf=0,Jh=1,gf=2;var ua=1,_f=2,Mi=3,Ui=0,Yt=1,Vt=2,Gi=0,Fs=1,bn=2,jh=3,Qh=4,xf=5,ls=100,yf=101,vf=102,Mf=103,bf=104,Sf=200,wf=201,Tf=202,Ef=203,dl=204,fl=205,Af=206,Cf=207,Rf=208,If=209,Pf=210,Lf=211,Df=212,Uf=213,Nf=214,zl=0,Vl=1,Hl=2,Os=3,Gl=4,Wl=5,ql=6,Xl=7,eu=0,Ff=1,Of=2,Wi=0,Bf=1,kf=2,zf=3,Vf=4,Hf=5,Gf=6,Wf=7,Oh="attached",qf="detached",tu=300,Ys=301,$s=302,Yl=303,$l=304,da=306,pl=1e3,as=1001,ml=1002,An=1003,Xf=1004;var fa=1005;var Fn=1006,Zl=1007;var hs=1008;var ui=1009,nu=1010,iu=1011,Wr=1012,Kl=1013,us=1014,jn=1015,qr=1016,Jl=1017,jl=1018,Xr=1020,su=35902,ru=35899,ou=1021,au=1022,Hn=1023,Ir=1026,Yr=1027,Ql=1028,ec=1029,lu=1030,tc=1031;var nc=1033,pa=33776,ma=33777,ga=33778,_a=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,_c=37815,xc=37816,yc=37817,vc=37818,Mc=37819,bc=37820,Sc=37821,wc=36492,Tc=36494,Ec=36495,Ac=36283,Cc=36284,Rc=36285,Ic=36286;var Po=2300,gl=2301,hl=2302,Bh=2400,kh=2401,zh=2402,Yf=2500;var $f=3200,Zf=3201;var cu=0,Kf=1,qi="",Pt="srgb",Bs="srgb-linear",Lo="linear",At="srgb";var Us=7680;var Vh=519,Jf=512,jf=513,Qf=514,hu=515,ep=516,tp=517,np=518,ip=519,_l=35044,xa=35048;var uu="300 es",si=2e3,Do=2001;var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,Ao=Math.PI/180,Pr=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function du(i,e){return(i%e+e)%e}function S0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function w0(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function T0(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function E0(i,e=1){return e-Math.abs(du(i,e*2)-e)}function A0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function C0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function R0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function I0(i,e){return i+Math.random()*(e-i)}function P0(i){return i*(.5-Math.random())}function L0(i){i!==void 0&&(Cd=i);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function D0(i){return i*Ao}function U0(i){return i*Pr}function N0(i){return(i&i-1)===0&&i!==0}function F0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function O0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function B0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dt={DEG2RAD:Ao,RAD2DEG:Pr,generateUUID:Kn,clamp:ut,euclideanModulo:du,mapLinear:S0,inverseLerp:w0,lerp:Co,damp:T0,pingpong:E0,smoothstep:A0,smootherstep:C0,randInt:R0,randFloat:I0,randFloatSpread:P0,seededRandom:L0,degToRad:D0,radToDeg:U0,isPowerOfTwo:N0,ceilPowerOfTwo:F0,floorPowerOfTwo:O0,setQuaternionFromProperEuler:B0,normalize:Et,denormalize:ii},Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==h||c!==f||u!==g){let m=1-a,p=l*h+c*f+u*g+d*y,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,p*M);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let _=a*M;if(l=l*m+h*_,c=c*m+f*_,u=u*m+g*_,d=d*m+y*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lh=new O,Rd=new un,ct=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],T=s[2],S=s[5],w=s[8];return r[0]=o*y+a*M+l*T,r[3]=o*m+a*v+l*S,r[6]=o*p+a*_+l*w,r[1]=c*y+u*M+d*T,r[4]=c*m+u*v+d*S,r[7]=c*p+u*_+d*w,r[2]=h*y+f*M+g*T,r[5]=h*m+f*v+g*S,r[8]=h*p+f*_+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ch.makeScale(e,t)),this}rotate(e){return this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ch=new ct;function fu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=Lr("canvas");return i.style.display="block",i}var Id={};function Dr(i){i in Id||(Id[i]=!0,console.warn(i))}function rp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pd=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){let i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var xt=k0();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=Lr("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z0=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hh(s[o].image)):r.push(hh(s[o]))}else r=hh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var V0=0,uh=new O,dn=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=as,s=as,r=Fn,o=hs,a=Hn,l=ui,c=i.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Kn(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pl:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pl:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=tu;dn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,T=(p+1)/2,S=(u+h)/4,w=(d+y)/4,A=(g+m)/4;return v>_&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=w/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uo=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),Oa.subVectors(this.max,go),dr.subVectors(e.a,go),fr.subVectors(e.b,go),pr.subVectors(e.c,go),ts.subVectors(fr,dr),ns.subVectors(pr,fr),Is.subVectors(dr,pr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Is.z,Is.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Is.z,0,-Is.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Is.y,Is.x,0];return!dh(t,dr,fr,pr,Oa)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,dr,fr,pr,Oa))?!1:(Ba.crossVectors(ts,ns),t=[Ba.x,Ba.y,Ba.z],dh(t,dr,fr,pr,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new O,new O,new O,new O,new O,new O,new O,new O],ei=new O,Fa=new ri,dr=new O,fr=new O,pr=new O,ts=new O,ns=new O,Is=new O,go=new O,Oa=new O,Ba=new O,Ps=new O;function dh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),u=n.dot(Ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var H0=new ri,_o=new O,fh=new O,oi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):H0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(fh)),this.expandByPoint(_o.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new O,ph=new O,ka=new O,is=new O,mh=new O,za=new O,gh=new O,ks=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ph.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ph);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ka),a=is.dot(this.direction),l=-is.dot(ka),c=is.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ph).addScaledVector(ka,h),f}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){mh.subVectors(t,e),za.subVectors(n,e),gh.crossVectors(mh,za);let o=this.direction.dot(gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let l=a*this.direction.dot(za.crossVectors(is,za));if(l<0)return null;let c=a*this.direction.dot(mh.cross(is));if(c<0||l+c>o)return null;let u=-a*is.dot(gh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,g,y,m)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,y=c*d;t[0]=h+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,y=c*d;t[0]=h-y*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G0,e,W0)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ss.crossVectors(n,Un),ss.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ss.crossVectors(n,Un)),ss.normalize(),Va.crossVectors(Un,ss),s[0]=ss.x,s[4]=Va.x,s[8]=Un.x,s[1]=ss.y,s[5]=Va.y,s[9]=Un.y,s[2]=ss.z,s[6]=Va.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],T=n[15],S=s[0],w=s[4],A=s[8],b=s[12],x=s[1],C=s[5],D=s[9],F=s[13],I=s[2],P=s[6],U=s[10],z=s[14],B=s[3],H=s[7],J=s[11],se=s[15];return r[0]=o*S+a*x+l*I+c*B,r[4]=o*w+a*C+l*P+c*H,r[8]=o*A+a*D+l*U+c*J,r[12]=o*b+a*F+l*z+c*se,r[1]=u*S+d*x+h*I+f*B,r[5]=u*w+d*C+h*P+f*H,r[9]=u*A+d*D+h*U+f*J,r[13]=u*b+d*F+h*z+f*se,r[2]=g*S+y*x+m*I+p*B,r[6]=g*w+y*C+m*P+p*H,r[10]=g*A+y*D+m*U+p*J,r[14]=g*b+y*F+m*z+p*se,r[3]=M*S+v*x+_*I+T*B,r[7]=M*w+v*C+_*P+T*H,r[11]=M*A+v*D+_*U+T*J,r[15]=M*b+v*F+_*z+T*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*a*h+n*c*h+s*a*f-n*l*f)+y*(+t*l*f-t*c*h+r*o*h-s*o*f+s*c*u-r*l*u)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*d+t*a*h+s*o*d-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],M=d*m*c-y*h*c+y*l*f-a*m*f-d*l*p+a*h*p,v=g*h*c-u*m*c-g*l*f+o*m*f+u*l*p-o*h*p,_=u*y*c-g*d*c+g*a*f-o*y*f-u*a*p+o*d*p,T=g*d*l-u*y*l-g*a*h+o*y*h+u*a*m-o*d*m,S=t*M+n*v+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=M*w,e[1]=(y*h*r-d*m*r-y*s*f+n*m*f+d*s*p-n*h*p)*w,e[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*w,e[3]=(d*l*r-a*h*r-d*s*c+n*h*c+a*s*f-n*l*f)*w,e[4]=v*w,e[5]=(u*m*r-g*h*r+g*s*f-t*m*f-u*s*p+t*h*p)*w,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*w,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*f+t*l*f)*w,e[8]=_*w,e[9]=(g*d*r-u*y*r-g*n*f+t*y*f+u*n*p-t*d*p)*w,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*p+t*a*p)*w,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*f-t*a*f)*w,e[12]=T*w,e[13]=(u*y*s-g*d*s+g*n*h-t*y*h-u*n*m+t*d*m)*w,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*m-t*a*m)*w,e[15]=(o*d*s-u*a*s+u*n*l-t*d*l-o*n*h+t*a*h)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,y=o*u,m=o*d,p=a*d,M=l*c,v=l*u,_=l*d,T=n.x,S=n.y,w=n.z;return s[0]=(1-(y+p))*T,s[1]=(f+_)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(h+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(g+v)*w,s[9]=(m-M)*w,s[10]=(1-(h+y))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let c=1/r,u=1/o,d=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,t.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Do)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===si)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Do)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new O,ti=new lt,G0=new O(0,0,0),W0=new O(1,1,1),ss=new O,Va=new O,Un=new O,Dd=new lt,Ud=new un,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q0=0,Nd=new O,gr=new un,Ri=new lt,Ha=new O,xo=new O,X0=new O,Y0=new un,Fd=new O(1,0,0),Od=new O(0,1,0),Bd=new O(0,0,1),kd={type:"added"},$0={type:"removed"},_r={type:"childadded",child:null},_h={type:"childremoved",child:null},Rt=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new On,n=new un,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ct}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Fd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Nd.copy(e).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ha.copy(e):Ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(xo,Ha,this.up):Ri.lookAt(Ha,xo,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Ri),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new O(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new O,Ii=new O,xh=new O,Pi=new O,xr=new O,yr=new O,zd=new O,yh=new O,vh=new O,Mh=new O,bh=new Mt,Sh=new Mt,wh=new Mt,Li=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Ii.subVectors(n,t),xh.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Ii),l=ni.dot(xh),c=Ii.dot(Ii),u=Ii.dot(xh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return bh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,n),wh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(Sh,r.y),o.addScaledVector(wh,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Ii.subVectors(e,t),ni.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ni.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),yr.subVectors(r,n),yh.subVectors(e,n);let l=xr.dot(yh),c=yr.dot(yh);if(l<=0&&c<=0)return t.copy(n);vh.subVectors(e,s);let u=xr.dot(vh),d=yr.dot(vh);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(xr,o);Mh.subVectors(e,r);let f=xr.dot(Mh),g=yr.dot(Mh);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(yr,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return zd.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(zd,a);let p=1/(m+y+h);return o=y*p,a=h*p,t.copy(n).addScaledVector(xr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=du(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Th(o,r,e+1/3),this.g=Th(o,r,e),this.b=Th(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=op[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return xt.workingToColorSpace(hn.copy(this),e),Math.round(ut(hn.r*255,0,255))*65536+Math.round(ut(hn.g*255,0,255))*256+Math.round(ut(hn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Pt){xt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Ga);let n=Co(rs.h,Ga.h,t),s=Co(rs.s,Ga.s,t),r=Co(rs.l,Ga.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new nt;nt.NAMES=op;var Z0=0,vi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Fs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new O,Wa=new Me,K0=0,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var No=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fo=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},J0=0,Zn=new lt,Eh=new Rt,vr=new O,Nn=new ri,yo=new ri,Qt=new O,St=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fu(e)?Fo:No)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Nn.min,yo.min),Nn.expandByPoint(Qt),Qt.addVectors(Nn.max,yo.max),Nn.expandByPoint(Qt)):(Nn.expandByPoint(yo.min),Nn.expandByPoint(yo.max))}Nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qt.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(e,c),Qt.add(vr)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;let c=new O,u=new O,d=new O,h=new Me,f=new Me,g=new Me,y=new O,m=new O;function p(A,b,x){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,x),h.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[A].add(y),a[b].add(y),a[x].add(y),l[A].add(m),l[b].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,b=M.length;A<b;++A){let x=M[A],C=x.start,D=x.count;for(let F=C,I=C+D;F<I;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new O,_=new O,T=new O,S=new O;function w(A){T.fromBufferAttribute(s,A),S.copy(T);let b=a[A];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(S,b);let C=_.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,b=M.length;A<b;++A){let x=M[A],C=x.start,D=x.count;for(let F=C,I=C+D;F<I;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,d=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Lt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new lt,Ls=new ks,qa=new oi,Hd=new O,Xa=new O,Ya=new O,$a=new O,Ah=new O,Za=new O,Gd=new O,Ka=new O,Qe=class extends Rt{constructor(e=new St,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Ah.fromBufferAttribute(d,e),o?Za.addScaledVector(Ah,u):Za.addScaledVector(Ah.sub(t),u))}t.add(Za)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(qa.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(qa,Hd)===null||Ls.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=v;_<T;_+=3){let S=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);s=Ja(this,p,e,n,c,u,d,S,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Ja(this,o,e,n,c,u,d,M,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=v;_<T;_+=3){let S=_,w=_+1,A=_+2;s=Ja(this,p,e,n,c,u,d,S,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let M=m,v=m+1,_=m+2;s=Ja(this,o,e,n,c,u,d,M,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function j0(i,e,t,n,s,r,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ui,a),l===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:i}}function Ja(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Xa),i.getVertexPosition(l,Ya),i.getVertexPosition(c,$a);let u=j0(i,e,t,n,Xa,Ya,$a,Gd);if(u){let d=new O;Li.getBarycoord(Gd,Xa,Ya,$a,d),s&&(u.uv=Li.getInterpolatedAttribute(s,a,l,c,d,new Me)),r&&(u.uv1=Li.getInterpolatedAttribute(r,a,l,c,d,new Me)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,l,c,d,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new O,materialIndex:0};Li.getNormal(Xa,Ya,$a,h.normal),u.face=h,u.barycoord=d}return u}var Cn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function g(y,m,p,M,v,_,T,S,w,A,b){let x=_/w,C=T/A,D=_/2,F=T/2,I=S/2,P=w+1,U=A+1,z=0,B=0,H=new O;for(let J=0;J<U;J++){let se=J*C-F;for(let pe=0;pe<P;pe++){let ue=pe*x-D;H[y]=ue*M,H[m]=se*v,H[p]=I,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[p]=S>0?1:-1,u.push(H.x,H.y,H.z),d.push(pe/w),d.push(1-J/A),z+=1}}for(let J=0;J<A;J++)for(let se=0;se<w;se++){let pe=h+se+P*J,ue=h+se+P*(J+1),me=h+(se+1)+P*(J+1),Ce=h+(se+1)+P*J;l.push(pe,ue,Ce),l.push(ue,me,Ce),B+=6}a.addGroup(f,B,b),f+=B,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Q0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var ap={clone:Zs,merge:fn},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oo=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new O,Wd=new Me,qd=new Me,an=class extends Oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,qd),t.subVectors(qd,Wd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mr=-90,br=1,Ml=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Mr,br,e,t);s.layers=this.layers,this.add(s);let r=new an(Mr,br,e,t);r.layers=this.layers,this.add(r);let o=new an(Mr,br,e,t);o.layers=this.layers,this.add(o);let a=new an(Mr,br,e,t);a.layers=this.layers,this.add(a);let l=new an(Mr,br,e,t);l.layers=this.layers,this.add(l);let c=new an(Mr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bo=class extends dn{constructor(e=[],t=Ys,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Gi});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=Fn),new Ml(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ng={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ko=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new O,zo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jn=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sr,vo=new O,wr=new O,Tr=new O,Er=new Me,Mo=new Me,lp=new lt,ja=new O,bo=new O,Qa=new O,Xd=new Me,Ch=new Me,Yd=new Me,li=class extends Rt{constructor(e=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sl(t,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new zo(n,3,0,!1)),Sr.setAttribute("uv",new zo(n,2,3,!1))}this.geometry=Sr,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;el(ja.set(-.5,-.5,0),Tr,o,wr,s,r),el(bo.set(.5,-.5,0),Tr,o,wr,s,r),el(Qa.set(.5,.5,0),Tr,o,wr,s,r),Xd.set(0,0),Ch.set(1,0),Yd.set(1,1);let a=e.ray.intersectTriangle(ja,bo,Qa,!1,vo);if(a===null&&(el(bo.set(-.5,.5,0),Tr,o,wr,s,r),Ch.set(0,1),a=e.ray.intersectTriangle(ja,Qa,bo,!1,vo),a===null))return;let l=e.ray.origin.distanceTo(vo);l<e.near||l>e.far||t.push({distance:l,point:vo.clone(),uv:Li.getInterpolation(vo,ja,bo,Qa,Xd,Ch,Yd,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function el(i,e,t,n,s,r){Er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Mo.x=r*Er.x-s*Er.y,Mo.y=s*Er.x+r*Er.y):Mo.copy(Er),i.copy(e),i.x+=Mo.x,i.y+=Mo.y,i.applyMatrix4(lp)}var $d=new O,Zd=new Mt,Kd=new Mt,ig=new O,Jd=new lt,tl=new O,Rh=new oi,jd=new lt,Ih=new ks,Vo=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingSphere.expandByPoint(tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rh.copy(this.boundingSphere),Rh.applyMatrix4(s),e.ray.intersectsSphere(Rh)!==!1&&(jd.copy(s).invert(),Ih.copy(e.ray).applyMatrix4(jd),!(this.boundingBox!==null&&Ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zd.fromBufferAttribute(s.attributes.skinIndex,e),Kd.fromBufferAttribute(s.attributes.skinWeight,e),$d.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Kd.getComponent(r);if(o!==0){let a=Zd.getComponent(r);Jd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ig.copy($d).applyMatrix4(Jd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fi=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,u=An,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qd=new lt,sg=new lt,Ho=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:sg;Qd.multiplyMatrices(a,t[r]),Qd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fi(t,e,e,Hn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Go=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new lt,ef=new lt,nl=[],tf=new ri,rg=new lt,So=new Qe,wo=new oi,Mn=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),tf.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),wo.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),e.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),ef.multiplyMatrices(n,Ar),So.matrixWorld=ef,So.raycast(e,nl);for(let o=0,a=nl.length;o<a;o++){let l=nl[o];l.instanceId=r,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(s*this.count),s,this.count,Ql,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ph=new O,og=new O,ag=new ct,xi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ph.subVectors(n,t).cross(og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ph),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ag.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new oi,lg=new Me(.5,.5),il=new O,Br=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],M=r[12],v=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,p-g,T-M).normalize(),s[1].setComponents(c+o,f+u,p+g,T+M).normalize(),s[2].setComponents(c+a,f+d,p+y,T+v).normalize(),s[3].setComponents(c-a,f-d,p-y,T-v).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,f-h,p-m,T-_).normalize();else if(s[4].setComponents(c-l,f-h,p-m,T-_).normalize(),t===si)s[5].setComponents(c+l,f+h,p+m,T+_).normalize();else if(t===Do)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=lg.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(il.x=s.normal.x>0?e.max.x:e.min.x,il.y=s.normal.y>0?e.max.y:e.min.y,il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cs=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nf=new lt,Hh=new ks,sl=new oi,rl=new O,Vs=class extends Rt{constructor(e=new St,t=new cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;nf.copy(s).invert(),Hh.copy(e.ray).applyMatrix4(nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,y=f;g<y;g++){let m=c.getX(g);rl.fromBufferAttribute(d,m),sf(rl,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,y=f;g<y;g++)rl.fromBufferAttribute(d,g),sf(rl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sf(i,e,t,n,s,r,o){let a=Hh.distanceSqToPoint(i);if(a<t){let l=new O;Hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Bn=class extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wo=class extends dn{constructor(e,t,n=us,s,r,o,a=An,l=An,c,u=Ir,d=1){if(u!==Ir&&u!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ci=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,y=[],m=n/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function M(){let _=new O,T=new O,S=0,w=(t-e)/n;for(let A=0;A<=r;A++){let b=[],x=A/r,C=x*(t-e)+e;for(let D=0;D<=s;D++){let F=D/s,I=F*l+a,P=Math.sin(I),U=Math.cos(I);T.x=C*P,T.y=-x*n+m,T.z=C*U,d.push(T.x,T.y,T.z),_.set(P,w,U).normalize(),h.push(_.x,_.y,_.z),f.push(F,1-x),b.push(g++)}y.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let x=y[b][A],C=y[b+1][A],D=y[b+1][A+1],F=y[b][A+1];(e>0||b!==0)&&(u.push(x,C,F),S+=3),(t>0||b!==r-1)&&(u.push(C,D,F),S+=3)}c.addGroup(p,S,0),p+=S}function v(_){let T=g,S=new Me,w=new O,A=0,b=_===!0?e:t,x=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*x,0),h.push(0,x,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let I=D/s*l+a,P=Math.cos(I),U=Math.sin(I);w.x=b*U,w.y=m*x,w.z=b*P,d.push(w.x,w.y,w.z),h.push(0,x,0),S.x=P*.5+.5,S.y=U*.5*x+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){let F=T+D,I=C+D;_===!0?u.push(I,I+1,F):u.push(I+1,I,F),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xo=class i extends en{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yo=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new O,_=new O,T=new O;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],_),f(t[S+2],T),l(v,_,T,M)}function l(M,v,_,T){let S=T+1,w=[];for(let A=0;A<=S;A++){w[A]=[];let b=M.clone().lerp(_,A/S),x=v.clone().lerp(_,A/S),C=S-A;for(let D=0;D<=C;D++)D===0&&A===S?w[A][D]=b:w[A][D]=b.clone().lerp(x,D/C)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let x=Math.floor(b/2);b%2===0?(h(w[A][x+1]),h(w[A+1][x]),h(w[A][x])):(h(w[A][x+1]),h(w[A+1][x+1]),h(w[A+1][x]))}}function c(M){let v=new O;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let M=new O;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(_,1-T)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let v=o[M+0],_=o[M+2],T=o[M+4],S=Math.max(v,_,T),w=Math.min(v,_,T);S>.9&&w<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,v){let _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let M=new O,v=new O,_=new O,T=new O,S=new Me,w=new Me,A=new Me;for(let b=0,x=0;b<r.length;b+=9,x+=6){M.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),S.set(o[x+0],o[x+1]),w.set(o[x+2],o[x+3]),A.set(o[x+4],o[x+5]),T.copy(M).add(v).add(_).divideScalar(3);let C=m(T);y(S,x+0,M,C),y(w,x+2,v,C),y(A,x+4,_,C)}}function y(M,v,_,T){T<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},kr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ol=new O,Lh=new mu,Dh=new mu,Uh=new mu,Tl=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ol.subVectors(s[0],s[1]).add(s[0]),c=ol);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ol.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ol),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Lh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,y,m),Dh.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,y,m),Uh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Lh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Dh.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Uh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Lh.calc(l),Dh.calc(l),Uh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function cg(i,e){let t=1-i;return t*t*e}function hg(i,e){return 2*(1-i)*i*e}function ug(i,e){return i*i*e}function Ro(i,e,t,n){return cg(i,e)+hg(i,t)+ug(i,n)}function dg(i,e){let t=1-i;return t*t*t*e}function fg(i,e){let t=1-i;return 3*t*t*i*e}function pg(i,e){return 3*(1-i)*i*i*e}function mg(i,e){return i*i*i*e}function Io(i,e,t,n,s){return dg(i,e)+fg(i,t)+pg(i,n)+mg(i,s)}var $o=class extends kn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends kn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y),Io(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends kn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends kn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends kn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(e,s.x,r.x,o.x),Ro(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends kn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(e,s.x,r.x,o.x),Ro(e,s.y,r.y,o.y),Ro(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(rf(a,l.x,c.x,u.x,d.x),rf(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Gh=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Tl,CubicBezierCurve:$o,CubicBezierCurve3:El,EllipseCurve:kr,LineCurve:Zo,LineCurve3:Al,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Cl,SplineCurve:Jo}),Rl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Gh[s.type]().fromJSON(s))}return this}},jo=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zo(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ko(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new $o(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new kr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zr=class extends jo{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jo().fromJSON(s))}return this}};function gg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=cp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Mg(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,d=-1/0;for(let h=t;h<s;h+=t){let f=i[h],g=i[h+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Qo(r,o,t,a,l,c,0),o}function cp(i,e,t,n,s){let r;if(s===Lg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=of(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=of(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(ta(r),r=r.next),r}function Hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Eg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?xg(i,n,s,r):_g(i)){e.push(l.i,i.i,c.i),ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=yg(Hs(i),e),Qo(i,e,t,n,s,r,2)):o===2&&vg(i,e,t,n,s,r):Qo(Hs(i),e,t,n,s,r,1);break}}}function _g(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Eo(s,a,r,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),g=Math.min(u,d,h),y=Math.max(a,l,c),m=Math.max(u,d,h),p=Wh(f,g,e,t,n),M=Wh(y,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Eo(a,u,l,d,c,h,v.x,v.y)&&Nt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Eo(a,u,l,d,c,h,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Eo(a,u,l,d,c,h,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Eo(a,u,l,d,c,h,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function yg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Vr(n,s)&&up(n,t,t.next,s)&&ea(n,s)&&ea(s,n)&&(e.push(n.i,t.i,s.i),ta(t),ta(t.next),t=i=s),t=t.next}while(t!==i);return Hs(t)}function vg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rg(o,a)){let l=dp(o,a);o=Hs(o,o.next),l=Hs(l,l.next),Qo(o,e,t,n,s,r,0),Qo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Mg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=cp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cg(c))}s.sort(bg);for(let r=0;r<s.length;r++)t=Sg(s[r],t);return t}function bg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Sg(i,e){let t=wg(i,e);if(!t)return e;let n=dp(t,i);return Hs(n,n.next),Hs(t,t.next)}function wg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,t))return t;do{if(Vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&hp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ea(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Tg(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Tg(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Eg(i,e,t,n){let s=i;do s.z===0&&(s.z=Wh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ag(s)}function Ag(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Wh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Cg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Eo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&hp(i,e,t,n,s,r,o,a)}function Rg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ig(i,e)&&(ea(i,e)&&ea(e,i)&&Pg(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Vr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vr(i,e){return i.x===e.x&&i.y===e.y}function up(i,e,t,n){let s=ll(Nt(i,e,t)),r=ll(Nt(i,e,n)),o=ll(Nt(t,n,i)),a=ll(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&al(i,t,e)||r===0&&al(i,n,e)||o===0&&al(t,i,n)||a===0&&al(t,e,n))}function al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ll(i){return i>0?1:i<0?-1:0}function Ig(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&up(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ea(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Pg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dp(i,e){let t=qh(i.i,i.x,i.y),n=qh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function of(i,e,t,n){let s=qh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xh=class{static triangulate(e,t,n=2){return gg(e,t,n)}},Ns=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];af(e),lf(n,e);let o=e.length;t.forEach(af);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,lf(n,t[l]);let a=Xh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function af(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var na=class i extends St{constructor(e=new zr([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Dg,v,_=!1,T,S,w,A;p&&(v=p.getSpacedPoints(u),_=!0,h=!1,T=p.computeFrenetFrames(u,!1),S=new O,w=new O,A=new O),h||(m=0,f=0,g=0,y=0);let b=a.extractPoints(c),x=b.shape,C=b.holes;if(!Ns.isClockWise(x)){x=x.reverse();for(let le=0,re=C.length;le<re;le++){let X=C[le];Ns.isClockWise(X)&&(C[le]=X.reverse())}}function F(le){let X=10000000000000001e-36,j=le[0];for(let ae=1;ae<=le.length;ae++){let ce=ae%le.length,ye=le[ce],Ke=ye.x-j.x,Ne=ye.y-j.y,L=Ke*Ke+Ne*Ne,E=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(j.x),Math.abs(j.y)),q=X*E*E;if(L<=q){le.splice(ce,1),ae--;continue}j=ye}}F(x),C.forEach(F);let I=C.length,P=x;for(let le=0;le<I;le++){let re=C[le];x=x.concat(re)}function U(le,re,X){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,X)}let z=x.length;function B(le,re,X){let j,ae,ce,ye=le.x-re.x,Ke=le.y-re.y,Ne=X.x-le.x,L=X.y-le.y,E=ye*ye+Ke*Ke,q=ye*L-Ke*Ne;if(Math.abs(q)>Number.EPSILON){let ie=Math.sqrt(E),de=Math.sqrt(Ne*Ne+L*L),oe=re.x-Ke/ie,He=re.y+ye/ie,be=X.x-L/de,Be=X.y+Ne/de,ke=((be-oe)*L-(Be-He)*Ne)/(ye*L-Ke*Ne);j=oe+ye*ke-le.x,ae=He+Ke*ke-le.y;let ge=j*j+ae*ae;if(ge<=2)return new Me(j,ae);ce=Math.sqrt(ge/2)}else{let ie=!1;ye>Number.EPSILON?Ne>Number.EPSILON&&(ie=!0):ye<-Number.EPSILON?Ne<-Number.EPSILON&&(ie=!0):Math.sign(Ke)===Math.sign(L)&&(ie=!0),ie?(j=-Ke,ae=ye,ce=Math.sqrt(E)):(j=ye,ae=Ke,ce=Math.sqrt(E/2))}return new Me(j/ce,ae/ce)}let H=[];for(let le=0,re=P.length,X=re-1,j=le+1;le<re;le++,X++,j++)X===re&&(X=0),j===re&&(j=0),H[le]=B(P[le],P[X],P[j]);let J=[],se,pe=H.concat();for(let le=0,re=I;le<re;le++){let X=C[le];se=[];for(let j=0,ae=X.length,ce=ae-1,ye=j+1;j<ae;j++,ce++,ye++)ce===ae&&(ce=0),ye===ae&&(ye=0),se[j]=B(X[j],X[ce],X[ye]);J.push(se),pe=pe.concat(se)}let ue;if(m===0)ue=Ns.triangulateShape(P,C);else{let le=[],re=[];for(let X=0;X<m;X++){let j=X/m,ae=f*Math.cos(j*Math.PI/2),ce=g*Math.sin(j*Math.PI/2)+y;for(let ye=0,Ke=P.length;ye<Ke;ye++){let Ne=U(P[ye],H[ye],ce);De(Ne.x,Ne.y,-ae),j===0&&le.push(Ne)}for(let ye=0,Ke=I;ye<Ke;ye++){let Ne=C[ye];se=J[ye];let L=[];for(let E=0,q=Ne.length;E<q;E++){let ie=U(Ne[E],se[E],ce);De(ie.x,ie.y,-ae),j===0&&L.push(ie)}j===0&&re.push(L)}}ue=Ns.triangulateShape(le,re)}let me=ue.length,Ce=g+y;for(let le=0;le<z;le++){let re=h?U(x[le],pe[le],Ce):x[le];_?(w.copy(T.normals[0]).multiplyScalar(re.x),S.copy(T.binormals[0]).multiplyScalar(re.y),A.copy(v[0]).add(w).add(S),De(A.x,A.y,A.z)):De(re.x,re.y,0)}for(let le=1;le<=u;le++)for(let re=0;re<z;re++){let X=h?U(x[re],pe[re],Ce):x[re];_?(w.copy(T.normals[le]).multiplyScalar(X.x),S.copy(T.binormals[le]).multiplyScalar(X.y),A.copy(v[le]).add(w).add(S),De(A.x,A.y,A.z)):De(X.x,X.y,d/u*le)}for(let le=m-1;le>=0;le--){let re=le/m,X=f*Math.cos(re*Math.PI/2),j=g*Math.sin(re*Math.PI/2)+y;for(let ae=0,ce=P.length;ae<ce;ae++){let ye=U(P[ae],H[ae],j);De(ye.x,ye.y,d+X)}for(let ae=0,ce=C.length;ae<ce;ae++){let ye=C[ae];se=J[ae];for(let Ke=0,Ne=ye.length;Ke<Ne;Ke++){let L=U(ye[Ke],se[Ke],j);_?De(L.x,L.y+v[u-1].y,v[u-1].x+X):De(L.x,L.y,d+X)}}}te(),ne();function te(){let le=s.length/3;if(h){let re=0,X=z*re;for(let j=0;j<me;j++){let ae=ue[j];Z(ae[2]+X,ae[1]+X,ae[0]+X)}re=u+m*2,X=z*re;for(let j=0;j<me;j++){let ae=ue[j];Z(ae[0]+X,ae[1]+X,ae[2]+X)}}else{for(let re=0;re<me;re++){let X=ue[re];Z(X[2],X[1],X[0])}for(let re=0;re<me;re++){let X=ue[re];Z(X[0]+z*u,X[1]+z*u,X[2]+z*u)}}n.addGroup(le,s.length/3-le,0)}function ne(){let le=s.length/3,re=0;Ee(P,re),re+=P.length;for(let X=0,j=C.length;X<j;X++){let ae=C[X];Ee(ae,re),re+=ae.length}n.addGroup(le,s.length/3-le,1)}function Ee(le,re){let X=le.length;for(;--X>=0;){let j=X,ae=X-1;ae<0&&(ae=le.length-1);for(let ce=0,ye=u+m*2;ce<ye;ce++){let Ke=z*ce,Ne=z*(ce+1),L=re+j+Ke,E=re+ae+Ke,q=re+ae+Ne,ie=re+j+Ne;Se(L,E,q,ie)}}}function De(le,re,X){l.push(le),l.push(re),l.push(X)}function Z(le,re,X){qe(le),qe(re),qe(X);let j=s.length/3,ae=M.generateTopUV(n,s,j-3,j-2,j-1);N(ae[0]),N(ae[1]),N(ae[2])}function Se(le,re,X,j){qe(le),qe(re),qe(j),qe(re),qe(X),qe(j);let ae=s.length/3,ce=M.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);N(ce[0]),N(ce[1]),N(ce[3]),N(ce[1]),N(ce[2]),N(ce[3])}function qe(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function N(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ug(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gh[s.type]().fromJSON(s)),new i(n,e.options)}},Dg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-d),new Me(h,1-g),new Me(y,1-p)]:[new Me(a,1-l),new Me(u,1-d),new Me(f,1-g),new Me(m,1-p)]}};function Ug(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ia=class i extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zn=class i extends Yo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Oi=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let M=p*h-o;for(let v=0;v<c;v++){let _=v*d-r;g.push(_,-M,0),y.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+c*p,_=M+c*(p+1),T=M+1+c*(p+1),S=M+1+c*p;f.push(v,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gs=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new O,g=new Me;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let M=p+m,v=M,_=M+n+1,T=M+n+2,S=M+1;a.push(v,_,S),a.push(_,T,S)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var hi=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new O,d=new O,h=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(y,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vn=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Il=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function cf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function fp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ll=class extends Ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kh:r=e,a=2*t-n;break;case zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:o=e,l=2*n-t;break;case zh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,M=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,v=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+M*o[c+T]+v*o[l+T]+_*o[d+T];return r}},Dl=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Ul=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cl(t,this.TimeBufferType),this.values=cl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cl(e.times,Array),values:cl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Po:t=this.InterpolantFactoryMethodDiscrete;break;case gl:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ng(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=gl;var Bi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Po;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var qs=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="number";var Nl=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)un.slerpFlat(r,0,o,c-a,o,c,l);return r}},ki=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};ki.prototype.ValueTypeName="quaternion";ki.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Rn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Po;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Xs.prototype.ValueTypeName="vector";var ra=class{constructor(e="",t=-1,n=[],s=Yf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Bg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Fg(l);l=cf(l,1,u),c=cf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new qs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,f,g,y){if(f.length!==0){let m=[],p=[];fp(f,m,p,g),m.length!==0&&y.push(new d(h,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let y=0;y<h[g].morphTargets.length;y++)f[h[g].morphTargets[y]]=-1;for(let y in f){let m=[],p=[];for(let M=0;M!==h[g].morphTargets.length;++M){let v=h[g];m.push(v.time),p.push(v.morphTarget===y?1:0)}s.push(new qs(".morphTargetInfluence["+y+"]",m,p))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n(Xs,f+".position",h,"pos",s),n(ki,f+".quaternion",h,"rot",s),n(Xs,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Og(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qs;case"vector":case"vector2":case"vector3":case"vector4":return Xs;case"color":return sa;case"quaternion":return ki;case"bool":case"boolean":return Bi;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Og(i.type);if(i.times===void 0){let t=[],n=[];fp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ul={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pp=new Fl,Hr=class{constructor(e){this.manager=e!==void 0?e:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,Ol=class extends Hr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ul.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Cr.get(o);d===void 0&&(d=[],Cr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Lr("img");function l(){u(),t&&t(this);let d=Cr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),ul.remove(`image:${e}`);let h=Cr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ul.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var oa=class extends Hr{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new Ol(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Gr=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},aa=class extends Gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nh=new lt,hf=new O,uf=new O,Bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var df=new lt,To=new O,Fh=new O,Yh=class extends Bl{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),To.setFromMatrixPosition(e.matrixWorld),n.position.copy(To),Fh.copy(n.position),Fh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fh),n.updateMatrixWorld(),s.makeTranslation(-To.x,-To.y,-To.z),df.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(df,n.coordinateSystem,n.reversedDepth)}},Vi=class extends Gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},la=class extends Oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$h=class extends Bl{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var kl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gu="\\[\\]\\.:\\/",kg=new RegExp("["+gu+"]","g"),_u="[^"+gu+"]",zg="[^"+gu.replace("\\.","")+"]",Vg=/((?:WC+[\/:])*)/.source.replace("WC",_u),Hg=/(WCOD+)?/.source.replace("WCOD",zg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),qg=new RegExp("^"+Vg+Hg+Gg+Wg+"$"),Xg=["material","materials","bones","map"],Zh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){let t=qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Zh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var ff=new lt,ca=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(e,t=!0,n=[]){return Kh(e,this,n,t),n.sort(pf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Kh(e[s],this,n,t);return n.sort(pf),n}};function pf(i,e){return i.distance-e.distance}function Kh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Kh(r[o],e,t,!0)}}var ha=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function xu(i,e,t,n){let s=Yg(n);switch(t){case ou:return i*e;case Ql:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case lu:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case au:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wc:case Tc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ac:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yg(i){switch(i){case ui:case nu:return{byteLength:1,components:1};case Wr:case iu:case qr:return{byteLength:2,components:1};case Jl:case jl:return{byteLength:2,components:4};case us:case Kl:case jn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,v1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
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
#endif`,$1=`struct PhysicalMaterial {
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
}`,Z1=`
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r_=`#if defined( USE_POINTS_UV )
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
#endif`,o_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,d_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x_=`#ifdef USE_NORMALMAP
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
#endif`,y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,k_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K_=`uniform sampler2D t2D;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,bx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Tx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Kg,alphahash_pars_fragment:Jg,alphamap_fragment:jg,alphamap_pars_fragment:Qg,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:h1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:d1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:_1,color_vertex:x1,common:y1,cube_uv_reflection_fragment:v1,defaultnormal_vertex:M1,displacementmap_pars_vertex:b1,displacementmap_vertex:S1,emissivemap_fragment:w1,emissivemap_pars_fragment:T1,colorspace_fragment:E1,colorspace_pars_fragment:A1,envmap_fragment:C1,envmap_common_pars_fragment:R1,envmap_pars_fragment:I1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:H1,envmap_vertex:L1,fog_vertex:D1,fog_pars_vertex:U1,fog_fragment:N1,fog_pars_fragment:F1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:z1,lights_pars_begin:V1,lights_toon_fragment:G1,lights_toon_pars_fragment:W1,lights_phong_fragment:q1,lights_phong_pars_fragment:X1,lights_physical_fragment:Y1,lights_physical_pars_fragment:$1,lights_fragment_begin:Z1,lights_fragment_maps:K1,lights_fragment_end:J1,logdepthbuf_fragment:j1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:e_,logdepthbuf_vertex:t_,map_fragment:n_,map_pars_fragment:i_,map_particle_fragment:s_,map_particle_pars_fragment:r_,metalnessmap_fragment:o_,metalnessmap_pars_fragment:a_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:h_,morphtarget_pars_vertex:u_,morphtarget_vertex:d_,normal_fragment_begin:f_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:__,normalmap_pars_fragment:x_,clearcoat_normal_fragment_begin:y_,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:M_,iridescence_pars_fragment:b_,opaque_fragment:S_,packing:w_,premultiplied_alpha_fragment:T_,project_vertex:E_,dithering_fragment:A_,dithering_pars_fragment:C_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:I_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:L_,shadowmap_vertex:D_,shadowmask_pars_fragment:U_,skinbase_vertex:N_,skinning_pars_vertex:F_,skinning_vertex:O_,skinnormal_vertex:B_,specularmap_fragment:k_,specularmap_pars_fragment:z_,tonemapping_fragment:V_,tonemapping_pars_fragment:H_,transmission_fragment:G_,transmission_pars_fragment:W_,uv_pars_fragment:q_,uv_pars_vertex:X_,uv_vertex:Y_,worldpos_vertex:$_,background_vert:Z_,background_frag:K_,backgroundCube_vert:J_,backgroundCube_frag:j_,cube_vert:Q_,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:fx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:_x,meshphong_frag:xx,meshphysical_vert:yx,meshphysical_frag:vx,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Sx,points_frag:wx,shadow_vert:Tx,shadow_frag:Ex,sprite_vert:Ax,sprite_frag:Cx},Ie={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},bi={basic:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new nt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:fn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:fn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new nt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:fn([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:fn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:fn([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:fn([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:fn([Ie.common,Ie.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:fn([Ie.lights,Ie.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};bi.physical={uniforms:fn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Pc={r:0,b:0,g:0},Ks=new On,Rx=new lt;function Ix(i,e,t,n,s,r,o){let a=new nt(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function y(v){let _=!1,T=g(v);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===da)?(u===void 0&&(u=new Qe(new Cn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ks.copy(_.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Ks)),u.material.toneMapped=xt.getTransfer(T.colorSpace)!==At,(d!==T||h!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Qe(new Oi(2,2),new ai({name:"BackgroundMaterial",uniforms:Zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=xt.getTransfer(T.colorSpace)!==At,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=T,h=T.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Pc,pu(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:y,addToRenderList:m,dispose:M}}function Px(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(x,C,D,F,I){let P=!1,U=d(F,D,C);r!==U&&(r=U,c(r.object)),P=f(x,F,D,I),P&&g(x,F,D,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,_(x,C,D,F),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function d(x,C,D){let F=D.wireframe===!0,I=n[x.id];I===void 0&&(I={},n[x.id]=I);let P=I[C.id];P===void 0&&(P={},I[C.id]=P);let U=P[F];return U===void 0&&(U=h(l()),P[F]=U),U}function h(x){let C=[],D=[],F=[];for(let I=0;I<t;I++)C[I]=0,D[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,C,D,F){let I=r.attributes,P=C.attributes,U=0,z=D.getAttributes();for(let B in z)if(z[B].location>=0){let J=I[B],se=P[B];if(se===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(se=x.instanceColor)),J===void 0||J.attribute!==se||se&&J.data!==se.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function g(x,C,D,F){let I={},P=C.attributes,U=0,z=D.getAttributes();for(let B in z)if(z[B].location>=0){let J=P[B];J===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(J=x.instanceColor));let se={};se.attribute=J,J&&J.data&&(se.data=J.data),I[B]=se,U++}r.attributes=I,r.attributesNum=U,r.index=F}function y(){let x=r.newAttributes;for(let C=0,D=x.length;C<D;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){let D=r.newAttributes,F=r.enabledAttributes,I=r.attributeDivisors;D[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),I[x]!==C&&(i.vertexAttribDivisor(x,C),I[x]=C)}function M(){let x=r.newAttributes,C=r.enabledAttributes;for(let D=0,F=C.length;D<F;D++)C[D]!==x[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function v(x,C,D,F,I,P,U){U===!0?i.vertexAttribIPointer(x,C,D,I,P):i.vertexAttribPointer(x,C,D,F,I,P)}function _(x,C,D,F){y();let I=F.attributes,P=D.getAttributes(),U=C.defaultAttributeValues;for(let z in P){let B=P[z];if(B.location>=0){let H=I[z];if(H===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(H=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(H=x.instanceColor)),H!==void 0){let J=H.normalized,se=H.itemSize,pe=e.get(H);if(pe===void 0)continue;let ue=pe.buffer,me=pe.type,Ce=pe.bytesPerElement,te=me===i.INT||me===i.UNSIGNED_INT||H.gpuType===Kl;if(H.isInterleavedBufferAttribute){let ne=H.data,Ee=ne.stride,De=H.offset;if(ne.isInstancedInterleavedBuffer){for(let Z=0;Z<B.locationSize;Z++)p(B.location+Z,ne.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Z=0;Z<B.locationSize;Z++)m(B.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Z=0;Z<B.locationSize;Z++)v(B.location+Z,se/B.locationSize,me,J,Ee*Ce,(De+se/B.locationSize*Z)*Ce,te)}else{if(H.isInstancedBufferAttribute){for(let ne=0;ne<B.locationSize;ne++)p(B.location+ne,H.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ne=0;ne<B.locationSize;ne++)m(B.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ne=0;ne<B.locationSize;ne++)v(B.location+ne,se/B.locationSize,me,J,se*Ce,se/B.locationSize*ne*Ce,te)}}else if(U!==void 0){let J=U[z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(B.location,J);break;case 3:i.vertexAttrib3fv(B.location,J);break;case 4:i.vertexAttrib4fv(B.location,J);break;default:i.vertexAttrib1fv(B.location,J)}}}}M()}function T(){A();for(let x in n){let C=n[x];for(let D in C){let F=C[D];for(let I in F)u(F[I].object),delete F[I];delete C[D]}delete n[x]}}function S(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let D in C){let F=C[D];for(let I in F)u(F[I].object),delete F[I];delete C[D]}delete n[x.id]}function w(x){for(let C in n){let D=n[C];if(D[x.id]===void 0)continue;let F=D[x.id];for(let I in F)u(F[I].object),delete F[I];delete D[x.id]}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Lx(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*h[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Hn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ui&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==jn&&!A)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function Ux(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xi,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,v=M*4,_=p.clippingState||null;l.value=_,_=u(g,h,v,f);for(let T=0;T!==v;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==y;++v,_+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Nx(i){let e=new WeakMap;function t(o,a){return a===Yl?o.mapping=Ys:a===$l&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yl||a===$l)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Zr=4,mp=[.125,.215,.35,.446,.526,.582],Qs=20,yu=new la,gp=new nt,vu=null,Mu=0,bu=0,Su=!1,js=(1+Math.sqrt(5))/2,$r=1/js,_p=[new O(-js,$r,0),new O(js,$r,0),new O(-$r,0,js),new O($r,0,js),new O(0,js,-$r),new O(0,js,$r),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Fx=new O,Uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Fx}=r;vu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),bu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vu,Mu,bu),this._renderer.xr.enabled=Su,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),bu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:qr,format:Hn,colorSpace:Bs,depthBuffer:!1},s=xp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=Bx(r,e,t)}return s}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,yu)}_sceneToCubeUV(e,t,n,s,r){let l=new an(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(gp),d.toneMapping=Wi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let y=new _t({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new Qe(new Cn,y),p=!1,M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,p=!0):(y.color.copy(gp),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;Lc(s,_*T,v>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ys||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Lc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,yu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_p[(s-r-1)%_p.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Qe(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qs-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):Qs;m>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qs}`);let p=[],M=0;for(let w=0;w<Qs;++w){let A=w/y,b=Math.exp(-A*A/2);p.push(b),w===0?M+=b:w<m&&(M+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let _=this._sizeLods[s],T=3*_*(s>v-Zr?s-v+Zr:0),S=4*(this._cubeSize-_);Lc(t,T,S,3*_,2*_),l.setRenderTarget(t),l.render(d,yu)}};function Ox(i){let e=[],t=[],n=[],s=i,r=i-Zr+1+mp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Zr?l=mp[o-i+Zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,y=3,m=2,p=1,M=new Float32Array(y*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,A=S>2?0:-1,b=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];M.set(b,y*g*S),v.set(h,m*g*S);let x=[S,S,S,S,S,S];_.set(x,p*g*S)}let T=new St;T.setAttribute("position",new Lt(M,y)),T.setAttribute("uv",new Lt(v,m)),T.setAttribute("faceIndex",new Lt(_,p)),e.push(T),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xp(i,e,t){let n=new yi(i,e,t);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bx(i,e,t){let n=new Float32Array(Qs),s=new O(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function yp(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function vp(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Du(){return`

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
	`}function kx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yl||l===$l,u=l===Ys||l===$s;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Uc(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Uc(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,e,t,n){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let M=f.array;y=f.version;for(let v=0,_=M.length;v<_;v+=3){let T=M[v+0],S=M[v+1],w=M[v+2];h.push(T,S,S,w,w,T)}}else if(g!==void 0){let M=g.array;y=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let T=v+0,S=v+1,w=v+2;h.push(T,S,S,w,w,T)}}else return;let m=new(fu(h)?Fo:No)(h,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Hx(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(h,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,y,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*y[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wx(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let _=a.attributes.position.count*v,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*d),w=new Uo(S,_,T,d);w.type=jn,w.needsUpdate=!0;let A=v*4;for(let x=0;x<d;x++){let C=m[x],D=p[x],F=M[x],I=_*T*4*x;for(let P=0;P<C.count;P++){let U=P*A;f===!0&&(s.fromBufferAttribute(C,P),S[I+U+0]=s.x,S[I+U+1]=s.y,S[I+U+2]=s.z,S[I+U+3]=0),g===!0&&(s.fromBufferAttribute(D,P),S[I+U+4]=s.x,S[I+U+5]=s.y,S[I+U+6]=s.z,S[I+U+7]=0),y===!0&&(s.fromBufferAttribute(F,P),S[I+U+8]=s.x,S[I+U+9]=s.y,S[I+U+10]=s.z,S[I+U+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:w,size:new Me(_,T)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function qx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var kp=new dn,Mp=new Wo(1,1),zp=new Uo,Vp=new vl,Hp=new Bo,bp=[],Sp=[],wp=new Float32Array(16),Tp=new Float32Array(9),Ep=new Float32Array(4);function Jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bp[s];if(r===void 0&&(r=new Float32Array(s),bp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Sp[e];t===void 0&&(t=new Int32Array(e),Sp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Ep.set(n),i.uniformMatrix2fv(this.addr,!1,Ep),Zt(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Tp.set(n),i.uniformMatrix3fv(this.addr,!1,Tp),Zt(t,n)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;wp.set(n),i.uniformMatrix4fv(this.addr,!1,wp),Zt(t,n)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mp.compareFunction=hu,r=Mp):r=kp,t.setTexture2D(e||r,s)}function ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vp,s)}function cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hp,s)}function hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zp,s)}function uy(i){switch(i){case 5126:return Xx;case 35664:return Yx;case 35665:return $x;case 35666:return Zx;case 35674:return Kx;case 35675:return Jx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}function dy(i,e){i.uniform1fv(this.addr,e)}function fy(i,e){let t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function py(i,e){let t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function my(i,e){let t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function gy(i,e){let t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _y(i,e){let t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xy(i,e){let t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yy(i,e){i.uniform1iv(this.addr,e)}function vy(i,e){i.uniform2iv(this.addr,e)}function My(i,e){i.uniform3iv(this.addr,e)}function by(i,e){i.uniform4iv(this.addr,e)}function Sy(i,e){i.uniform1uiv(this.addr,e)}function wy(i,e){i.uniform2uiv(this.addr,e)}function Ty(i,e){i.uniform3uiv(this.addr,e)}function Ey(i,e){i.uniform4uiv(this.addr,e)}function Ay(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kp,r[o])}function Cy(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vp,r[o])}function Ry(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hp,r[o])}function Iy(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zp,r[o])}function Py(i){switch(i){case 5126:return dy;case 35664:return fy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return _y;case 35676:return xy;case 5124:case 35670:return yy;case 35667:case 35671:return vy;case 35668:case 35672:return My;case 35669:case 35673:return by;case 5125:return Sy;case 36294:return wy;case 36295:return Ty;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Iy}}var Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uy(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Py(t.type)}},Au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function Ap(i,e){i.seq.push(e),i.map[e.id]=e}function Ly(i,e,t){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),o=wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ap(t,c===void 0?new Tu(a,i,e):new Eu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Au(a),Ap(t,d)),t=d}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ly(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Cp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dy=37297,Uy=0;function Ny(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rp=new ct;function Fy(i){xt._getMatrix(Rp,xt.workingColorSpace,i);let e=`mat3( ${Rp.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Lo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ip(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ny(i.getShaderSource(e),a)}else return r}function Oy(i,e){let t=Fy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function By(i,e){let t;switch(e){case Bf:t="Linear";break;case kf:t="Reinhard";break;case zf:t="Cineon";break;case Vf:t="ACESFilmic";break;case Gf:t="AgX";break;case Wf:t="Neutral";break;case Hf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new O;function ky(){xt.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Vy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ya(i){return i!==""}function Pp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(i){return i.replace(Gy,qy)}var Wy=new Map;function qy(i,e){let t=dt[e];if(t===void 0){let n=Wy.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cu(t)}var Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(i){return i.replace(Xy,Yy)}function Yy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $y(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ua?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_f?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Zy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case $s:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ky(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$s&&(e="ENVMAP_MODE_REFRACTION"),e}function Jy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eu:e="ENVMAP_BLENDING_MULTIPLY";break;case Ff:e="ENVMAP_BLENDING_MIX";break;case Of:e="ENVMAP_BLENDING_ADD";break}return e}function jy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$y(t),c=Zy(t),u=Ky(t),d=Jy(t),h=jy(t),f=zy(t),g=Vy(r),y=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(m=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?By("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Oy("linearToOutputTexel",t.outputColorSpace),ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),o=Cu(o),o=Pp(o,t),o=Lp(o,t),a=Cu(a),a=Pp(a,t),a=Lp(a,t),o=Dp(o),a=Dp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,_=M+p+a,T=Cp(s,s.VERTEX_SHADER,v),S=Cp(s,s.FRAGMENT_SHADER,_);s.attachShader(y,T),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(y)||"",F=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(S)||"",P=D.trim(),U=F.trim(),z=I.trim(),B=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,S);else{let J=Ip(s,T,"vertex"),se=Ip(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+J+`
`+se)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||z==="")&&(H=!1);H&&(C.diagnostics={runnable:B,programLog:P,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(S),A=new Kr(s,y),b=Hy(s,y)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,Dy)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=S,this}var ev=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(i,e,t,n,s,r,o){let a=new Nr,l=new Ru,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,x,C,D,F){let I=D.fog,P=F.geometry,U=b.isMeshStandardMaterial?D.environment:null,z=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),B=z&&z.mapping===da?z.image.height:null,H=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,se=J!==void 0?J.length:0,pe=0;P.morphAttributes.position!==void 0&&(pe=1),P.morphAttributes.normal!==void 0&&(pe=2),P.morphAttributes.color!==void 0&&(pe=3);let ue,me,Ce,te;if(H){let vt=bi[H];ue=vt.vertexShader,me=vt.fragmentShader}else ue=b.vertexShader,me=b.fragmentShader,l.update(b),Ce=l.getVertexShaderID(b),te=l.getFragmentShaderID(b);let ne=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),De=F.isInstancedMesh===!0,Z=F.isBatchedMesh===!0,Se=!!b.map,qe=!!b.matcap,N=!!z,le=!!b.aoMap,re=!!b.lightMap,X=!!b.bumpMap,j=!!b.normalMap,ae=!!b.displacementMap,ce=!!b.emissiveMap,ye=!!b.metalnessMap,Ke=!!b.roughnessMap,Ne=b.anisotropy>0,L=b.clearcoat>0,E=b.dispersion>0,q=b.iridescence>0,ie=b.sheen>0,de=b.transmission>0,oe=Ne&&!!b.anisotropyMap,He=L&&!!b.clearcoatMap,be=L&&!!b.clearcoatNormalMap,Be=L&&!!b.clearcoatRoughnessMap,ke=q&&!!b.iridescenceMap,ge=q&&!!b.iridescenceThicknessMap,Le=ie&&!!b.sheenColorMap,je=ie&&!!b.sheenRoughnessMap,We=!!b.specularMap,Ae=!!b.specularColorMap,at=!!b.specularIntensityMap,k=de&&!!b.transmissionMap,ve=de&&!!b.thicknessMap,we=!!b.gradientMap,Fe=!!b.alphaMap,_e=b.alphaTest>0,he=!!b.alphaHash,ze=!!b.extensions,st=Wi;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(st=i.toneMapping);let Ct={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:ue,fragmentShader:me,defines:b.defines,customVertexShaderID:Ce,customFragmentShaderID:te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Z,batchingColor:Z&&F._colorsTexture!==null,instancing:De,instancingColor:De&&F.instanceColor!==null,instancingMorph:De&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Bs,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:qe,envMap:N,envMapMode:N&&z.mapping,envMapCubeUVHeight:B,aoMap:le,lightMap:re,bumpMap:X,normalMap:j,displacementMap:h&&ae,emissiveMap:ce,normalMapObjectSpace:j&&b.normalMapType===Kf,normalMapTangentSpace:j&&b.normalMapType===cu,metalnessMap:ye,roughnessMap:Ke,anisotropy:Ne,anisotropyMap:oe,clearcoat:L,clearcoatMap:He,clearcoatNormalMap:be,clearcoatRoughnessMap:Be,dispersion:E,iridescence:q,iridescenceMap:ke,iridescenceThicknessMap:ge,sheen:ie,sheenColorMap:Le,sheenRoughnessMap:je,specularMap:We,specularColorMap:Ae,specularIntensityMap:at,transmission:de,transmissionMap:k,thicknessMap:ve,gradientMap:we,opaque:b.transparent===!1&&b.blending===Fs&&b.alphaToCoverage===!1,alphaMap:Fe,alphaTest:_e,alphaHash:he,combine:b.combine,mapUv:Se&&y(b.map.channel),aoMapUv:le&&y(b.aoMap.channel),lightMapUv:re&&y(b.lightMap.channel),bumpMapUv:X&&y(b.bumpMap.channel),normalMapUv:j&&y(b.normalMap.channel),displacementMapUv:ae&&y(b.displacementMap.channel),emissiveMapUv:ce&&y(b.emissiveMap.channel),metalnessMapUv:ye&&y(b.metalnessMap.channel),roughnessMapUv:Ke&&y(b.roughnessMap.channel),anisotropyMapUv:oe&&y(b.anisotropyMap.channel),clearcoatMapUv:He&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:be&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:je&&y(b.sheenRoughnessMap.channel),specularMapUv:We&&y(b.specularMap.channel),specularColorMapUv:Ae&&y(b.specularColorMap.channel),specularIntensityMapUv:at&&y(b.specularIntensityMap.channel),transmissionMapUv:k&&y(b.transmissionMap.channel),thicknessMapUv:ve&&y(b.thicknessMap.channel),alphaMapUv:Fe&&y(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(j||Ne),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Se||Fe),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:F.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:pe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===At,decodeVideoTextureEmissive:ce&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vt,flipSided:b.side===Yt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(b){let x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)x.push(C),x.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(M(x,b),v(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function M(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function v(b,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let x=g[b.type],C;if(x){let D=bi[x];C=ap.clone(D.uniforms)}else C=b.uniforms;return C}function T(b,x){let C;for(let D=0,F=u.length;D<F;D++){let I=u[D];if(I.cacheKey===x){C=I,++C.usedTimes;break}}return C===void 0&&(C=new Qy(i,x,b,r),u.push(C)),C}function S(b){if(--b.usedTimes===0){let x=u.indexOf(b);u[x]=u[u.length-1],u.pop(),b.destroy()}}function w(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:A}}function nv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,h,f,g,y,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function a(d,h,f,g,y,m){let p=o(d,h,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,h,f,g,y,m){let p=o(d,h,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||iv),n.length>1&&n.sort(h||Np),s.length>1&&s.sort(h||Np)}function u(){for(let d=e,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function sv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Fp,i.set(n,[o])):s>=r.length?(o=new Fp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new nt};break;case"SpotLight":t={position:new O,direction:new O,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var av=0;function lv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cv(i){let e=new rv,t=ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new lt,o=new lt;function a(c){let u=0,d=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,M=0,v=0,_=0,T=0,S=0,w=0;c.sort(lv);for(let b=0,x=c.length;b<x;b++){let C=c[b],D=C.color,F=C.intensity,I=C.distance,P=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*F,d+=D.g*F,h+=D.b*F;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],F);w++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,B=t.get(C);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=U,f++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(D).multiplyScalar(F),U.distance=I,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[y]=U;let z=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,z.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[y]=z.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=P,_++}y++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(D).multiplyScalar(F),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let z=C.shadow,B=t.get(C);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=U,g++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(F),U.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,A.directionalLength=f,A.pointLength=g,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=w,n.version=av++)}function l(c,u){let d=0,h=0,f=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Op(i){let e=new cv(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Op(i),e.set(s,[a])):r>=o.length?(a=new Op(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function fv(i,e,t){let n=new Br,s=new Me,r=new Me,o=new Mt,a=new Il({depthPacking:Zf}),l=new Pl,c={},u=t.maxTextureSize,d={[Ui]:Yt,[Yt]:Ui,[Vt]:Vt},h=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let p=this.type;this.render=function(S,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Gi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==Mi&&this.type===Mi,I=p===Mi&&this.type!==Mi;for(let P=0,U=S.length;P<U;P++){let z=S[P],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let H=B.getFrameExtents();if(s.multiply(H),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,B.mapSize.y=r.y)),B.map===null||F===!0||I===!0){let se=this.type!==Mi?{minFilter:An,magFilter:An}:{};B.map!==null&&B.map.dispose(),B.map=new yi(s.x,s.y,se),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let J=B.getViewportCount();for(let se=0;se<J;se++){let pe=B.getViewport(se);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),D.viewport(o),B.updateMatrices(z,se),n=B.getFrustum(),_(w,A,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Mi&&M(B,A),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,x,C)};function M(S,w){let A=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new yi(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,A,h,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,A,f,y,null)}function v(S,w,A,b){let x=null,C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)x=C;else if(x=A.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let D=x.uuid,F=w.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let P=I[F];P===void 0&&(P=x.clone(),I[F]=P,w.addEventListener("dispose",T)),x=P}if(x.visible=w.visible,x.wireframe=w.wireframe,b===Mi?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:d[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let D=i.properties.get(x);D.light=A}return x}function _(S,w,A,b,x){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Mi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let F=e.update(S),I=S.material;if(Array.isArray(I)){let P=F.groups;for(let U=0,z=P.length;U<z;U++){let B=P[U],H=I[B.materialIndex];if(H&&H.visible){let J=v(S,H,b,x);S.onBeforeShadow(i,S,w,A,F,J,B),i.renderBufferDirect(A,null,F,J,S,B),S.onAfterShadow(i,S,w,A,F,J,B)}}}else if(I.visible){let P=v(S,I,b,x);S.onBeforeShadow(i,S,w,A,F,P,null),i.renderBufferDirect(A,null,F,P,S,null),S.onAfterShadow(i,S,w,A,F,P,null)}}let D=S.children;for(let F=0,I=D.length;F<I;F++)_(D[F],w,A,b,x)}function T(S){S.target.removeEventListener("dispose",T);for(let A in c){let b=c[A],x=S.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}var pv={[zl]:Vl,[Hl]:ql,[Gl]:Xl,[Os]:Wl,[Vl]:zl,[ql]:Hl,[Xl]:Gl,[Wl]:Os};function mv(i,e){function t(){let k=!1,ve=new Mt,we=null,Fe=new Mt(0,0,0,0);return{setMask:function(_e){we!==_e&&!k&&(i.colorMask(_e,_e,_e,_e),we=_e)},setLocked:function(_e){k=_e},setClear:function(_e,he,ze,st,Ct){Ct===!0&&(_e*=st,he*=st,ze*=st),ve.set(_e,he,ze,st),Fe.equals(ve)===!1&&(i.clearColor(_e,he,ze,st),Fe.copy(ve))},reset:function(){k=!1,we=null,Fe.set(-1,0,0,0)}}}function n(){let k=!1,ve=!1,we=null,Fe=null,_e=null;return{setReversed:function(he){if(ve!==he){let ze=e.get("EXT_clip_control");he?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ve=he;let st=_e;_e=null,this.setClear(st)}},getReversed:function(){return ve},setTest:function(he){he?ne(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(he){we!==he&&!k&&(i.depthMask(he),we=he)},setFunc:function(he){if(ve&&(he=pv[he]),Fe!==he){switch(he){case zl:i.depthFunc(i.NEVER);break;case Vl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Gl:i.depthFunc(i.EQUAL);break;case Wl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=he}},setLocked:function(he){k=he},setClear:function(he){_e!==he&&(ve&&(he=1-he),i.clearDepth(he),_e=he)},reset:function(){k=!1,we=null,Fe=null,_e=null,ve=!1}}}function s(){let k=!1,ve=null,we=null,Fe=null,_e=null,he=null,ze=null,st=null,Ct=null;return{setTest:function(vt){k||(vt?ne(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(vt){ve!==vt&&!k&&(i.stencilMask(vt),ve=vt)},setFunc:function(vt,K,rn){(we!==vt||Fe!==K||_e!==rn)&&(i.stencilFunc(vt,K,rn),we=vt,Fe=K,_e=rn)},setOp:function(vt,K,rn){(he!==vt||ze!==K||st!==rn)&&(i.stencilOp(vt,K,rn),he=vt,ze=K,st=rn)},setLocked:function(vt){k=vt},setClear:function(vt){Ct!==vt&&(i.clearStencil(vt),Ct=vt)},reset:function(){k=!1,ve=null,we=null,Fe=null,_e=null,he=null,ze=null,st=null,Ct=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,M=null,v=null,_=null,T=null,S=null,w=new nt(0,0,0),A=0,b=!1,x=null,C=null,D=null,F=null,I=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=z>=2);let H=null,J={},se=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ue=new Mt().fromArray(se),me=new Mt().fromArray(pe);function Ce(k,ve,we,Fe){let _e=new Uint8Array(4),he=i.createTexture();i.bindTexture(k,he),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<we;ze++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ve+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return he}let te={};te[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Os),X(!1),j(Jh),ne(i.CULL_FACE),le(Gi);function ne(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Ee(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function De(k,ve){return d[k]!==ve?(i.bindFramebuffer(k,ve),d[k]=ve,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ve),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Z(k,ve){let we=f,Fe=!1;if(k){we=h.get(ve),we===void 0&&(we=[],h.set(ve,we));let _e=k.textures;if(we.length!==_e.length||we[0]!==i.COLOR_ATTACHMENT0){for(let he=0,ze=_e.length;he<ze;he++)we[he]=i.COLOR_ATTACHMENT0+he;we.length=_e.length,Fe=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(we)}function Se(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let qe={[ls]:i.FUNC_ADD,[yf]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};qe[Mf]=i.MIN,qe[bf]=i.MAX;let N={[Sf]:i.ZERO,[wf]:i.ONE,[Tf]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Ef]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[Df]:i.ONE_MINUS_CONSTANT_COLOR,[Uf]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function le(k,ve,we,Fe,_e,he,ze,st,Ct,vt){if(k===Gi){y===!0&&(Ee(i.BLEND),y=!1);return}if(y===!1&&(ne(i.BLEND),y=!0),k!==xf){if(k!==m||vt!==b){if((p!==ls||_!==ls)&&(i.blendEquation(i.FUNC_ADD),p=ls,_=ls),vt)switch(k){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,v=null,T=null,S=null,w.set(0,0,0),A=0,m=k,b=vt}return}_e=_e||ve,he=he||we,ze=ze||Fe,(ve!==p||_e!==_)&&(i.blendEquationSeparate(qe[ve],qe[_e]),p=ve,_=_e),(we!==M||Fe!==v||he!==T||ze!==S)&&(i.blendFuncSeparate(N[we],N[Fe],N[he],N[ze]),M=we,v=Fe,T=he,S=ze),(st.equals(w)===!1||Ct!==A)&&(i.blendColor(st.r,st.g,st.b,Ct),w.copy(st),A=Ct),m=k,b=!1}function re(k,ve){k.side===Vt?Ee(i.CULL_FACE):ne(i.CULL_FACE);let we=k.side===Yt;ve&&(we=!we),X(we),k.blending===Fs&&k.transparent===!1?le(Gi):le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Fe=k.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ce(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(k){x!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),x=k)}function j(k){k!==mf?(ne(i.CULL_FACE),k!==C&&(k===Jh?i.cullFace(i.BACK):k===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),C=k}function ae(k){k!==D&&(U&&i.lineWidth(k),D=k)}function ce(k,ve,we){k?(ne(i.POLYGON_OFFSET_FILL),(F!==ve||I!==we)&&(i.polygonOffset(ve,we),F=ve,I=we)):Ee(i.POLYGON_OFFSET_FILL)}function ye(k){k?ne(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Ke(k){k===void 0&&(k=i.TEXTURE0+P-1),H!==k&&(i.activeTexture(k),H=k)}function Ne(k,ve,we){we===void 0&&(H===null?we=i.TEXTURE0+P-1:we=H);let Fe=J[we];Fe===void 0&&(Fe={type:void 0,texture:void 0},J[we]=Fe),(Fe.type!==k||Fe.texture!==ve)&&(H!==we&&(i.activeTexture(we),H=we),i.bindTexture(k,ve||te[k]),Fe.type=k,Fe.texture=ve)}function L(){let k=J[H];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(k){ue.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ue.copy(k))}function je(k){me.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),me.copy(k))}function We(k,ve){let we=c.get(ve);we===void 0&&(we=new WeakMap,c.set(ve,we));let Fe=we.get(k);Fe===void 0&&(Fe=i.getUniformBlockIndex(ve,k.name),we.set(k,Fe))}function Ae(k,ve){let Fe=c.get(ve).get(k);l.get(ve)!==Fe&&(i.uniformBlockBinding(ve,Fe,k.__bindingPointIndex),l.set(ve,Fe))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},H=null,J={},d={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,M=null,v=null,_=null,T=null,S=null,w=new nt(0,0,0),A=0,b=!1,x=null,C=null,D=null,F=null,I=null,ue.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:Ee,bindFramebuffer:De,drawBuffers:Z,useProgram:Se,setBlending:le,setMaterial:re,setFlipSided:X,setCullFace:j,setLineWidth:ae,setPolygonOffset:ce,setScissorTest:ye,activeTexture:Ke,bindTexture:Ne,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:ke,texImage3D:ge,updateUBOMapping:We,uniformBlockBinding:Ae,texStorage2D:be,texStorage3D:Be,texSubImage2D:ie,texSubImage3D:de,compressedTexSubImage2D:oe,compressedTexSubImage3D:He,scissor:Le,viewport:je,reset:at}}function gv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):Lr("canvas")}function y(L,E,q){let ie=1,de=Ne(L);if((de.width>q||de.height>q)&&(ie=q/Math.max(de.width,de.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let oe=Math.floor(ie*de.width),He=Math.floor(ie*de.height);d===void 0&&(d=g(oe,He));let be=E?g(oe,He):d;return be.width=oe,be.height=He,be.getContext("2d").drawImage(L,0,0,oe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+oe+"x"+He+")."),be}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,E,q,ie,de=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let oe=E;if(E===i.RED&&(q===i.FLOAT&&(oe=i.R32F),q===i.HALF_FLOAT&&(oe=i.R16F),q===i.UNSIGNED_BYTE&&(oe=i.R8)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.R8UI),q===i.UNSIGNED_SHORT&&(oe=i.R16UI),q===i.UNSIGNED_INT&&(oe=i.R32UI),q===i.BYTE&&(oe=i.R8I),q===i.SHORT&&(oe=i.R16I),q===i.INT&&(oe=i.R32I)),E===i.RG&&(q===i.FLOAT&&(oe=i.RG32F),q===i.HALF_FLOAT&&(oe=i.RG16F),q===i.UNSIGNED_BYTE&&(oe=i.RG8)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RG8UI),q===i.UNSIGNED_SHORT&&(oe=i.RG16UI),q===i.UNSIGNED_INT&&(oe=i.RG32UI),q===i.BYTE&&(oe=i.RG8I),q===i.SHORT&&(oe=i.RG16I),q===i.INT&&(oe=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),q===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),q===i.UNSIGNED_INT&&(oe=i.RGB32UI),q===i.BYTE&&(oe=i.RGB8I),q===i.SHORT&&(oe=i.RGB16I),q===i.INT&&(oe=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),q===i.UNSIGNED_INT&&(oe=i.RGBA32UI),q===i.BYTE&&(oe=i.RGBA8I),q===i.SHORT&&(oe=i.RGBA16I),q===i.INT&&(oe=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),E===i.RGBA){let He=de?Lo:xt.getTransfer(ie);q===i.FLOAT&&(oe=i.RGBA32F),q===i.HALF_FLOAT&&(oe=i.RGBA16F),q===i.UNSIGNED_BYTE&&(oe=He===At?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(L,E){let q;return L?E===null||E===us||E===Xr?q=i.DEPTH24_STENCIL8:E===jn?q=i.DEPTH32F_STENCIL8:E===Wr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===us||E===Xr?q=i.DEPTH_COMPONENT24:E===jn?q=i.DEPTH_COMPONENT32F:E===Wr&&(q=i.DEPTH_COMPONENT16),q}function T(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function S(L){let E=L.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&u.delete(E)}function w(L){let E=L.target;E.removeEventListener("dispose",w),x(E)}function A(L){let E=n.get(L);if(E.__webglInit===void 0)return;let q=L.source,ie=h.get(q);if(ie){let de=ie[E.__cacheKey];de.usedTimes--,de.usedTimes===0&&b(L),Object.keys(ie).length===0&&h.delete(q)}n.remove(L)}function b(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let q=L.source,ie=h.get(q);delete ie[E.__cacheKey],o.memory.textures--}function x(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let de=0;de<E.__webglFramebuffer[ie].length;de++)i.deleteFramebuffer(E.__webglFramebuffer[ie][de]);else i.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[ie]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=L.textures;for(let ie=0,de=q.length;ie<de;ie++){let oe=n.get(q[ie]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(q[ie])}n.remove(L)}let C=0;function D(){C=0}function F(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function I(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function P(L,E){let q=n.get(L);if(L.isVideoTexture&&ye(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ie=L.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(q,L,E);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function U(L,E){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){te(q,L,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function z(L,E){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){te(q,L,E);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function B(L,E){let q=n.get(L);if(L.version>0&&q.__version!==L.version){ne(q,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let H={[pl]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},J={[An]:i.NEAREST,[Xf]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},se={[Jf]:i.NEVER,[ip]:i.ALWAYS,[jf]:i.LESS,[hu]:i.LEQUAL,[Qf]:i.EQUAL,[np]:i.GEQUAL,[ep]:i.GREATER,[tp]:i.NOTEQUAL};function pe(L,E){if(E.type===jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===Zl||E.magFilter===fa||E.magFilter===hs||E.minFilter===Fn||E.minFilter===Zl||E.minFilter===fa||E.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,H[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,H[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,H[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,J[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===An||E.minFilter!==fa&&E.minFilter!==hs||E.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ue(L,E){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",S));let ie=E.source,de=h.get(ie);de===void 0&&(de={},h.set(ie,de));let oe=I(E);if(oe!==L.__cacheKey){de[oe]===void 0&&(de[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),de[oe].usedTimes++;let He=de[L.__cacheKey];He!==void 0&&(de[L.__cacheKey].usedTimes--,He.usedTimes===0&&b(E)),L.__cacheKey=oe,L.__webglTexture=de[oe].texture}return q}function me(L,E,q){return Math.floor(Math.floor(L/q)/E)}function Ce(L,E,q,ie){let oe=L.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,ie,E.data);else{oe.sort((ge,Le)=>ge.start-Le.start);let He=0;for(let ge=1;ge<oe.length;ge++){let Le=oe[He],je=oe[ge],We=Le.start+Le.count,Ae=me(je.start,E.width,4),at=me(Le.start,E.width,4);je.start<=We+1&&Ae===at&&me(je.start+je.count-1,E.width,4)===Ae?Le.count=Math.max(Le.count,je.start+je.count-Le.start):(++He,oe[He]=je)}oe.length=He+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ge=0,Le=oe.length;ge<Le;ge++){let je=oe[ge],We=Math.floor(je.start/4),Ae=Math.ceil(je.count/4),at=We%E.width,k=Math.floor(We/E.width),ve=Ae,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,at,k,ve,we,q,ie,E.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function te(L,E,q){let ie=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=i.TEXTURE_3D);let de=ue(L,E),oe=E.source;t.bindTexture(ie,L.__webglTexture,i.TEXTURE0+q);let He=n.get(oe);if(oe.version!==He.__version||de===!0){t.activeTexture(i.TEXTURE0+q);let be=xt.getPrimaries(xt.workingColorSpace),Be=E.colorSpace===qi?null:xt.getPrimaries(E.colorSpace),ke=E.colorSpace===qi||be===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ge=y(E.image,!1,s.maxTextureSize);ge=Ke(E,ge);let Le=r.convert(E.format,E.colorSpace),je=r.convert(E.type),We=v(E.internalFormat,Le,je,E.colorSpace,E.isVideoTexture);pe(ie,E);let Ae,at=E.mipmaps,k=E.isVideoTexture!==!0,ve=He.__version===void 0||de===!0,we=oe.dataReady,Fe=T(E,ge);if(E.isDepthTexture)We=_(E.format===Yr,E.type),ve&&(k?t.texStorage2D(i.TEXTURE_2D,1,We,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,We,ge.width,ge.height,0,Le,je,null));else if(E.isDataTexture)if(at.length>0){k&&ve&&t.texStorage2D(i.TEXTURE_2D,Fe,We,at[0].width,at[0].height);for(let _e=0,he=at.length;_e<he;_e++)Ae=at[_e],k?we&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Le,je,Ae.data):t.texImage2D(i.TEXTURE_2D,_e,We,Ae.width,Ae.height,0,Le,je,Ae.data);E.generateMipmaps=!1}else k?(ve&&t.texStorage2D(i.TEXTURE_2D,Fe,We,ge.width,ge.height),we&&Ce(E,ge,Le,je)):t.texImage2D(i.TEXTURE_2D,0,We,ge.width,ge.height,0,Le,je,ge.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,We,at[0].width,at[0].height,ge.depth);for(let _e=0,he=at.length;_e<he;_e++)if(Ae=at[_e],E.format!==Hn)if(Le!==null)if(k){if(we)if(E.layerUpdates.size>0){let ze=xu(Ae.width,Ae.height,E.format,E.type);for(let st of E.layerUpdates){let Ct=Ae.data.subarray(st*ze/Ae.data.BYTES_PER_ELEMENT,(st+1)*ze/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,st,Ae.width,Ae.height,1,Le,Ct)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ae.width,Ae.height,ge.depth,Le,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,We,Ae.width,Ae.height,ge.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ae.width,Ae.height,ge.depth,Le,je,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,We,Ae.width,Ae.height,ge.depth,0,Le,je,Ae.data)}else{k&&ve&&t.texStorage2D(i.TEXTURE_2D,Fe,We,at[0].width,at[0].height);for(let _e=0,he=at.length;_e<he;_e++)Ae=at[_e],E.format!==Hn?Le!==null?k?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Le,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,We,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?we&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Le,je,Ae.data):t.texImage2D(i.TEXTURE_2D,_e,We,Ae.width,Ae.height,0,Le,je,Ae.data)}else if(E.isDataArrayTexture)if(k){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,We,ge.width,ge.height,ge.depth),we)if(E.layerUpdates.size>0){let _e=xu(ge.width,ge.height,E.format,E.type);for(let he of E.layerUpdates){let ze=ge.data.subarray(he*_e/ge.data.BYTES_PER_ELEMENT,(he+1)*_e/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ge.width,ge.height,1,Le,je,ze)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Le,je,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,ge.width,ge.height,ge.depth,0,Le,je,ge.data);else if(E.isData3DTexture)k?(ve&&t.texStorage3D(i.TEXTURE_3D,Fe,We,ge.width,ge.height,ge.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Le,je,ge.data)):t.texImage3D(i.TEXTURE_3D,0,We,ge.width,ge.height,ge.depth,0,Le,je,ge.data);else if(E.isFramebufferTexture){if(ve)if(k)t.texStorage2D(i.TEXTURE_2D,Fe,We,ge.width,ge.height);else{let _e=ge.width,he=ge.height;for(let ze=0;ze<Fe;ze++)t.texImage2D(i.TEXTURE_2D,ze,We,_e,he,0,Le,je,null),_e>>=1,he>>=1}}else if(at.length>0){if(k&&ve){let _e=Ne(at[0]);t.texStorage2D(i.TEXTURE_2D,Fe,We,_e.width,_e.height)}for(let _e=0,he=at.length;_e<he;_e++)Ae=at[_e],k?we&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Le,je,Ae):t.texImage2D(i.TEXTURE_2D,_e,We,Le,je,Ae);E.generateMipmaps=!1}else if(k){if(ve){let _e=Ne(ge);t.texStorage2D(i.TEXTURE_2D,Fe,We,_e.width,_e.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,je,ge)}else t.texImage2D(i.TEXTURE_2D,0,We,Le,je,ge);m(E)&&p(ie),He.__version=oe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ne(L,E,q){if(E.image.length!==6)return;let ie=ue(L,E),de=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let oe=n.get(de);if(de.version!==oe.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);let He=xt.getPrimaries(xt.workingColorSpace),be=E.colorSpace===qi?null:xt.getPrimaries(E.colorSpace),Be=E.colorSpace===qi||He===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ke=E.isCompressedTexture||E.image[0].isCompressedTexture,ge=E.image[0]&&E.image[0].isDataTexture,Le=[];for(let he=0;he<6;he++)!ke&&!ge?Le[he]=y(E.image[he],!0,s.maxCubemapSize):Le[he]=ge?E.image[he].image:E.image[he],Le[he]=Ke(E,Le[he]);let je=Le[0],We=r.convert(E.format,E.colorSpace),Ae=r.convert(E.type),at=v(E.internalFormat,We,Ae,E.colorSpace),k=E.isVideoTexture!==!0,ve=oe.__version===void 0||ie===!0,we=de.dataReady,Fe=T(E,je);pe(i.TEXTURE_CUBE_MAP,E);let _e;if(ke){k&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,at,je.width,je.height);for(let he=0;he<6;he++){_e=Le[he].mipmaps;for(let ze=0;ze<_e.length;ze++){let st=_e[ze];E.format!==Hn?We!==null?k?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,0,0,st.width,st.height,We,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,at,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,0,0,st.width,st.height,We,Ae,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,at,st.width,st.height,0,We,Ae,st.data)}}}else{if(_e=E.mipmaps,k&&ve){_e.length>0&&Fe++;let he=Ne(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,at,he.width,he.height)}for(let he=0;he<6;he++)if(ge){k?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le[he].width,Le[he].height,We,Ae,Le[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,at,Le[he].width,Le[he].height,0,We,Ae,Le[he].data);for(let ze=0;ze<_e.length;ze++){let Ct=_e[ze].image[he].image;k?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,0,0,Ct.width,Ct.height,We,Ae,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,at,Ct.width,Ct.height,0,We,Ae,Ct.data)}}else{k?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,We,Ae,Le[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,at,We,Ae,Le[he]);for(let ze=0;ze<_e.length;ze++){let st=_e[ze];k?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,0,0,We,Ae,st.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,at,We,Ae,st.image[he])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),oe.__version=de.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ee(L,E,q,ie,de,oe){let He=r.convert(q.format,q.colorSpace),be=r.convert(q.type),Be=v(q.internalFormat,He,be,q.colorSpace),ke=n.get(E),ge=n.get(q);if(ge.__renderTarget=E,!ke.__hasExternalTextures){let Le=Math.max(1,E.width>>oe),je=Math.max(1,E.height>>oe);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,oe,Be,Le,je,E.depth,0,He,be,null):t.texImage2D(de,oe,Be,Le,je,0,He,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ce(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,de,ge.__webglTexture,0,ae(E)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,de,ge.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(L,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let ie=E.depthTexture,de=ie&&ie.isDepthTexture?ie.type:null,oe=_(E.stencilBuffer,de),He=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=ae(E);ce(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,oe,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,oe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,L)}else{let ie=E.textures;for(let de=0;de<ie.length;de++){let oe=ie[de],He=r.convert(oe.format,oe.colorSpace),be=r.convert(oe.type),Be=v(oe.internalFormat,He,be,oe.colorSpace),ke=ae(E);q&&ce(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Be,E.width,E.height):ce(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Be,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Be,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(E.depthTexture);ie.__renderTarget=E,(!ie.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);let de=ie.__webglTexture,oe=ae(E);if(E.depthTexture.format===Ir)ce(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(E.depthTexture.format===Yr)ce(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Se(L){let E=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ie=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){let de=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",de)};ie.addEventListener("dispose",de),E.__depthDisposeCallback=de}E.__boundDepthTexture=ie}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ie=L.texture.mipmaps;ie&&ie.length>0?Z(E.__webglFramebuffer[0],L):Z(E.__webglFramebuffer,L)}else if(q){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=i.createRenderbuffer(),De(E.__webglDepthbuffer[ie],L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,oe)}}else{let ie=L.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),De(E.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(L,E,q){let ie=n.get(L);E!==void 0&&Ee(ie.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Se(L)}function N(L){let E=L.texture,q=n.get(L),ie=n.get(E);L.addEventListener("dispose",w);let de=L.textures,oe=L.isWebGLCubeRenderTarget===!0,He=de.length>1;if(He||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=E.version,o.memory.textures++),oe){q.__webglFramebuffer=[];for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[be]=[];for(let Be=0;Be<E.mipmaps.length;Be++)q.__webglFramebuffer[be][Be]=i.createFramebuffer()}else q.__webglFramebuffer[be]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let be=0;be<E.mipmaps.length;be++)q.__webglFramebuffer[be]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(He)for(let be=0,Be=de.length;be<Be;be++){let ke=n.get(de[be]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ce(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let be=0;be<de.length;be++){let Be=de[be];q.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[be]);let ke=r.convert(Be.format,Be.colorSpace),ge=r.convert(Be.type),Le=v(Be.internalFormat,ke,ge,Be.colorSpace,L.isXRRenderTarget===!0),je=ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Le,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,q.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),De(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),pe(i.TEXTURE_CUBE_MAP,E);for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0)for(let Be=0;Be<E.mipmaps.length;Be++)Ee(q.__webglFramebuffer[be][Be],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be);else Ee(q.__webglFramebuffer[be],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let be=0,Be=de.length;be<Be;be++){let ke=de[be],ge=n.get(ke),Le=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,ge.__webglTexture),pe(Le,ke),Ee(q.__webglFramebuffer,L,ke,i.COLOR_ATTACHMENT0+be,Le,0),m(ke)&&p(Le)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ie.__webglTexture),pe(be,E),E.mipmaps&&E.mipmaps.length>0)for(let Be=0;Be<E.mipmaps.length;Be++)Ee(q.__webglFramebuffer[Be],L,E,i.COLOR_ATTACHMENT0,be,Be);else Ee(q.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,be,0);m(E)&&p(be),t.unbindTexture()}L.depthBuffer&&Se(L)}function le(L){let E=L.textures;for(let q=0,ie=E.length;q<ie;q++){let de=E[q];if(m(de)){let oe=M(L),He=n.get(de).__webglTexture;t.bindTexture(oe,He),p(oe),t.unbindTexture()}}}let re=[],X=[];function j(L){if(L.samples>0){if(ce(L)===!1){let E=L.textures,q=L.width,ie=L.height,de=i.COLOR_BUFFER_BIT,oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(L),be=E.length>1;if(be)for(let ke=0;ke<E.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);let Be=L.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ke=0;ke<E.length;ke++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[ke]);let ge=n.get(E[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,de,i.NEAREST),l===!0&&(re.length=0,X.length=0,re.push(i.COLOR_ATTACHMENT0+ke),L.depthBuffer&&L.resolveDepthBuffer===!1&&(re.push(oe),X.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let ke=0;ke<E.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,He.__webglColorRenderbuffer[ke]);let ge=n.get(E[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ae(L){return Math.min(s.maxSamples,L.samples)}function ce(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ye(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function Ke(L,E){let q=L.colorSpace,ie=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Bs&&q!==qi&&(xt.getTransfer(q)===At?(ie!==Hn||de!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=qe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ce}function _v(i,e){function t(n,s=qi){let r,o=xt.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===au)return i.RGB;if(n===Hn)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Yr)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===lu)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===_a)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===Mc||n===bc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Cc||n===Rc||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:xv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Pu,p={},M=t.getContextAttributes(),v=null,_=null,T=[],S=[],w=new Me,A=null,b=new an;b.viewport=new Mt;let x=new an;x.viewport=new Mt;let C=[b,x],D=new kl,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ne=T[te];return ne===void 0&&(ne=new Fr,T[te]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(te){let ne=T[te];return ne===void 0&&(ne=new Fr,T[te]=ne),ne.getGripSpace()},this.getHand=function(te){let ne=T[te];return ne===void 0&&(ne=new Fr,T[te]=ne),ne.getHandSpace()};function P(te){let ne=S.indexOf(te.inputSource);if(ne===-1)return;let Ee=T[ne];Ee!==void 0&&(Ee.update(te.inputSource,te.frame,c||o),Ee.dispatchEvent({type:te.type,data:te.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let te=0;te<T.length;te++){let ne=S[te];ne!==null&&(S[te]=null,T[te].disconnect(ne))}F=null,I=null,m.reset();for(let te in p)delete p[te];e.setRenderTarget(v),f=null,h=null,d=null,s=null,_=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,De=null,Z=null;M.depth&&(Z=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=M.stencil?Yr:Ir,De=M.stencil?Xr:us);let Se={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new yi(h.textureWidth,h.textureHeight,{format:Hn,type:ui,depthTexture:new Wo(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new yi(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(te){for(let ne=0;ne<te.removed.length;ne++){let Ee=te.removed[ne],De=S.indexOf(Ee);De>=0&&(S[De]=null,T[De].disconnect(Ee))}for(let ne=0;ne<te.added.length;ne++){let Ee=te.added[ne],De=S.indexOf(Ee);if(De===-1){for(let Se=0;Se<T.length;Se++)if(Se>=S.length){S.push(Ee),De=Se;break}else if(S[Se]===null){S[Se]=Ee,De=Se;break}if(De===-1)break}let Z=T[De];Z&&Z.connect(Ee)}}let B=new O,H=new O;function J(te,ne,Ee){B.setFromMatrixPosition(ne.matrixWorld),H.setFromMatrixPosition(Ee.matrixWorld);let De=B.distanceTo(H),Z=ne.projectionMatrix.elements,Se=Ee.projectionMatrix.elements,qe=Z[14]/(Z[10]-1),N=Z[14]/(Z[10]+1),le=(Z[9]+1)/Z[5],re=(Z[9]-1)/Z[5],X=(Z[8]-1)/Z[0],j=(Se[8]+1)/Se[0],ae=qe*X,ce=qe*j,ye=De/(-X+j),Ke=ye*-X;if(ne.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ke),te.translateZ(ye),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Z[10]===-1)te.projectionMatrix.copy(ne.projectionMatrix),te.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ne=qe+ye,L=N+ye,E=ae-Ke,q=ce+(De-Ke),ie=le*N/L*Ne,de=re*N/L*Ne;te.projectionMatrix.makePerspective(E,q,ie,de,Ne,L),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function se(te,ne){ne===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ne.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ne=te.near,Ee=te.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),D.near=x.near=b.near=ne,D.far=x.far=b.far=Ee,(F!==D.near||I!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,I=D.far),D.layers.mask=te.layers.mask|6,b.layers.mask=D.layers.mask&3,x.layers.mask=D.layers.mask&5;let De=te.parent,Z=D.cameras;se(D,De);for(let Se=0;Se<Z.length;Se++)se(Z[Se],De);Z.length===2?J(D,b,x):D.projectionMatrix.copy(b.projectionMatrix),pe(te,D,De)};function pe(te,ne,Ee){Ee===null?te.matrix.copy(ne.matrixWorld):(te.matrix.copy(Ee.matrixWorld),te.matrix.invert(),te.matrix.multiply(ne.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ne.projectionMatrix),te.projectionMatrixInverse.copy(ne.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Pr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(te){return p[te]};let ue=null;function me(te,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){let Ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let De=!1;Ee.length!==D.cameras.length&&(D.cameras.length=0,De=!0);for(let N=0;N<Ee.length;N++){let le=Ee[N],re=null;if(f!==null)re=f.getViewport(le);else{let j=d.getViewSubImage(h,le);re=j.viewport,N===0&&(e.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(_))}let X=C[N];X===void 0&&(X=new an,X.layers.enable(N),X.viewport=new Mt,C[N]=X),X.matrix.fromArray(le.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(le.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(re.x,re.y,re.width,re.height),N===0&&(D.matrix.copy(X.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),De===!0&&D.cameras.push(X)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let N=d.getDepthInformation(Ee[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Z&&Z.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let N=0;N<Ee.length;N++){let le=Ee[N].camera;if(le){let re=p[le];re||(re=new qo,p[le]=re);let X=d.getCameraImage(le);re.sourceTexture=X}}}}for(let Ee=0;Ee<T.length;Ee++){let De=S[Ee],Z=T[Ee];De!==null&&Z!==void 0&&Z.update(De,ne,c||o)}ue&&ue(te,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ce=new Bp;Ce.setAnimationLoop(me),this.setAnimationLoop=function(te){ue=te},this.dispose=function(){}}},Js=new On,vv=new lt;function Mv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Js.copy(_),Js.x*=-1,Js.y*=-1,Js.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(Js)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let _=v.program;n.uniformBlockBinding(M,_)}function c(M,v){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(M,T);let S=e.render.frame;r[M.id]!==S&&(h(M),r[M.id]=S)}function u(M){let v=d();M.__bindingPointIndex=v;let _=i.createBuffer(),T=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let v=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,w=_.length;S<w;S++){let A=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,x=A.length;b<x;b++){let C=A[b];if(f(C,S,b,T)===!0){let D=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],I=0;for(let P=0;P<F.length;P++){let U=F[P],z=y(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+I,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,T){let S=M.value,w=v+"_"+_;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let A=T[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(M){let v=M.uniforms,_=0,T=16;for(let w=0,A=v.length;w<A;w++){let b=Array.isArray(v[w])?v[w]:[v[w]];for(let x=0,C=b.length;x<C;x++){let D=b[x],F=Array.isArray(D.value)?D.value:[D.value];for(let I=0,P=F.length;I<P;I++){let U=F[I],z=y(U),B=_%T,H=B%z.boundary,J=B+H;_+=H,J!==0&&T-J<z.storage&&(_+=T-J),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=z.storage}}}let S=_%T;return S>0&&(_+=T-S),M.__size=_,M.__cache={},this}function y(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Nc=class{constructor(e={}){let{canvas:t=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Pt;let S=0,w=0,A=null,b=-1,x=null,C=new Mt,D=new Mt,F=null,I=new nt(0),P=0,U=t.width,z=t.height,B=1,H=null,J=null,se=new Mt(0,0,U,z),pe=new Mt(0,0,U,z),ue=!1,me=new Br,Ce=!1,te=!1,ne=new lt,Ee=new O,De=new Mt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function qe(){return A===null?B:1}let N=n;function le(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){let G="webgl2";if(N=le(G,R),N===null)throw le(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,X,j,ae,ce,ye,Ke,Ne,L,E,q,ie,de,oe,He,be,Be,ke,ge,Le,je,We,Ae,at;function k(){re=new zx(N),re.init(),We=new _v(N,re),X=new Dx(N,re,e,We),j=new mv(N,re),X.reversedDepthBuffer&&h&&j.buffers.depth.setReversed(!0),ae=new Gx(N),ce=new nv,ye=new gv(N,re,j,ce,X,We,ae),Ke=new Nx(_),Ne=new kx(_),L=new Zg(N),Ae=new Px(N,L),E=new Vx(N,L,ae,Ae),q=new qx(N,E,L,ae),ge=new Wx(N,X,ye),be=new Ux(ce),ie=new tv(_,Ke,Ne,re,X,Ae,be),de=new Mv(_,ce),oe=new sv,He=new hv(re),ke=new Ix(_,Ke,Ne,j,q,f,l),Be=new fv(_,q,X),at=new bv(N,ae,X,j),Le=new Lx(N,re,ae),je=new Hx(N,re,ae),ae.programs=ie.programs,_.capabilities=X,_.extensions=re,_.properties=ce,_.renderLists=oe,_.shadowMap=Be,_.state=j,_.info=ae}k();let ve=new Lu(_,N);this.xr=ve,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(U,z,!1))},this.getSize=function(R){return R.set(U,z)},this.setSize=function(R,G,Q=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,z=G,t.width=Math.floor(R*B),t.height=Math.floor(G*B),Q===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(U*B,z*B).floor()},this.setDrawingBufferSize=function(R,G,Q){U=R,z=G,B=Q,t.width=Math.floor(R*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(se)},this.setViewport=function(R,G,Q,ee){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,G,Q,ee),j.viewport(C.copy(se).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(pe)},this.setScissor=function(R,G,Q,ee){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,G,Q,ee),j.scissor(D.copy(pe).multiplyScalar(B).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(R){j.setScissorTest(ue=R)},this.setOpaqueSort=function(R){H=R},this.setTransparentSort=function(R){J=R},this.getClearColor=function(R){return R.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,Q=!0){let ee=0;if(R){let W=!1;if(A!==null){let xe=A.texture.format;W=xe===nc||xe===tc||xe===ec}if(W){let xe=A.texture.type,Pe=xe===ui||xe===us||xe===Wr||xe===Xr||xe===Jl||xe===jl,Oe=ke.getClearColor(),Ue=ke.getClearAlpha(),Je=Oe.r,et=Oe.g,Ye=Oe.b;Pe?(g[0]=Je,g[1]=et,g[2]=Ye,g[3]=Ue,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Je,y[1]=et,y[2]=Ye,y[3]=Ue,N.clearBufferiv(N.COLOR,0,y))}else ee|=N.COLOR_BUFFER_BIT}G&&(ee|=N.DEPTH_BUFFER_BIT),Q&&(ee|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ke.dispose(),oe.dispose(),He.dispose(),ce.dispose(),Ke.dispose(),Ne.dispose(),q.dispose(),Ae.dispose(),at.dispose(),ie.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",rn),ve.removeEventListener("sessionend",Tn),Xn.stop()};function we(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=ae.autoReset,G=Be.enabled,Q=Be.autoUpdate,ee=Be.needsUpdate,W=Be.type;k(),ae.autoReset=R,Be.enabled=G,Be.autoUpdate=Q,Be.needsUpdate=ee,Be.type=W}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let G=R.target;G.removeEventListener("dispose",he),ze(G)}function ze(R){st(R),ce.remove(R)}function st(R){let G=ce.get(R).programs;G!==void 0&&(G.forEach(function(Q){ie.releaseProgram(Q)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,Q,ee,W,xe){G===null&&(G=Z);let Pe=W.isMesh&&W.matrixWorld.determinant()<0,Oe=Xe(R,G,Q,ee,W);j.setMaterial(ee,Pe);let Ue=Q.index,Je=1;if(ee.wireframe===!0){if(Ue=E.getWireframeAttribute(Q),Ue===void 0)return;Je=2}let et=Q.drawRange,Ye=Q.attributes.position,ft=et.start*Je,ot=(et.start+et.count)*Je;xe!==null&&(ft=Math.max(ft,xe.start*Je),ot=Math.min(ot,(xe.start+xe.count)*Je)),Ue!==null?(ft=Math.max(ft,0),ot=Math.min(ot,Ue.count)):Ye!=null&&(ft=Math.max(ft,0),ot=Math.min(ot,Ye.count));let V=ot-ft;if(V<0||V===1/0)return;Ae.setup(W,ee,Oe,Q,Ue);let $,Y=Le;if(Ue!==null&&($=L.get(Ue),Y=je,Y.setIndex($)),W.isMesh)ee.wireframe===!0?(j.setLineWidth(ee.wireframeLinewidth*qe()),Y.setMode(N.LINES)):Y.setMode(N.TRIANGLES);else if(W.isLine){let fe=ee.linewidth;fe===void 0&&(fe=1),j.setLineWidth(fe*qe()),W.isLineSegments?Y.setMode(N.LINES):W.isLineLoop?Y.setMode(N.LINE_LOOP):Y.setMode(N.LINE_STRIP)}else W.isPoints?Y.setMode(N.POINTS):W.isSprite&&Y.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Y.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Y.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let fe=W._multiDrawStarts,Re=W._multiDrawCounts,Ve=W._multiDrawCount,zt=Ue?L.get(Ue).bytesPerElement:1,Qn=ce.get(ee).currentProgram.getUniforms();for(let Dn=0;Dn<Ve;Dn++)Qn.setValue(N,"_gl_DrawID",Dn),Y.render(fe[Dn]/zt,Re[Dn])}else if(W.isInstancedMesh)Y.renderInstances(ft,V,W.count);else if(Q.isInstancedBufferGeometry){let fe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Re=Math.min(Q.instanceCount,fe);Y.renderInstances(ft,V,Re)}else Y.render(ft,V)};function Ct(R,G,Q){R.transparent===!0&&R.side===Vt&&R.forceSinglePass===!1?(R.side=Yt,R.needsUpdate=!0,on(R,G,Q),R.side=Ui,R.needsUpdate=!0,on(R,G,Q),R.side=Vt):on(R,G,Q)}this.compile=function(R,G,Q=null){Q===null&&(Q=R),p=He.get(Q),p.init(G),v.push(p),Q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==Q&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let ee=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){let Oe=xe[Pe];Ct(Oe,Q,W),ee.add(Oe)}else Ct(xe,Q,W),ee.add(xe)}),p=v.pop(),ee},this.compileAsync=function(R,G,Q=null){let ee=this.compile(R,G,Q);return new Promise(W=>{function xe(){if(ee.forEach(function(Pe){ce.get(Pe).currentProgram.isReady()&&ee.delete(Pe)}),ee.size===0){W(R);return}setTimeout(xe,10)}re.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let vt=null;function K(R){vt&&vt(R)}function rn(){Xn.stop()}function Tn(){Xn.start()}let Xn=new Bp;Xn.setAnimationLoop(K),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(R){vt=R,ve.setAnimationLoop(R),R===null?Xn.stop():Xn.start()},ve.addEventListener("sessionstart",rn),ve.addEventListener("sessionend",Tn),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(G),G=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,G,A),p=He.get(R,v.length),p.init(G),v.push(p),ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),me.setFromProjectionMatrix(ne,si,G.reversedDepth),te=this.localClippingEnabled,Ce=be.init(this.clippingPlanes,te),m=oe.get(R,M.length),m.init(),M.push(m),ve.enabled===!0&&ve.isPresenting===!0){let xe=_.xr.getDepthSensingMesh();xe!==null&&Te(xe,G,-1/0,_.sortObjects)}Te(R,G,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(H,J),Se=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Se&&ke.addToRenderList(m,R),this.info.render.frame++,Ce===!0&&be.beginShadows();let Q=p.state.shadowsArray;Be.render(Q,R,G),Ce===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){let xe=G.cameras;if(W.length>0)for(let Pe=0,Oe=xe.length;Pe<Oe;Pe++){let Ue=xe[Pe];kt(ee,W,R,Ue)}Se&&ke.render(R);for(let Pe=0,Oe=xe.length;Pe<Oe;Pe++){let Ue=xe[Pe];es(m,R,Ue,Ue.viewport)}}else W.length>0&&kt(ee,W,R,G),Se&&ke.render(R),es(m,R,G);A!==null&&w===0&&(ye.updateMultisampleRenderTarget(A),ye.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,G),Ae.resetDefaultState(),b=-1,x=null,v.pop(),v.length>0?(p=v[v.length-1],Ce===!0&&be.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Te(R,G,Q,ee){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||me.intersectsSprite(R)){ee&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);let Pe=q.update(R),Oe=R.material;Oe.visible&&m.push(R,Pe,Oe,Q,De.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||me.intersectsObject(R))){let Pe=q.update(R),Oe=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),De.copy(Pe.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Oe)){let Ue=Pe.groups;for(let Je=0,et=Ue.length;Je<et;Je++){let Ye=Ue[Je],ft=Oe[Ye.materialIndex];ft&&ft.visible&&m.push(R,Pe,ft,Q,De.z,Ye)}}else Oe.visible&&m.push(R,Pe,Oe,Q,De.z,null)}}let xe=R.children;for(let Pe=0,Oe=xe.length;Pe<Oe;Pe++)Te(xe[Pe],G,Q,ee)}function es(R,G,Q,ee){let W=R.opaque,xe=R.transmissive,Pe=R.transparent;p.setupLightsView(Q),Ce===!0&&be.setGlobalState(_.clippingPlanes,Q),ee&&j.viewport(C.copy(ee)),W.length>0&&xn(W,G,Q),xe.length>0&&xn(xe,G,Q),Pe.length>0&&xn(Pe,G,Q),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function kt(R,G,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new yi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?qr:ui,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let xe=p.state.transmissionRenderTarget[ee.id],Pe=ee.viewport||C;xe.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);let Oe=_.getRenderTarget(),Ue=_.getActiveCubeFace(),Je=_.getActiveMipmapLevel();_.setRenderTarget(xe),_.getClearColor(I),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),Se&&ke.render(Q);let et=_.toneMapping;_.toneMapping=Wi;let Ye=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Ce===!0&&be.setGlobalState(_.clippingPlanes,ee),xn(R,Q,ee),ye.updateMultisampleRenderTarget(xe),ye.updateRenderTargetMipmap(xe),re.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let ot=0,V=G.length;ot<V;ot++){let $=G[ot],Y=$.object,fe=$.geometry,Re=$.material,Ve=$.group;if(Re.side===Vt&&Y.layers.test(ee.layers)){let zt=Re.side;Re.side=Yt,Re.needsUpdate=!0,Da(Y,Q,ee,fe,Re,Ve),Re.side=zt,Re.needsUpdate=!0,ft=!0}}ft===!0&&(ye.updateMultisampleRenderTarget(xe),ye.updateRenderTargetMipmap(xe))}_.setRenderTarget(Oe,Ue,Je),_.setClearColor(I,P),Ye!==void 0&&(ee.viewport=Ye),_.toneMapping=et}function xn(R,G,Q){let ee=G.isScene===!0?G.overrideMaterial:null;for(let W=0,xe=R.length;W<xe;W++){let Pe=R[W],Oe=Pe.object,Ue=Pe.geometry,Je=Pe.group,et=Pe.material;et.allowOverride===!0&&ee!==null&&(et=ee),Oe.layers.test(Q.layers)&&Da(Oe,G,Q,Ue,et,Je)}}function Da(R,G,Q,ee,W,xe){R.onBeforeRender(_,G,Q,ee,W,xe),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(_,G,Q,ee,R,xe),W.transparent===!0&&W.side===Vt&&W.forceSinglePass===!1?(W.side=Yt,W.needsUpdate=!0,_.renderBufferDirect(Q,G,ee,W,R,xe),W.side=Ui,W.needsUpdate=!0,_.renderBufferDirect(Q,G,ee,W,R,xe),W.side=Vt):_.renderBufferDirect(Q,G,ee,W,R,xe),R.onAfterRender(_,G,Q,ee,W,xe)}function on(R,G,Q){G.isScene!==!0&&(G=Z);let ee=ce.get(R),W=p.state.lights,xe=p.state.shadowsArray,Pe=W.state.version,Oe=ie.getParameters(R,W.state,xe,G,Q),Ue=ie.getProgramCacheKey(Oe),Je=ee.programs;ee.environment=R.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(R.isMeshStandardMaterial?Ne:Ke).get(R.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",he),Je=new Map,ee.programs=Je);let et=Je.get(Ue);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Pe)return po(R,Oe),et}else Oe.uniforms=ie.getUniforms(R),R.onBeforeCompile(Oe,_),et=ie.acquireProgram(Oe,Ue),Je.set(Ue,et),ee.uniforms=Oe.uniforms;let Ye=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=be.uniform),po(R,Oe),ee.needsLights=Ua(R),ee.lightsStateVersion=Pe,ee.needsLights&&(Ye.ambientLightColor.value=W.state.ambient,Ye.lightProbe.value=W.state.probe,Ye.directionalLights.value=W.state.directional,Ye.directionalLightShadows.value=W.state.directionalShadow,Ye.spotLights.value=W.state.spot,Ye.spotLightShadows.value=W.state.spotShadow,Ye.rectAreaLights.value=W.state.rectArea,Ye.ltc_1.value=W.state.rectAreaLTC1,Ye.ltc_2.value=W.state.rectAreaLTC2,Ye.pointLights.value=W.state.point,Ye.pointLightShadows.value=W.state.pointShadow,Ye.hemisphereLights.value=W.state.hemi,Ye.directionalShadowMap.value=W.state.directionalShadowMap,Ye.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ye.spotShadowMap.value=W.state.spotShadowMap,Ye.spotLightMatrix.value=W.state.spotLightMatrix,Ye.spotLightMap.value=W.state.spotLightMap,Ye.pointShadowMap.value=W.state.pointShadowMap,Ye.pointShadowMatrix.value=W.state.pointShadowMatrix),ee.currentProgram=et,ee.uniformsList=null,et}function fo(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Kr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function po(R,G){let Q=ce.get(R);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Xe(R,G,Q,ee,W){G.isScene!==!0&&(G=Z),ye.resetTextureUnits();let xe=G.fog,Pe=ee.isMeshStandardMaterial?G.environment:null,Oe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bs,Ue=(ee.isMeshStandardMaterial?Ne:Ke).get(ee.envMap||Pe),Je=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,et=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ye=!!Q.morphAttributes.position,ft=!!Q.morphAttributes.normal,ot=!!Q.morphAttributes.color,V=Wi;ee.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(V=_.toneMapping);let $=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Y=$!==void 0?$.length:0,fe=ce.get(ee),Re=p.state.lights;if(Ce===!0&&(te===!0||R!==x)){let yn=R===x&&ee.id===b;be.setState(ee,R,yn)}let Ve=!1;ee.version===fe.__version?(fe.needsLights&&fe.lightsStateVersion!==Re.state.version||fe.outputColorSpace!==Oe||W.isBatchedMesh&&fe.batching===!1||!W.isBatchedMesh&&fe.batching===!0||W.isBatchedMesh&&fe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&fe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&fe.instancing===!1||!W.isInstancedMesh&&fe.instancing===!0||W.isSkinnedMesh&&fe.skinning===!1||!W.isSkinnedMesh&&fe.skinning===!0||W.isInstancedMesh&&fe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&fe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&fe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&fe.instancingMorph===!1&&W.morphTexture!==null||fe.envMap!==Ue||ee.fog===!0&&fe.fog!==xe||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==be.numPlanes||fe.numIntersection!==be.numIntersection)||fe.vertexAlphas!==Je||fe.vertexTangents!==et||fe.morphTargets!==Ye||fe.morphNormals!==ft||fe.morphColors!==ot||fe.toneMapping!==V||fe.morphTargetsCount!==Y)&&(Ve=!0):(Ve=!0,fe.__version=ee.version);let zt=fe.currentProgram;Ve===!0&&(zt=on(ee,G,W));let Qn=!1,Dn=!1,mo=!1,Ut=zt.getUniforms(),Yn=fe.uniforms;if(j.useProgram(zt.program)&&(Qn=!0,Dn=!0,mo=!0),ee.id!==b&&(b=ee.id,Dn=!0),Qn||x!==R){j.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ut.setValue(N,"projectionMatrix",R.projectionMatrix),Ut.setValue(N,"viewMatrix",R.matrixWorldInverse);let En=Ut.map.cameraPosition;En!==void 0&&En.setValue(N,Ee.setFromMatrixPosition(R.matrixWorld)),X.logarithmicDepthBuffer&&Ut.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ut.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),x!==R&&(x=R,Dn=!0,mo=!0)}if(W.isSkinnedMesh){Ut.setOptional(N,W,"bindMatrix"),Ut.setOptional(N,W,"bindMatrixInverse");let yn=W.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ut.setValue(N,"boneTexture",yn.boneTexture,ye))}W.isBatchedMesh&&(Ut.setOptional(N,W,"batchingTexture"),Ut.setValue(N,"batchingTexture",W._matricesTexture,ye),Ut.setOptional(N,W,"batchingIdTexture"),Ut.setValue(N,"batchingIdTexture",W._indirectTexture,ye),Ut.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Ut.setValue(N,"batchingColorTexture",W._colorsTexture,ye));let $n=Q.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ge.update(W,Q,zt),(Dn||fe.receiveShadow!==W.receiveShadow)&&(fe.receiveShadow=W.receiveShadow,Ut.setValue(N,"receiveShadow",W.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Yn.envMap.value=Ue,Yn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(Yn.envMapIntensity.value=G.environmentIntensity),Dn&&(Ut.setValue(N,"toneMappingExposure",_.toneMappingExposure),fe.needsLights&&ih(Yn,mo),xe&&ee.fog===!0&&de.refreshFogUniforms(Yn,xe),de.refreshMaterialUniforms(Yn,ee,B,z,p.state.transmissionRenderTarget[R.id]),Kr.upload(N,fo(fe),Yn,ye)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Kr.upload(N,fo(fe),Yn,ye),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ut.setValue(N,"center",W.center),Ut.setValue(N,"modelViewMatrix",W.modelViewMatrix),Ut.setValue(N,"normalMatrix",W.normalMatrix),Ut.setValue(N,"modelMatrix",W.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let yn=ee.uniformsGroups;for(let En=0,oh=yn.length;En<oh;En++){let Rs=yn[En];at.update(Rs,zt),at.bind(Rs,zt)}}return zt}function ih(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Ua(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,G,Q){let ee=ce.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ce.get(R.texture).__webglTexture=G,ce.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let Q=ce.get(R);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};let sh=N.createFramebuffer();this.setRenderTarget=function(R,G=0,Q=0){A=R,S=G,w=Q;let ee=!0,W=null,xe=!1,Pe=!1;if(R){let Ue=ce.get(R);if(Ue.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(N.FRAMEBUFFER,null),ee=!1;else if(Ue.__webglFramebuffer===void 0)ye.setupRenderTarget(R);else if(Ue.__hasExternalTextures)ye.rebindTextures(R,ce.get(R.texture).__webglTexture,ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ye=R.depthTexture;if(Ue.__boundDepthTexture!==Ye){if(Ye!==null&&ce.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(R)}}let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Pe=!0);let et=ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[G])?W=et[G][Q]:W=et[G],xe=!0):R.samples>0&&ye.useMultisampledRTT(R)===!1?W=ce.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?W=et[Q]:W=et,C.copy(R.viewport),D.copy(R.scissor),F=R.scissorTest}else C.copy(se).multiplyScalar(B).floor(),D.copy(pe).multiplyScalar(B).floor(),F=ue;if(Q!==0&&(W=sh),j.bindFramebuffer(N.FRAMEBUFFER,W)&&ee&&j.drawBuffers(R,W),j.viewport(C),j.scissor(D),j.setScissorTest(F),xe){let Ue=ce.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ue.__webglTexture,Q)}else if(Pe){let Ue=G;for(let Je=0;Je<R.textures.length;Je++){let et=ce.get(R.textures[Je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Je,et.__webglTexture,Q,Ue)}}else if(R!==null&&Q!==0){let Ue=ce.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ue.__webglTexture,Q)}b=-1},this.readRenderTargetPixels=function(R,G,Q,ee,W,xe,Pe,Oe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){j.bindFramebuffer(N.FRAMEBUFFER,Ue);try{let Je=R.textures[Oe],et=Je.format,Ye=Je.type;if(!X.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-ee&&Q>=0&&Q<=R.height-W&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Oe),N.readPixels(G,Q,ee,W,We.convert(et),We.convert(Ye),xe))}finally{let Je=A!==null?ce.get(A).__webglFramebuffer:null;j.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,G,Q,ee,W,xe,Pe,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(G>=0&&G<=R.width-ee&&Q>=0&&Q<=R.height-W){j.bindFramebuffer(N.FRAMEBUFFER,Ue);let Je=R.textures[Oe],et=Je.format,Ye=Je.type;if(!X.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ft),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Oe),N.readPixels(G,Q,ee,W,We.convert(et),We.convert(Ye),0);let ot=A!==null?ce.get(A).__webglFramebuffer:null;j.bindFramebuffer(N.FRAMEBUFFER,ot);let V=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await rp(N,V,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ft),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.deleteBuffer(ft),N.deleteSync(V),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,Q=0){let ee=Math.pow(2,-Q),W=Math.floor(R.image.width*ee),xe=Math.floor(R.image.height*ee),Pe=G!==null?G.x:0,Oe=G!==null?G.y:0;ye.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Pe,Oe,W,xe),j.unbindTexture()};let Na=N.createFramebuffer(),rh=N.createFramebuffer();this.copyTextureToTexture=function(R,G,Q=null,ee=null,W=0,xe=null){xe===null&&(W!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=W,W=0):xe=0);let Pe,Oe,Ue,Je,et,Ye,ft,ot,V,$=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(Q!==null)Pe=Q.max.x-Q.min.x,Oe=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,Je=Q.min.x,et=Q.min.y,Ye=Q.isBox3?Q.min.z:0;else{let $n=Math.pow(2,-W);Pe=Math.floor($.width*$n),Oe=Math.floor($.height*$n),R.isDataArrayTexture?Ue=$.depth:R.isData3DTexture?Ue=Math.floor($.depth*$n):Ue=1,Je=0,et=0,Ye=0}ee!==null?(ft=ee.x,ot=ee.y,V=ee.z):(ft=0,ot=0,V=0);let Y=We.convert(G.format),fe=We.convert(G.type),Re;G.isData3DTexture?(ye.setTexture3D(G,0),Re=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ye.setTexture2DArray(G,0),Re=N.TEXTURE_2D_ARRAY):(ye.setTexture2D(G,0),Re=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let Ve=N.getParameter(N.UNPACK_ROW_LENGTH),zt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qn=N.getParameter(N.UNPACK_SKIP_PIXELS),Dn=N.getParameter(N.UNPACK_SKIP_ROWS),mo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,$.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Je),N.pixelStorei(N.UNPACK_SKIP_ROWS,et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let Ut=R.isDataArrayTexture||R.isData3DTexture,Yn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let $n=ce.get(R),yn=ce.get(G),En=ce.get($n.__renderTarget),oh=ce.get(yn.__renderTarget);j.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,oh.__webglFramebuffer);for(let Rs=0;Rs<Ue;Rs++)Ut&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.get(R).__webglTexture,W,Ye+Rs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.get(G).__webglTexture,xe,V+Rs)),N.blitFramebuffer(Je,et,Pe,Oe,ft,ot,Pe,Oe,N.DEPTH_BUFFER_BIT,N.NEAREST);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||ce.has(R)){let $n=ce.get(R),yn=ce.get(G);j.bindFramebuffer(N.READ_FRAMEBUFFER,Na),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,rh);for(let En=0;En<Ue;En++)Ut?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$n.__webglTexture,W,Ye+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$n.__webglTexture,W),Yn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yn.__webglTexture,xe,V+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yn.__webglTexture,xe),W!==0?N.blitFramebuffer(Je,et,Pe,Oe,ft,ot,Pe,Oe,N.COLOR_BUFFER_BIT,N.NEAREST):Yn?N.copyTexSubImage3D(Re,xe,ft,ot,V+En,Je,et,Pe,Oe):N.copyTexSubImage2D(Re,xe,ft,ot,Je,et,Pe,Oe);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Yn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Re,xe,ft,ot,V,Pe,Oe,Ue,Y,fe,$.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,xe,ft,ot,V,Pe,Oe,Ue,Y,$.data):N.texSubImage3D(Re,xe,ft,ot,V,Pe,Oe,Ue,Y,fe,$):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xe,ft,ot,Pe,Oe,Y,fe,$.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xe,ft,ot,$.width,$.height,Y,$.data):N.texSubImage2D(N.TEXTURE_2D,xe,ft,ot,Pe,Oe,Y,fe,$);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ve),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,zt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Dn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,mo),xe===0&&G.generateMipmaps&&N.generateMipmap(Re),j.unbindTexture()},this.initRenderTarget=function(R){ce.get(R).__webglFramebuffer===void 0&&ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ye.setTextureCube(R,0):R.isData3DTexture?ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ye.setTexture2DArray(R,0):ye.setTexture2D(R,0),j.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,j.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Gp=new Oi(.98,.98),Wp={chosen:["#ffcb58","#fff1a7"],move:["#11dbba","#92fff2"],take:["#ff485d","#ffe0c7"],origin:["#8ca6ff","#bcd4ff"],land:["#6ca7ff","#c1e9ff"],hover:["#e3f6ff","#ffffff"],check:["#ff404e","#ffcfb5"]};function Sv(i){let[e,t]=Wp[i],n=document.createElement("canvas");n.width=n.height=192;let s=n.getContext("2d");s.translate(96,96),s.lineJoin=s.lineCap="round";let r=(d,h)=>{s.strokeStyle=d,s.lineWidth=h,s.stroke()},o=(d,h)=>{r("#061433d9",h+6),r(d,h)},a=d=>{s.beginPath(),s.arc(0,0,d,0,2*Math.PI)},l=i==="origin"||i==="land",c=i==="hover";if(s.fillStyle=e+(c?"1b":i==="origin"?"52":l?"90":i==="move"?"63":"9e"),s.fillRect(-96,-96,192,192),i==="move")a(29),s.fillStyle="#04293b",s.fill(),r(t,5),a(18),s.fillStyle=t,s.fill();else if(l||c)s.beginPath(),s.roundRect(-89,-89,178,178,10),i==="origin"&&s.setLineDash([14,13]),o(t,c?4:8);else{for(let d=0;d<4;d++)s.beginPath(),s.moveTo(-88,-48),s.lineTo(-88,-88),s.lineTo(-48,-88),o(t,9),i!=="chosen"&&(s.beginPath(),s.moveTo(-23,-87),s.lineTo(0,-63),s.lineTo(23,-87),s.closePath(),s.fillStyle=e,s.fill(),r("#fff7d6",4)),s.rotate(Math.PI/2);i==="chosen"&&(a(75),o("#ffe59b",5))}let u=new Bn(n);return u.colorSpace=Pt,new _t({map:u,transparent:!0,depthWrite:!1,fog:!1})}function qp(i,e){let t=new mt;i.add(t);let n=Object.fromEntries(Object.keys(Wp).map(l=>[l,Sv(l)])),s=[],r=new Map;function o(l,c,u){if(!r.has(l)){let h=document.createElement("canvas");h.width=h.height=64;let f=h.getContext("2d");f.font="bold 52px Segoe UI",f.textAlign="center",f.textBaseline="middle",f.fillStyle="#ffdf9f",f.fillText(l,32,29);let g=new Bn(h);g.colorSpace=Pt,r.set(l,new Jn({map:g,depthWrite:!1,transparent:!0,fog:!1}))}let d=new li(r.get(l));d.position.set(c,-.023,u),d.scale.setScalar(.244),t.add(d)}for(let l=0;l<8;l++)for(let c of[-1,1])o("ABCDEFGH"[l],l-3.5,c*4.135),o(String(l+1),c*4.135,3.5-l);let a=new Qe(Gp,n.hover);return a.rotation.x=-Math.PI/2,a.visible=!1,a.renderOrder=4,t.add(a),{layer:t,hover(l){a.visible=!!l,l&&(a.position.copy(e[l].position).y=.018)},mark(l,c,u,d){let h=new Map;u&&(h.set(u.from,"origin"),h.set(u.to,"land"));for(let g of c)h.set(g.to,g.captured?"take":"move");l&&h.set(l,"chosen"),d&&h.set(d,"check");let f=0;for(let[g,y]of h){if(!s[f]){let p=new Qe(Gp,n[y]);p.rotation.x=-Math.PI/2,p.renderOrder=1,t.add(p),s.push(p)}let m=s[f++];m.visible=!0,m.material=n[y],m.position.copy(e[g].position).y=.007}for(;f<s.length;)s[f++].visible=!1;a.visible=!1}}}$e();$e();var Uu=new Map,Nu=new Vn({vertexColors:!0,roughness:.54,metalness:.24,flatShading:!0});function Xi(i,e){if(!Uu.has(e)){let t=[],n=[],s=new O;for(let o of i.children){if(!o.isMesh)continue;o.updateMatrix();let{index:a,attributes:{position:l}}=o.geometry;for(let c=0;c<(a||l).count;c++){s.fromBufferAttribute(l,a?a.getX(c):c).applyMatrix4(o.matrix),t.push(s.x,s.y,s.z);let u=o.material.color;n.push(u.r,u.g,u.b)}}let r=new St;r.setAttribute("position",new gt(t,3)),r.setAttribute("color",new gt(n,3)),r.computeVertexNormals(),Uu.set(e,r)}i.remove(...i.children.filter(t=>t.isMesh)),i.add(new Qe(Uu.get(e),Nu))}function wv(){let i=document.createElement("canvas");i.width=i.height=1536;let e=i.getContext("2d");e.translate(768,768);let t="#746044",n=e.createRadialGradient(0,0,180,0,0,755);for(let[a,l]of[[0,"#050c20"],[.34,"#081023"],[.47,"#152741"],[.65,"#18243c"],[.94,"#0d172a"],[1,"#070e1d"]])n.addColorStop(a,l);e.fillStyle=n,e.fillRect(-768,-768,1536,1536);function s(a,l,c){e.strokeStyle=l,e.lineWidth=c,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke()}for(let a=0;a<8;a++){let l=322+a*54,c=a%2?48:64;s(l,"#060f20",4),s(l+3,"#40516b",1.25),e.save(),a%2&&e.rotate(.034);for(let u=0;u<c;u++)e.rotate(Math.PI*2/c),e.fillStyle="#0a1227",e.fillRect(l,0,54,3),e.fillStyle="#3d4d63",e.fillRect(l,3,54,1);e.restore()}for(let a of[378,466,475,521,530,645,656])s(a,"#060c1c",8),s(a,t,2),s(a+3,"#374759",1);for(let a=0;a<64;a++){e.rotate(Math.PI/32);let l=a%8===0;if(e.strokeStyle=l?"#a9875c":"#5f5343",e.lineWidth=2,e.beginPath(),e.moveTo(l?436:478,0),e.lineTo(498,19),e.lineTo(l?569:518,0),e.lineTo(498,-19),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(485,0),e.lineTo(498,6),e.lineTo(511,0),e.lineTo(498,-6),e.closePath(),e.fillStyle=l?"#cfb37b":a%4?"#486282":"#76acbf",e.fill(),a%4===0){let c=e.createRadialGradient(680,0,0,680,0,105);c.addColorStop(0,"#ed914b77"),c.addColorStop(.42,"#ff81283a"),c.addColorStop(1,"#ff9e4a00"),e.fillStyle=c,e.fillRect(565,-110,220,220)}}let r=new Bn(i);r.colorSpace=Pt,r.anisotropy=2;let o=new Qe(new ci(10.55,96),new _t({map:r,fog:!1}));return o.rotation.x=-Math.PI/2,o.position.y=-1.46,o}function Xp(i,e){let r=new mt,o=new mt;i.add(r,o,wv());for(let a=0;a<32;a++){let h=function(f,g,y,m,p,M,v,_=0){let T=e(f===16759892?o:r,f,c*g+u*_,y,u*g-c*_,m,p,M,v);return T.rotation.y=l,T},l=(a+1)*Math.PI/16,c=Math.sin(l),u=Math.cos(l),d=a%4===0?1.46:.24;h(2109e3,10,-3.18,2.12,5,.74),h(1055540,10,-.69,2.14,.19,.88),h(10451015,9.55,-.77,2.02,.046,.065);for(let f=-2;f<=2;f++)h(2109e3,10,-.51,.23,.32,.67,void 0,f*.4);if(a%2){h(1055540,9.46,-.63,.62,1.53,.53,1);for(let f of[-.24,-1.2])h(10451015,9.46,f,.69,.075,.69,1);h(1055540,9.46,.025,.46,.42,.46,1),h(10451015,9.46,.24,.39,.12,.39,1),h(16759892,9.46,.48,.19,.42,.19,.1);continue}h(2109e3,10,d-4,1.58,8,1.58,1);for(let f of[0,-.28,-2.1])h(1055540,10,d+f,1.83,.15,1.83,1);h(10451015,10,d-.15,1.78,.05,1.78,1),h(1055540,10,d+.96,2,1.92,2,.095);for(let f of[.12,.67,1.34,1.94]){let g=2.13-.97*f;h(10451015,10,d+f,g,.052,g,1)}for(let f of[-1,1])h(10451015,9.49,d-1.13,.055,1.47,.055,void 0,.57*f);h(10451015,10,d+2.1,.065,.85,.065),h(u>0?2714524:7422849,10,d+2.34,.67,.28,.04,void 0,.34);for(let f of[-.29,0,.29])for(let g of[-.94,-2.83])h(1055540,9.26,d+g,.2,.66,.12,void 0,f),h(16759892,9.18,d+g,.087,.42,.05,void 0,f),h(10451015,9.16,d+g-.25,.15,.032,.05,void 0,f)}Xi(r,"castle"),Xi(o,"lights"),o.children[0].material=new _t({color:16762477}),i.fog=new zs(3229283,.026),Nu.fog=!1,r.children[0].material=Nu.clone(),r.children[0].material.fog=!0}function Oc(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Bn(n);return s.colorSpace=Pt,s.anisotropy=4,s}var Fu=4431;function di(){return Fu=Fu*16807%2147483647,Fu/2147483647}function Tv(i,e,t){let n=i.createLinearGradient(0,0,0,t);for(let[r,o]of[[0,"#05091d"],[.33,"#122546"],[.49,"#597ca4"],[.55,"#ffb691"],[.73,"#263756"],[1,"#0c1324"]])n.addColorStop(r,o);i.fillStyle=n,i.fillRect(0,0,e,t);for(let r=0;r<3500;r++)i.fillStyle="rgba(208,233,255,"+di()+")",i.fillRect(di()*e,di()*t*.47,di()*2,1);for(let r=0;r<4;r++){i.fillStyle=["#536883","#374e6d","#1b324e","#11233d"][r],i.beginPath(),i.moveTo(0,t);for(let o=0;o<=e;o+=2){let a=o*Math.PI*2/e;i.lineTo(o,485+36*r+37*Math.cos(a*16+r)+19*Math.sin(a*37+r*7)+9*Math.sin(a*92)+di()*6)}i.lineTo(e,t),i.fill()}let s=i.createLinearGradient(0,440,0,650);s.addColorStop(0,"#9cc7ff00"),s.addColorStop(.57,"#91b8dd77"),s.addColorStop(1,"#101a32"),i.fillStyle=s,i.fillRect(0,440,e,t)}function Ev(i,e){let t=i.createRadialGradient(e/2,e/2,60,e/2,e/2,e*.48);t.addColorStop(0,"#505976"),t.addColorStop(.39,"#303951"),t.addColorStop(1,"#111426"),i.fillStyle=t,i.fillRect(0,0,e,e),i.translate(e/2,e/2);let n=(s,r,o)=>{i.lineWidth=o,i.strokeStyle=r,i.beginPath(),i.arc(0,0,s,0,Math.PI*2),i.stroke()};for(let s=0;s<9;s++){let r=143+116*s;n(r,"#080a19",4),n(r+2,"#8294b0",1),i.save();let o=10+s*6;for(let a=0;a<o;a++)i.rotate(2*Math.PI/o),i.fillStyle="#05091b",i.fillRect(r,0,116,2),i.fillStyle="#8392a3",i.fillRect(r,2,116,.7);i.restore()}for(let s of[101,143,378,390,465,476,739,870])n(s,"#141426",11),n(s,"#bd925e",4),n(s-2,"#e3ce9c",1);for(let s=0;s<72;s++)i.rotate(Math.PI/36),i.strokeStyle="#c4985d",i.lineWidth=2,i.beginPath(),i.moveTo(397,0),i.lineTo(427,15),i.lineTo(458,0),i.lineTo(427,-15),i.closePath(),i.stroke(),i.fillStyle=s%3?"#907b67":"#bbe7fd",i.fillRect(415,-2,24,4),s%9===0&&(i.beginPath(),i.moveTo(27,0),i.lineTo(127,20),i.lineTo(315,0),i.lineTo(127,-20),i.closePath(),i.stroke());for(let s=0;s<27e3;s++)i.fillStyle=di()>.47?"#d9daf61c":"#04051627",i.fillRect((di()-.5)*e,(di()-.5)*e,1+di()*5,di()*3)}function Yp(i){let e=Oc(256,256,(t,n)=>{let s=t.createLinearGradient(0,0,n,n);for(let[r,o]of[[0,"#eff5ff"],[.38,"#ffffff"],[1,"#e6e9f1"]])s.addColorStop(r,o);t.fillStyle=s,t.fillRect(0,0,n,n),t.lineWidth=1;for(let r=0;r<52;r++){t.strokeStyle=r%3?"#54617d0a":"#ffffff55",t.beginPath();for(let o=0;o<=n;o+=2){let a=27*Math.sin(.015*o+r*.027)+6*Math.sin(.043*o+r*.06)+o*.43-131+r*8;t.lineTo(o,a+di()*2)}t.stroke()}t.lineWidth=3,t.strokeStyle="#35415a66",t.strokeRect(1,1,n-2,n-2),t.lineWidth=1,t.strokeStyle="#ffffffee",t.strokeRect(4,4,n-8,n-8)});for(let t of new Set(Object.values(i).map(n=>n.base)))t.map=e,t.metalness=.27,t.roughness=.33}function Av(){let i=new mt,e=new Qe(new ci(7.3,80),new Vn({map:Oc(1536,1536,Ev),metalness:.26,roughness:.45}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0;let t=new Qe(new en(15,15,22,96,1,!0),new _t({side:Yt,map:Oc(4096,1024,Tv),fog:!1}));t.position.y=1.65,i.add(e,t);let n=new mt,s=new mt,r=2503761,o=11304266,a=1317940,l=new en(1,1,1,10),c=new Cn,u=new Xo(1,1,8),d=Oc(96,96,y=>{let m=y.createRadialGradient(48,48,1,48,48,48);m.addColorStop(0,"#ffecb3"),m.addColorStop(.14,"#ffb338aa"),m.addColorStop(.48,"#ff550035"),m.addColorStop(1,"#ff620000"),y.fillStyle=m,y.fillRect(0,0,96,96)}),h=new Jn({map:d,blending:bn,depthWrite:!1}),f=[];for(let y=0;y<20;y++){let v=function(T,S,w,A,b,x,C,D=0,F=n){let I=new Qe(T,{color:new nt(C)});return I.position.set(p*S+M*D,w,M*S-p*D),I.scale.set(A,b,x),I.rotation.y=m,F.add(I),I},m=y*Math.PI/10,p=Math.sin(m),M=Math.cos(m);v(c,6.6,-.13,2.18,.52,.37,r),v(c,6.6,.15,2.18,.074,.45,o),v(l,6.6,1.97,.18,4,.18,r);for(let T of[.22,.56,2.82,3.42])v(l,6.6,T,.29,.24,.29,a),v(l,6.6,T+.13,.3,.038,.3,o);for(let T of[-1,1])v(c,6.59,3,.19,1.8,.28,a,T*.54).rotation.z=-T*.72,v(c,6.43,3.03,.035,1.8,.03,o,T*.54).rotation.z=-T*.72;if(v(c,6.6,4,2.15,.69,.41,r),v(c,6.4,3.61,2.14,.031,.048,o),y%2===0){let T=y%4===0?1525096:4792664;v(c,6.33,2.59,.67,1.87,.03,T);for(let S of[-1,1])v(c,6.3,2.59,.019,1.85,.032,o,S*.272);v(c,6.33,1.658,.472,.472,.03,T).rotation.z=.785,v(c,6.3,1.68,.37,.37,.026,o).rotation.z=.785,v(c,6.278,1.68,.323,.323,.026,T).rotation.z=.785,v(c,6.25,2.21,.36,.054,.036,o);for(let S of[-1,1])v(c,6.25,2.34,.056,.28,.034,o,.145*S).rotation.z=-.41*S;v(c,6.25,2.38,.158,.158,.034,15253369).rotation.z=.785}v(l,5.95,.37,.13,.74,.13,a),v(l,5.95,.72,.223,.08,.223,o);for(let T=-1;T<=1;T++)v(u,5.95,.904,.075,.32-.085*Math.abs(T),.085,16768653,T*.075,s);let _=new li(h);_.position.set(p*5.87,.94,M*5.87),f.push(_),i.add(_)}Xi(n,"duel-colonnade"),Xi(s,"duel-fire"),s.children[0].material=new _t({color:16768664}),i.add(n,s);let g=new mt;return g.add(n,s,...f,t,e),i.add(g),{group:i,lamps:f,scenery:g}}function $p(i,e,t){let n,s=new Hi(16766644,1.65);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-2.8,right:2.8,top:2.8,bottom:-2.8,near:.5,far:13}),s.shadow.normalBias=.009,s.shadow.bias=-32e-5,s.shadow.radius=2,e.shadowMap.type=ua;let r=i.fog,o=new zs(4219282,.105),a=i.children.find(d=>d.isHemisphereLight),l=i.children.filter(d=>d.isDirectionalLight);function c(){n||(n=Av(),n.active=n.group.visible=!1,n.group.add(s,s.target),s.position.set(-2,4.5,2.7),i.add(n.group))}function u(d,h,f,g,y){if(d&&!n&&c(),!n)return;if(n.active!==!!d){n.active=n.group.visible=!!d,e.shadowMap.enabled=!!d&&y!=="low";for(let M of t)M.visible=!d;i.fog=d?o:r,a.intensity=d?1.02:1.7;for(let M of l)M.intensity=d?.85:2.4}if(!d)return;let m=Math.hypot(g.position.x-d.x,g.position.z-d.z),p=Math.max(1,1.18/g.aspect,m/5.24);n.scenery.scale.set(p,1,p),n.group.position.copy(d),n.group.position.y=0,n.group.rotation.y=f,n.lamps.forEach((M,v)=>{M.visible=y!=="low"||v%2===0,M.scale.setScalar(1.37+.09*Math.sin(.013*h+v*6.7))})}return u.prepare=c,u}$e();var Si={p:"Pawn",n:"Knight",r:"Rook",b:"Bishop",q:"Queen",k:"King"},Bc=i=>i==="w"?"White":"Black",Cv={p:'<path d="M14 34c.3-7 5-7 5-12-3-2-4.5-5-4.5-8.3a8.5 8.5 0 1 1 17 0c0 3.3-1.5 6.3-4.5 8.3 0 5 4.7 5 5 12Z"/><path d="M11 35q12-3 24 0l2 6H9Z"/><path class="cut" d="M18 23h10"/>',r:'<path d="M9 6h6v6h5V6h6v6h5V6h6v12l-5 4 1 11 4 3v5H9v-5l4-3 1-11-5-4Z"/><path class="cut" d="M10 18h26M14 22h18M13 33h20M10 37h26"/>',n:'<path d="M11 36c1-8 12-9 12-19-2 4-6 4-7 7l-5 3-5-5 7-10 6-3 1-6 6 5c10 2 14 13 10 28Z"/><path d="M10 35h26l2 6H8Z"/><path class="cut" d="M26 11c6 5 8 12 6 20M9 23l1-1"/><circle class="eye" cx="17" cy="15" r="1.9"/>',b:'<circle cx="23" cy="6" r="3"/><path d="M23 8q-19 13-8 21l-2 4h20l-2-4q11-8-8-21Z"/><path class="cut" d="M16 28h14M28 13l-6 9"/><path d="M14 33q-1 4-8 4l1 4q11 1 16-3 5 4 16 3l1-4q-7 0-8-4Z"/>',q:'<path d="m6 15 9 8-1-12 6 9 3-13 3 13 6-9-1 12 9-8-6 16 2 4 2 6H8l2-6 2-4Z"/><path class="cut" d="M11 29q12-4 24 0M12 33q11-3 22 0M10 37q13-3 26 0"/>'+[[6,14],[14,10],[23,6],[32,10],[40,14]].map(([i,e])=>'<circle cx="'+i+'" cy="'+e+'" r="2.5"/>').join(""),k:'<path d="M21 3h4v4h4v3h-4v6h-4v-6h-4V7h4Z"/><path d="M12 30C-2 16 13 9 20 20q-1-5 3-7 4 2 3 7 7-11 15 0 1 5-7 10l1 5 2 6H9l2-6Z"/><path class="cut" d="M20 20l3 6 3-6M12 30q11-4 22 0M11 35q12-4 24 0"/>'},Ou=i=>'<svg class="man '+i[0]+'" viewBox="0 0 46 46" aria-hidden="true">'+Cv[i[1]]+"</svg>",Rv={flip:'<path d="M4 10a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6"/>',expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',contract:'<path d="M10 4v6H4m16 0h-6V4m0 16v-6h6M4 14h6v6"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M3 6h.5M3 12h.5M3 18h.5"/>',home:'<path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10"/>',board:'<path d="M3 3h18v18H3Z"/><path fill="currentColor" stroke="none" d="M3 3h9v9H3zm9 9h9v9h-9Z"/>'},va=i=>'<svg class="lineIcon" aria-hidden="true" viewBox="0 0 24 24">'+Rv[i]+"</svg>",Zp="abcdefgh",Bu=i=>Zp[i%8]+(8-Math.floor(i/8)),ku=i=>(8-Number(i[1]))*8+Zp.indexOf(i[0]),Iv=matchMedia("(prefers-reduced-motion: reduce)");function Kp(i,{choose:e,canMove:t,hover:n,redraw:s,modal:r}){let o=document.querySelector("#turn"),a=document.createElement("div");a.id="classicBoard",a.setAttribute("role","group"),a.setAttribute("aria-label","Classic chessboard. Use arrows to navigate and Enter to select.");let l,c=!1,u=!1,d="",h="e2",f,g={};for(let I=0;I<64;I++){let P=Bu(I),U=document.createElement("button");U.dataset.sq=P,U.className="cell "+((I+Math.floor(I/8))%2?"slate":"ivory"),U.tabIndex=P===h?0:-1,g[P]=U,a.append(U)}function y(I){g[h].tabIndex=-1,h=I,g[I].tabIndex=0}let m=null,p=!1,M="";a.onpointerdown=I=>{if(!I.isPrimary||I.button!==0)return;p=!1;let P=I.target.dataset.sq;!P||!t()||l.game.get(P)?.color!==l.game.turn()||(m={sq:P,x:I.clientX,y:I.clientY,id:I.pointerId,btn:g[P]},m.btn.setPointerCapture(I.pointerId))};function v(I){return document.elementFromPoint(I.clientX,I.clientY)?.dataset.sq||""}a.onpointermove=I=>{if(!m||m.id!==I.pointerId||!t())return;let P=I.clientX-m.x,U=I.clientY-m.y;if(!p&&Math.hypot(P,U)<6)return;p||(p=!0,y(m.sq),l.selected!==m.sq&&e(m.sq),m.btn.classList.add("dragging"));let z=m.btn.firstElementChild;z&&(z.style.transform="translate("+P+"px,"+U+"px)"),n(v(I))};function _(I){if(!m||m.id!==I.pointerId)return;let{btn:P}=m;if(m=null,P.classList.remove("dragging"),P.firstElementChild&&(P.firstElementChild.style.transform=""),!p||(n(""),I.type!=="pointerup"||!t()))return;let U=v(I);U&&l.options.some(z=>z.to===U)&&(M=U,e(U),M="")}a.onpointerup=a.onpointercancel=a.onlostpointercapture=_,a.onclick=I=>{if(p&&I.detail){p=!1;return}let P=I.target.closest("[data-sq]")?.dataset.sq;!P||!t()||(y(P),e(P))},a.onkeydown=I=>{let P=I.target.dataset.sq;if(!P||!l)return;if(I.key==="Escape"&&l.selected&&t()){e(l.selected);return}let U={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[I.key];if(!U)return;I.preventDefault();let z=ku(P),B=z+(c?-U:U);B<0||B>63||Math.abs(U)===1&&z>>3!==B>>3||(y(Bu(B)),g[h].focus())};let T=I=>{I.pointerType!=="touch"&&I.target.dataset.sq&&n(I.target.dataset.sq)};a.onpointerover=T,a.onfocusin=I=>{I.target.matches(":focus-visible")&&T(I)},a.onfocusout=a.onpointerleave=()=>n("");function S(I){d&&g[d]?.classList.remove("linked"),d=I,d&&g[d]?.classList.add("linked"),w()}function w(){if(!l)return;let{game:I,selected:P,options:U,result:z,mode:B}=l,H=i.querySelector("#boardHint");if(!H)return;let J=d||P,se=J&&I.get(J),pe=new Set(U.map(me=>me.to)),ue="Play on either board";z?ue=I.isCheckmate()?"Checkmate":z.replace("Frost","White").replace("Eclipse","Black"):B==="pc"&&I.turn()==="b"?ue="Computer thinking\u2026":pe.has(d)?ue=(U.find(me=>me.to===d).captured?"Capture":"Move to")+" "+d.toUpperCase()+(se?" \xB7 "+Si[se.type]:""):se?ue=Bc(se.color)+" "+Si[se.type]+" \xB7 "+J.toUpperCase():P&&I.get(P)?ue=Si[I.get(P).type]+" \xB7 "+P.toUpperCase():l.checked?ue="Check \xB7 Protect your king":l.previous&&(ue="Last move   "+l.previous.from.toUpperCase()+" \u2192 "+l.previous.to.toUpperCase()),H.classList.toggle("inspecting",!!(se||P||l.checked)),H.textContent!==ue&&(H.textContent=ue)}function A(I){l=I;let{game:P,previous:U,selected:z,options:B,checked:H}=I,J=new Map(B.map(se=>[se.to,se]));for(let[se,pe]of Object.entries(g)){let ue=P.get(se),me=ue?ue.color+ue.type:"",Ce=J.get(se),te=H===se?"check":z===se?"chosen":Ce?Ce.captured?"take":"go":se===U?.to||se===U?.from?"last":"";pe.dataset.mark!==te&&(pe.dataset.mark=te);let ne=se.toUpperCase()+(ue?" \xB7 "+Bc(ue.color)+" "+Si[ue.type]:"")+(Ce?Ce.captured?" \xB7 Capture":" \xB7 Legal move":"")+(H===se?" \xB7 Check":"");pe.title!==ne&&(pe.title=ne,pe.setAttribute("aria-label",ne)),pe.ariaPressed!==String(z===se)&&pe.setAttribute("aria-pressed",String(z===se)),pe.dataset.code!==me&&(pe.dataset.code=me,pe.innerHTML=me?Ou(me):"")}if(U&&f!==U&&U.to!==M&&!Iv.matches){let se=(pe,ue)=>{let me=(ku(pe)%8-ku(ue)%8)*(c?-100:100),Ce=(Number(ue[1])-Number(pe[1]))*(c?-100:100),te=g[ue].firstElementChild;te&&te.animate([{transform:"translate("+me+"%,"+Ce+"%)"},{transform:"translate(0,0)"}],{duration:225,easing:"cubic-bezier(.16,.6,.32,1)"})};se(U.from,U.to),U.isKingsideCastle()&&se("h"+U.to[1],"f"+U.to[1]),U.isQueensideCastle()&&se("a"+U.to[1],"d"+U.to[1])}f=U,w()}function b(){for(let I=0;I<64;I++){let P=Bu(c?63-I:I),U=g[P];U.style.order=I,U.dataset.rank=I%8===0?P[1]:"",U.dataset.file=I>=56?P[0]:""}i.classList.toggle("black-near",c)}function x(){document.body.classList.toggle("classic-main",u);let I=i.querySelector("#swapBoard"),P=u?"Return to 3D board":"Expand classic board";I.title=P,I.setAttribute("aria-label",P),I.setAttribute("aria-pressed",String(u)),I.innerHTML=va(u?"contract":"expand")+(u?"3D view":""),s()}function C(){let I=l.game.history(),P="";for(let z=0;z<I.length;z+=2)P+="<div><span>"+(1+z/2)+".</span><strong>"+I[z]+"</strong><strong>"+(I[z+1]||"\u2026")+"</strong></div>";r.innerHTML='<div class="rail"><h2>Move list</h2><button>Close</button></div><div class="moves">'+(P||"<p>Choose a piece on either board, then choose a marked square.</p>")+'</div><div class="key"><span>Selected</span><span>Move</span><span>Capture</span><span>Last move</span></div>',r.querySelector("button").onclick=()=>r.close(),r.showModal();let U=r.querySelector(".moves");U.scrollTop=U.scrollHeight}function D(I){let{game:P,mode:U,level:z,result:B,history:H}=I,J=P.turn(),se=B.replace("Frost","White").replace("Eclipse","Black")||Bc(J)+(P.inCheck()?" in check":" to move"),pe=U==="pc"?"Bot \xB7 "+z:"Two players";o.dataset.team=J,o.innerHTML=Ou(J+"k")+"<div><small>"+pe+"</small><h1>"+se+"</h1></div>",i.querySelector("#classicDock")||(i.innerHTML='<div class="boardTools"><h2>'+va("board")+'Classic board</h2><button id="flipBoard" aria-label="Flip classic board" title="Flip classic board">'+va("flip")+'</button><button id="swapBoard"></button></div><div id="classicDock"><div id="teamB" class="player"></div><div id="teamW" class="player"></div></div><output id="boardHint" aria-live="polite"></output><div class="matchActions"><button id="moveLog">'+va("list")+'Moves</button><button data-mode="">'+va("home")+'<em></em></button></div><div id="outcome"></div>',i.querySelector("#classicDock").append(a),i.querySelector("#flipBoard").onclick=()=>{c=!c,b()},i.querySelector("#swapBoard").onclick=()=>{u=!u,x()},i.querySelector("#moveLog").onclick=C,b(),x());let ue={w:[],b:[]};for(let me of H)me.captured&&ue[me.color].push(me.captured);for(let me of["b","w"]){let Ce=i.querySelector(me==="b"?"#teamB":"#teamW");Ce.classList.toggle("active",me===J&&!B),Ce.innerHTML='<div class="teamDot"></div>'+Bc(me)+'<span class="faction">'+(me==="w"?"Frost":"Eclipse")+'</span><div class="pieces" aria-label="Captured '+(ue[me].map(te=>Si[te]).join(", ")||"none")+'">'+ue[me].map(te=>Ou((me==="w"?"b":"w")+te)).join("")+'</div><strong id="time'+me+'">\u221E</strong>'}i.querySelector(".matchActions em").textContent="Menu",i.querySelector("#outcome").innerHTML=B?'<button class="primary" id="again">Rematch</button>':"",A(I)}function F(I){m&&_({pointerId:m.id}),l=null,f=null,u=!1,c=I==="b",S(""),y(c?"e7":"e2"),document.body.classList.remove("classic-main"),b(),i.querySelector("#classicDock")&&x()}return{mount:D,update:A,inspect:S,reset:F,get large(){return u}}}$e();var Yi=document.querySelector("dialog");function Jp(){Yi.innerHTML=`<form><small>GAME SETTINGS</small><h2>Time per player</h2>
 <select id="minutes"><option value="0">Untimed</option><option value="3">3 minutes</option><option value="5">5 minutes</option><option value="10">10 minutes</option></select>
 <span>Applies to computer and two-player games.</span>
 <h2>Battle presentation</h2>
 <div class="fields">
 <label>Combat<select id="speed"><option value="6400">Full cinematic</option><option value="3200">Fast</option><option value="0">Skip</option></select></label>
 <label>Playback<select id="playback"><option value=".75">0.75\xD7</option><option value="1">1\xD7</option><option value="1.25">1.25\xD7</option><option value="1.5">1.5\xD7</option><option value="2">2\xD7</option></select></label>
 <label>Graphics<select id="quality"><option value="auto">Balanced</option><option value="high">High</option><option value="low">Performance</option></select></label>
 <label>Effects<select id="effects"><option value="full">Full</option><option value="low">Reduced</option></select></label>
 </div>
 <span>Performance mode reduces effects and turns off arena shadows. Choose Skip to play without capture scenes.</span>
 <hr><button>Save settings</button> <button type="button">Cancel</button></form>`;let i=Yi.querySelector("#minutes"),e=Yi.querySelector("#speed");i.value=localStorage.minutes||"0",e.value=localStorage.speed==="0"?"0":["2100","3200"].includes(localStorage.speed)?"3200":"6400";let t=["playback","quality","effects"].map(n=>Yi.querySelector("#"+n));for(let n of t)n.value=localStorage[n.id]||{playback:"1",quality:"auto",effects:"full"}[n.id];Yi.querySelector("form").onsubmit=n=>{n.preventDefault(),localStorage.minutes=i.value,localStorage.speed=e.value;for(let s of t)localStorage[s.id]=s.value;Yi.close()},Yi.querySelector("[type=button]").onclick=()=>Yi.close(),Yi.showModal()}var jr,zu;function Vu(i,e=0){let t=Number(localStorage.minutes||0)*6e4;jr=i||{w:t,b:t},zu=performance.now()+e}function jp(i=0){zu=performance.now()+i}function Ma(i,e,t=!1){if(!jr||!jr.w&&!jr.b)return!1;let n=performance.now();for(let s of["w","b"]){let r=Math.max(0,jr[s]-(e&&i===s?Math.max(0,n-zu):0));t&&(jr[s]=r);let o=document.getElementById("time"+s),a=Math.ceil(r/1e3);if(o){let l=Math.floor(a/60)+":"+String(a%60).padStart(2,"0");o.textContent!==l&&(o.textContent=l),o.classList.toggle("urgent",a<=20)}if(r===0&&i===s)return!0}return!1}function Qp(){let i=document.createElement("div");i.className="confetti",document.body.append(i);for(let e=0;e<54;e++){let t=document.createElement("div");i.append(t),t.animate([{transform:"translate(0,0)"},{transform:"translate("+(Math.random()-.5)*110+"vw,-"+(10+Math.random()*38)+"vh) rotate(280deg)",offset:.36},{transform:"translate("+(Math.random()-.5)*120+"vw,65vh) rotate(700deg)",opacity:0}],{duration:1600+Math.random()*900,fill:"forwards"})}setTimeout(()=>i.remove(),2600)}$e();$e();var ds=[["Recruit","Beginner",1,0,30,490,.65,"Learning the moves"],["Squire","Novice",1,0,35,280,.42,"Chases easy captures"],["Warrior","Easy",1,0,40,145,.25,"Attacks before defending"],["Ranger","Casual",2,0,80,125,.17,"Spots simple threats"],["Knight","Normal",2,0,110,65,.09,"Balances attack and defense"],["Sentinel","Tricky",2,1,170,48,.05,"Looks for counterattacks"],["Archmage","Hard",3,1,280,34,.025,"Sets up tactical traps"],["Marshal","Advanced",3,2,400,23,.01,"Calculates exchanges"],["Warlord","Expert",4,2,600,15,0,"Punishes loose pieces"],["High Regent","Elite",4,3,850,9,0,"Plans forcing sequences"],["Dragon King","Master",5,3,1200,4,0,"Seeks longer combinations"],["Eclipse Emperor","Legendary",6,4,1750,0,0,"Deepest search and sharpest tactics"]].map(([i,e,t,n,s,r,o,a])=>({name:i,level:e,depth:t,extension:n,ms:s,noise:r,oversight:o,style:a}));var Qr=document.querySelector("dialog"),ba=()=>ds.findIndex(i=>i.level===eo.level),Sa=()=>ds[ba()].name,eo={level:ds.some(i=>i.level===localStorage.level)?localStorage.level:"Normal"};function em(){let i=JSON.parse(localStorage.defeatedBots||"[]"),e=ba();return`
 <div class="rail"><h1>Play chess</h1><button id="armory" data-mode="forge">\u265C Armory</button></div>
 <div class="botPicker">
 <label for="botLevel">Computer level <strong>${e+1} / ${ds.length}</strong></label>
 <select id="botLevel" aria-label="Bot difficulty">${ds.map(({name:t,level:n},s)=>'<option value="'+n+'" '+(n===eo.level?"selected":"")+">"+(s+1)+" \xB7 "+n+" \u2014 "+t+(i.includes(n)?" \u2713":"")+"</option>").join("")}</select>
 <div class="strength" aria-hidden="true">${ds.map((t,n)=>'<b class="'+(n<=e?"lit":"")+'"></b>').join("")}</div>
 <span>${ds[e].style}</span></div>
 <button class="primary" data-mode="pc"><i>\u265E</i><div>Play vs computer<span>${Sa()} \xB7 You play White</span></div></button>
 <button data-mode="local"><i>\u265F</i><div>Two players<span>Share this device</span></div></button>
 <button id="history">Match history</button><button id="settings">\u2699 Game settings</button>`}var tm=()=>JSON.parse(localStorage.records||"[]");function kc(i,e,t,n){e==="pc"&&t.startsWith("Frost wins")&&(localStorage.defeatedBots=JSON.stringify([...new Set([...JSON.parse(localStorage.defeatedBots||"[]"),eo.level])]));let s={played:Date.now(),opponent:n||(e==="pc"?"Bot \xB7 "+Sa()+" / "+eo.level:"Two players"),outcome:t,moves:i.history().join(" ")};localStorage.records=JSON.stringify([s,...tm()].slice(0,30))}function nm(){Qr.innerHTML="<small>RECENT GAMES</small><h1>Match history</h1><button>Close</button>",Qr.querySelector("button").onclick=()=>Qr.close();let i=tm().sort((e,t)=>t.played-e.played).slice(0,30);for(let e of i){let t=document.createElement("details");t.innerHTML="<summary><strong></strong><span></span></summary><p></p>",t.querySelector("strong").textContent=e.outcome+" \xB7 "+e.opponent,t.querySelector("span").textContent=new Date(e.played).toLocaleString(),t.querySelector("p").textContent=e.moves||"No moves played",Qr.append(t)}i.length||Qr.insertAdjacentHTML("beforeend","<p>Finish a game to see its result and moves here.</p>"),Qr.showModal()}$e();$e();var wa=O,Hu=Dt.clamp;function Gu(i,e,t){let n=new wa(i.s,0,0);i.shoulder.quaternion.setFromUnitVectors(n,e.normalize()),i.elbow.quaternion.setFromUnitVectors(n,t.normalize().applyQuaternion(i.shoulder.quaternion.clone().invert()))}function fs(i,e){let t=e.s>0?i.arm:i.shield;t.position.copy(e.hand.position).applyQuaternion(e.elbow.quaternion).add(e.elbow.position),t.position.applyQuaternion(e.shoulder.quaternion).add(e.shoulder.position),t.position.applyQuaternion(i.spine.quaternion).add(i.spine.position)}function yt(i,e,t,n){let s=i.spine.quaternion.clone().invert(),r=t.clone().sub(i.spine.position).applyQuaternion(s).sub(e.shoulder.position),o=e.elbow.position.length(),a=e.hand.position.length(),l=Hu(r.length(),Math.abs(o-a)+.001,o+a-1e-4),c=r.normalize(),u=new wa(e.s*.8,-1,-.22);u.addScaledVector(c,-u.dot(c)).normalize();let d=(l*l+o*o-a*a)/(2*l),h=c.clone().multiplyScalar(d).addScaledVector(u,Math.sqrt(Math.max(0,o*o-d*d))),f=c.multiplyScalar(l).sub(h),g=e.shoulder.quaternion.clone(),y=e.elbow.quaternion.clone();Gu(e,h,f),e.shoulder.quaternion.slerp(g,1-n),e.elbow.quaternion.slerp(y,1-n),fs(i,e)}function ps(i,e,t,n,s=0,r=0){let o=Math.max(.052,.34-t-n),a=Hu(Math.hypot(o,e),.041,.34),l=Math.acos(Hu((a*a-.15**2-.19**2)/.057,-1,1)),c=-Math.atan2(e,o)-Math.atan2(.19*Math.sin(l),.15+.19*Math.cos(l));i.thigh.rotation.set(c,0,s,"ZXY"),i.knee.rotation.x=l,i.ankle.rotation.set(r-c-l,0,-s)}function $i(i,e=0,t=0,n=0,s=0){let{arm:r,weapon:o}=i,a=o==="Hammer",l=o==="Lance",c=o==="Staff"||o==="Scepter",u=o==="Greatsword",d=(a||u)&&i.guard==="None",h=d?.081:c?.267:.239,f=a?.598:c?.56:u?.57:.551,g=a?.036:c?.046:u?.052:.107,y=new wa(h+.016*e,f+t*.048+s*.08,.123+(d?.056:0)-g*e);if(yt(i,i.sides[1],y,1),r.rotation.set((a?.19:l?.75:c?.08:u?.17:.31)-n*(a?.59:.3)+s*.58,a?-.51:l?.38:-.17,(d?-.73:c?-.24:-.37)+.09*e,"YXZ"),d){let m=r.position.clone().add(new wa(0,a?.141:.094,0).applyQuaternion(r.quaternion));yt(i,i.sides[0],m,1)}else yt(i,i.sides[0],new wa(-.221,.544+.036*t,(i.guard==="None"?.077:.167)+e*g),1);i.shield.rotation.set(-.12-n*.28,-.32,.074*e)}$e();var Wu=new Map,im=new Vn({vertexColors:!0,metalness:.44,roughness:.29,fog:!1});im.onBeforeCompile=i=>{i.vertexShader=`attribute float enamel; varying float lightVein;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lightVein=enamel;`),i.fragmentShader=`varying float lightVein;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 r=reflect(-normalize(vViewPosition),normal);
 float shine=smoothstep(.87,.996,abs(dot(r,normalize(vec3(.46,.79,.44)))));
 float strip=pow(max(0.,1.-abs(r.y+.28)),19.);
 float metal=smoothstep(.024,.23,max(diffuseColor.r,diffuseColor.b));
 outgoingLight+=metal*(.08+shine*.59+strip*.27)*mix(diffuseColor.rgb,vec3(.76,.87,1.),.27);
 outgoingLight+=lightVein*(1.28*diffuseColor.rgb+vec3(.035));
 #include <opaque_fragment>`)};var qu={Sword:.442,Greatsword:.604,Hammer:.437,Lance:.746,Staff:.567,Scepter:.518};function zc(i,e,t,n){if(e==="None")return;let s=e+n+t;Wu.has(s)||Wu.set(s,Pv(e,t,n));let r=new Qe(Wu.get(s),im);return r.castShadow=!0,i.add(r),r}function Pv(i,e,t){let n=e?14019583:12694492,s=e?7967926:8549015,r=e?2504278:3219519,o=1053474,a=e?14198117:13009240,l=e?1655419:5249653,c=[],u=[],d=[];function h(T,S,w,A){let b=new nt(A);for(let x of[T,S,w])c.push(...x.map(C=>C*.001)),u.push(b.r,b.g,b.b),d.push(A===t?1:0)}function f(T,S,w,A,b){h(T,S,w,b),h(T,w,A,b)}function g(T,S=12,w="y",A=0,b=0,x=0){let C=([D,F],I)=>{let P=(I+.5)*Math.PI*2/S,U=F*Math.cos(P),z=F*Math.sin(P);return w==="y"?[A+U,b+D,x+z]:[A+U,b-z,x+D]};for(let D=1;D<T.length;D++)for(let F=0;F<S;F++){let I=T[D-1],P=T[D];f(C(I,F),C(P,F),C(P,F+1),C(I,F+1),P[2])}}function y(T,S,w,A,b=2,x=n){let C=T.map(([I,P])=>new Me(I,P)),D=new na(new zr(C),{depth:w,bevelEnabled:!!b,bevelSize:b,bevelThickness:b,bevelSegments:1}),F=D.attributes.position;for(let I=0;I<F.count;I+=3){let P=[0,1,2].map(U=>[F.getX(I+U),F.getY(I+U),S+F.getZ(I+U)]);h(...P,I<D.groups[0].count?A:x)}D.dispose()}function m(T,S,w,A,b,x,C=t){let D=[T,S+b,w],F=[T+A,S,w],I=[T,S-b,w],P=[T-A,S,w],U=[T,S,w+x];h(P,I,U,C),h(I,F,U,C),h(F,D,U,C),h(D,P,U,C)}function p(T,S,w,A){m(T,S,w,30*A,42*A,10*A,a),m(T,S,w+6*A,22*A,33*A,12*A,o),m(T,S,w+11*A,16*A,26*A,15*A)}function M(T){return[...T,...T.slice(1,-1).reverse().map(([S,w])=>[-S,w])]}function v(T,S,w,A,b=6){for(let x=0;x<b;x++){let C=x*2*Math.PI/b,D=(F,I)=>[T+F*Math.cos(C)-I*Math.sin(C),S+F*Math.sin(C)+I*Math.cos(C),w];f(D(0,0),D(.58*A,-.052*A),D(A,0),D(.58*A,.052*A),t);for(let F of[-1,1])h(D(.44*A,0),D(.68*A,.17*A*F),D(.58*A,0),t)}}if(i==="Grip"){for(let T=0;T<4;T++){let S=T*17-26,w=33-Math.abs(T-1.7)*2;g([[S-8,15],[S-8,w-3,o],[S-5,w,r],[S+4,w,r],[S+7,w-2,s],[S+8,14,o]],10),y([[-13,S-5],[8,S-6],[15,S],[8,S+5],[-13,S+5]],w-2,2,r,1,s)}y([[-18,24],[-9,35],[15,21],[27,7],[19,-2]],25,8,r,2,s)}else if(i==="Kite"||i==="Round"){if(i==="Kite"){let T=M([[0,192],[84,146],[161,128],[145,-24],[96,-118],[0,-212]]);for(let[S,w,A,b]of[[1,26,r,6],[.96,44,n,3],[.87,56,a,2],[.83,61,l,3],[.72,66,r,2]])y(T.map(([x,C])=>[S*x,S*C]),w,7,A,b,s);for(let S of[-1,1]){y([[S*124,94],[S*84,-40],[S*20,-131],[S*65,-32]],75,3,s,2,n);for(let[w,A]of[[130,103],[119,-22],[82,-90],[55,125]])m(w*S,A,58,5,6,5,a)}}else g([[28,0],[28,148,r],[38,162,s],[49,166,n],[60,153,a],[59,141,o],[65,135,n],[65,125,s],[71,108,l],[72,0,r]],32,"z");v(0,18,80,95,e?6:8),p(0,18,82,.86)}else{let T=i==="Hammer",S=i==="Lance",w=i==="Greatsword",A=T?-198:S?-286:i==="Staff"?-359:w?-159:-109;g([[A-30,0],[A-12,21,s],[A,23,n],[A+6,16,a],[87,14,o],[91,19,s],[95,0,n]]);for(let b=A+9;b<80;b+=16)g([[b,15],[b+4,17,r],[b+9,17,4534852],[b+12,15,r]],10);for(let b of[A+9,-62,60,76])g([[b,15],[b+2,19,a],[b+7,19,s],[b+9,15,n]]);if(p(0,A-9,20,.39),T){g([[78,21],[95,25,n],[103,15,a],[257,18,r],[276,25,s],[283,25,a],[293,21,o],[313,36,n],[345,39,r],[471,32,s],[488,21,a],[515,0,n]]);for(let x=0;x<7;x++)g([[115+x*19,17],[119+x*19,19,s],[121+x*19,16,a]]);let b=[[0,85],[57,85,r],[66,94,a],[78,94,n],[84,81,s],[106,76,o],[112,81,t],[118,81,r],[139,102,s],[151,104,n],[164,94,s],[164,78,o],[174,76,n],[174,0,s]];g(b,8,"z",0,416),g(b.map(([x,C,D])=>[-x,C,D]).reverse().map(([x,C],D)=>[x,C,b[b.length-D]?.[2]]),8,"z",0,416);for(let x=0;x<8;x++){let C=x*Math.PI/4,D=(F,I)=>[F*Math.cos(C)-I*Math.sin(C),416+F*Math.sin(C)+I*Math.cos(C),175];f(D(9,0),D(33,-7),D(67,0),D(33,7),x%2?a:n)}m(0,416,176,19,23,5);for(let x of[-1,1]){let C=(F,I,P)=>[x*P,416+I,F],D=[[0,90],[64,0],[0,-90],[-64,0]];for(let F=0;F<4;F++){let I=D[F],P=D[(F+1)%4];for(let[U,z,B,H]of[[1,.8,76,n],[.8,.68,82,a],[.68,.43,88,l],[.43,0,94,t]]){let J=C(I[0]*U,I[1]*U,B),se=C(P[0]*U,P[1]*U,B),pe=C(P[0]*z,P[1]*z,B+6),ue=C(I[0]*z,I[1]*z,B+6);f(...x>0?[J,se,pe,ue]:[se,J,ue,pe],H)}}}}else if(i==="Staff"||i==="Scepter"){let b=i==="Staff",x=b?464:431;g([[80,16],[104,23,n],[122,14,a],[x-157,11,r],[x-145,20,s],[x-130,22,a],[x-108,18,l],[x-85,38,n],[x-73,36,a],[x-29,0,r]]);for(let C of[-1,1]){let D=b?[[0,-88],[46,-61],[79,-2],[79,46],[51,96],[74,81],[109,21],[98,-48],[48,-102]]:[[0,-98],[29,-57],[54,7],[89,44],[83,-28],[48,-89]];y(D.map(([F,I])=>[C*F,x+I]),-10,20,r,5,n),y(D.map(([F,I])=>[C*F*.94,x+I*.91]),16,2,a,1),m(C*79,x-19,20,11,27,8)}if(!b)for(let C=-2;C<=2;C++){let D=C*21;y([[D-8,x+35],[D*1.48,x+110-Math.abs(C)*14],[D+9,x+35]],-5,10,a,2,n)}g([[-64,0],[-22,37,t],[12,32,l],[67,0,t]],6,"y",0,x),p(0,x-91,36,.68)}else{S&&g([[76,21],[110,28,a],[137,16,s],[417,10,r],[444,19,n],[459,17,a],[474,23,s],[495,0,n]]);let b=S?470:93,x=qu[i]*1e3-b,C=w?43:S?34:31,D=S?[[0,-23],[40,-4],[65,63],[26,38],[0,49]]:[[0,-26],[50,-6],[104,17],[127,52],[85,36],[45,19],[0,36]],F=w?1:.78;y(M(D).map(([U,z])=>[U*F,b+z*F]),-14,28,r,4,n);for(let U of[-1,1])m(U*(S?35:72)*F,b+(S?24:14)*F,19,8,9,6,a);let I=S?[[0,.34],[.32,1.21],[.44,.85],[1,0]]:[[0,1.08],[.14,1.22],[.22,.88],[.74,.72],[1,0]],P=[[-1,0],[-.68,9],[-.28,14],[-.13,11],[.13,11],[.28,14],[.68,9],[1,0]];for(let U of[-1,1])for(let z=1;z<I.length;z++)for(let B=1;B<P.length;B++){let H=(J,se)=>{let[pe,ue]=I[J],[me,Ce]=P[se];return[U*me*C*ue,b+pe*x,U*Ce*Math.min(1,ue*1.35)]};f(H(z-1,B-1),H(z-1,B),H(z,B),H(z,B-1),[n,s,r,t,l,s,n][B-1])}p(0,b+8,19,w?1.23:.92);for(let U=0;U<3;U++)m(0,b+55+24*U,16,7,9,3,U===1?a:t)}}let _=new St;for(let[T,S,w]of[["position",c,3],["color",u,3],["enamel",d,1]])_.setAttribute(T,new gt(S,w));return _.computeVertexNormals(),_}$e();var er={p:"Pawn",n:"Knight",b:"Bishop",r:"Rook",q:"Queen",k:"King"},Lv={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B",k:"\u265A"},Dv={p:"Sword",n:"Sword",b:"Staff",r:"Hammer",q:"Scepter",k:"Greatsword"},sm={Frost:"#2bcaff",Eclipse:"#af57ff",Jade:"#1ee5a6",Amethyst:"#b181ff",Sun:"#ffbf44",Rose:"#ff68ac"},rm=i=>({dye:i[0]==="w"?"Frost":"Eclipse",weapon:Dv[i[1]],crest:"Original",shield:i[1]==="p"?"Kite":i[1]==="r"?"Round":"None",size:100,name:""}),Sn=JSON.parse(localStorage.crownModels||'{"items":[],"active":{}}'),Vc=i=>Sn.items.find(e=>e.id===Sn.active[i]&&e.key===i)||rm(i),om=i=>sm[i.dye],Ot="wr",tn;function am(i,e,t){function n(){e(Ot,tn)}function s(){let r=(u,d,h)=>"<label>"+d+'<select id="'+u+'">'+h.map(f=>"<option"+(tn[u]===f?" selected":"")+">"+f+"</option>").join("")+"</select></label>";i.innerHTML=`<div class="rail"><small>ARMORY</small><button data-mode="">\u2190 Menu</button></div>
 <div class="levels">${["Frost","Eclipse"].map((u,d)=>'<button data-team="'+"wb"[d]+'" aria-pressed="'+("wb"[d]===Ot[0])+'">'+u+"</button>").join("")}</div>
 <div class="classes">${Object.keys(er).map(u=>'<button data-piece="'+u+'" aria-label="'+er[u]+'" title="'+er[u]+'" aria-pressed="'+(Ot[1]===u)+'">'+Lv[u]+"</button>").join("")}</div>
 <div class="rail"><h1>${er[Ot[1]]}</h1><button id="march">\u25B6 Walk</button></div>
 <div class="swatches">${Object.entries(sm).map(([u,d])=>'<button aria-label="'+u+' armor" title="'+u+'" data-dye="'+u+'" style="--dye:'+d+'" aria-pressed="'+(tn.dye===u)+'"></button>').join("")}</div>
 <div class="fields">${r("weapon","Weapon",["Sword","Greatsword","Lance","Hammer","Staff","Scepter"])}${r("crest","Helmet",["Original","Wings","Horns","Halo"])}${r("shield","Guard",["None","Kite","Round"])}
 <label>Build<input id="size" type="range" min="85" max="115" value="${tn.size}"></label></div>
 <input id="design" aria-label="Design name" maxlength="24" placeholder="Name your design">
 <div class="rail actions"><button class="primary" id="save">Save & equip</button><button id="restore">Default</button></div>
 <div class="rail"><select id="saved" aria-label="Saved designs"><option value="">My designs (${Sn.items.length})</option></select><button id="remove">Delete</button></div>
 <span id="notice" role="status">Saved on this device. Choose a design to edit it.</span>`;let o=u=>i.querySelector("#"+u),a=o("saved");for(let u of Sn.items)a.add(new Option(er[u.key[1]]+" \xB7 "+u.name+(Sn.active[u.key]===u.id?" \u2713":""),u.id));a.value=tn.id||"",o("remove").disabled=!tn.id,o("design").value=tn.name,o("design").oninput=u=>tn.name=u.target.value;function l(u,d=Vc(u)){Ot=u,tn={...d},s(),n()}a.onchange=()=>{let u=Sn.items.find(d=>d.id===a.value);u?l(u.key,u):l(Ot,rm(Ot))},i.querySelectorAll("[data-team]").forEach(u=>u.onclick=()=>l(u.dataset.team+Ot[1])),i.querySelectorAll("[data-piece]").forEach(u=>u.onclick=()=>l(Ot[0]+u.dataset.piece)),i.querySelectorAll("[data-dye]").forEach(u=>u.onclick=()=>{tn.dye=u.dataset.dye,s(),n()});for(let u of["weapon","shield","crest","size"])o(u).oninput=d=>{tn[u]=u==="size"?Number(d.target.value):d.target.value,n()};o("march").onclick=t;let c=()=>localStorage.crownModels=JSON.stringify(Sn);o("save").onclick=()=>{let u=tn.name.trim()||tn.dye+" "+er[Ot[1]],d=Sn.items.find(g=>g.key===Ot&&g.name===u),h=d?.id||Date.now().toString(36),f={...tn,name:u,id:h,key:Ot};d?Object.assign(d,f):Sn.items.push(f),Sn.active[Ot]=h,c(),l(Ot,f),o("notice").textContent="Equipped for "+(Ot[0]==="w"?"Frost":"Eclipse")+" \xB7 "+er[Ot[1]]+". Rename to save a copy."},o("restore").onclick=()=>{delete Sn.active[Ot],c(),l(Ot)},o("remove").onclick=()=>{if(tn.id){if(o("remove").textContent==="Delete"){o("remove").textContent="Confirm";return}Sn.items=Sn.items.filter(u=>u.id!==tn.id),Sn.active[Ot]===tn.id&&delete Sn.active[Ot],c(),l(Ot)}}}tn={...Vc(Ot)},s(),n()}var to={};async function cm(){await Promise.all(["w","b"].flatMap(i=>[..."prnbqk"].map(async e=>{let t=i+e,[n,s]=await Promise.all([fetch("./assets/"+t+".bin").then(c=>{if(!c.ok)throw Error(t);return c.arrayBuffer()}),new oa().loadAsync("./assets/"+t+".webp")]),r=new DataView(n).getUint32(0,!0),o=new Int16Array(n,4,r*8),a=new St,l=0;for(let[c,u]of[["position",3],["normal",3],["uv",2]]){let d=new Float32Array(u*r);for(let h=0;h<r;h++)for(let f=0;f<u;f++)d[u*h+f]=o[h*8+l+f]/28e3;a.setAttribute(c,new Lt(d,u)),l+=u}a.setIndex(new Lt(new Uint16Array(n,4+r*16),1)),s.anisotropy=4,s.colorSpace=Pt,to[t]={geo:a,map:s}})))}async function hm(){let i=await fetch("./assets/board.bin");if(!i.ok)return;let e=await i.arrayBuffer(),t=new DataView(e),n=0;for(let s of"wb")for(let r of"prnbqk"){let o=t.getUint32(n,!0);n+=4,to[s+r].indices=new Lt(new Uint16Array(e,n,o),1),n+=o*2}}function um(i,e){let t=to[i.key];if(e&&t.indices&&!t.proxy){t.proxy=new St;for(let[n,s]of Object.entries(t.geo.attributes))t.proxy.setAttribute(n,s);t.proxy.setIndex(t.indices)}i.mesh.geometry=e&&t.proxy?t.proxy:t.geo}var Uv={wp:[.725,.397],wr:[.7,.469],wn:[.693,.427],wb:[.69,.422],wq:[.713,.431],wk:[.683,.425],bp:[.717,.441],br:[.697,.478],bn:[.688,.42],bb:[.696,.433],bq:[.714,.427],bk:[.7,.412]},nn=Dt.smoothstep;function Nv(i,e){let[t,n]=Uv[i],s=to[i].geo,r=[];function o(d,h,f,g){let y=new Or;return d.add(y),y.position.set(h,f,g),r.push(y),y}let a=o(e,0,0,0),l=[-1,1].map(d=>{let h=o(a,.097*d,.425,0),f=o(h,.009*d,-.15,0),g=o(a,d*.142,t,0),y=o(g,d*(n*.65-.142),0,0),m=o(y,d*n*.245,0,0);return{thigh:h,knee:f,shoulder:g,elbow:y,hand:m,s:d}}),c=o(a,0,.45,0),u=o(c,0,.333,0);for(let d of l)c.add(d.shoulder),d.shoulder.position.y-=.45,d.ankle=o(d.knee,0,-.19,0);if(!s.attributes.skinIndex){let d=s.attributes.position;for(let g of[-1,1]){let y=new O,m=0;for(let p=0;p<d.count;p++)d.getX(p)*g>n*.89&&(y.add(new O().fromBufferAttribute(d,p)),m++);if(m){y.divideScalar(m);for(let p=0;p<d.count;p++){let M=d.getX(p)*g,v=nn(M,n*.46,n*.897);v!==0&&(d.setY(p,d.getY(p)-(y.y-t)*v),d.setZ(p,d.getZ(p)-y.z*v))}}}let h=new Uint16Array(d.count*4),f=new Float32Array(h.length);for(let g=0;g<d.count;g++){let y=d.getX(g),m=d.getZ(g),p=Math.abs(y),M=d.getY(g),v=y<0?1:6,_=g*4;if(M<.47){let S=(1-.84*Math.max(nn(Math.abs(m),.06,.095)*nn(M,.26,.32)*(1-nn(p,.048,.086)),nn(-m,.062,.105)*nn(M,.13,.21)))*nn(p,0,.048),w=(1-nn(M,.31,.46))*S,A=1-nn(M,.24,.31);h[_+1]=v,h[_+2]=v+1,f[_]=1-w,f[_+1]=w*(1-A),f[_+2]=w*A;let b=1-nn(M,.063,.13);h[_+3]=y<0?13:14,f[_+3]=f[_+2]*b,f[_+2]*=1-b}else{let T=nn(p,.123,.211)*(1-nn(Math.abs(M-t),.064,.132)),S=nn(p,n*.6,n*.697),w=nn(p,n*.795,n*.87);if(h[_+1]=v+2,h[_+2]=v+3,h[_+3]=v+4,f[_]=1-T,f[_+1]=T*(1-S),f[_+2]=T*S*(1-w),f[_+3]=T*w,h[_]=11,M>.765&&p<.138){let A=nn(M,.765,.824)*(1-nn(p,.1,.138));h[_+3]=12,f[_+3]=f[_]*A,f[_]-=f[_+3]}M<.55&&(h[_+3]=0,f[_+3]=f[_]*(1-nn(M,.47,.55)),f[_]-=f[_+3])}}s.setAttribute("skinIndex",new Lt(h,4)),s.setAttribute("skinWeight",new Lt(f,4))}return e.updateMatrixWorld(!0),{sides:l,spine:c,head:u,skeleton:new Ho(r)}}var Xu=new Map;function Yu(i,e,t=!1){let n=i+e+(t?"_fall":"");if(Xu.has(n))return Xu.get(n);let s=new Vn({map:to[i].map,side:Vt,roughness:.48,metalness:.16,fog:!1});return s.userData.burn={value:0},s.userData.power={value:1},s.onBeforeCompile=r=>{r.uniforms.burn=s.userData.burn,r.uniforms.power=s.userData.power,r.vertexShader=`varying vec3 restPoint;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
restPoint=position;`),r.uniforms.tint={value:new nt(e)},r.uniforms.original={value:(i[0]==="w"?e==="#2bcaff":e==="#af57ff")?1:0},r.fragmentShader=`varying vec3 restPoint; uniform float burn; uniform float power; uniform vec3 tint; uniform float original;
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
 }`)},Xu.set(n,s),s}var Fv=new zn,Ov=new en(1,1,1,10),Bv=new en(0,1,1,8),dm=new Uint8Array(4096*4);for(let i=0;i<4096;i++){let e=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5);dm.set([255,255,255,Math.round(255*(1-nn(e,9,32)))],i*4)}var Zu=new Fi(dm,64,64);Zu.magFilter=Fn;Zu.needsUpdate=!0;var kv=new ci(1.29,32),zv=new _t({map:Zu,color:198425,transparent:!0,opacity:.66,depthWrite:!1}),Vv=[14848255,7793407].map(i=>new _t({color:i})),lm=new hi(1,.052,6,32),$u=new Map;function Hv(i,e,t){if(!$u.has(e)){let s=function(r,o,a,l,c,u,d,h,f=0){let g=new Qe(r,{color:new nt(o)});return g.position.set(a,l,c),g.scale.set(u,d,h),g.rotation.z=f,n.add(g),g},n=new mt;t(s),n.children.length&&Xi(n,"equipment"+e),$u.set(e,n)}i.add($u.get(e).clone())}function fm(i,e){let t=i[1],n=om(e),s=i[0]==="w",r=new mt,o=new mt;r.add(o);let{sides:a,spine:l,head:c,skeleton:u}=Nv(i,o),d=new Vo(to[i].geo,Yu(i,n));r.dissolve=_=>{_>0&&d.material.userData.burn.value===0&&(d.material=Yu(i,n,!0)),d.material.userData.burn.value=_},d.castShadow=!0,d.frustumCulled=!1,d.bind(u,new lt),o.add(d);let h=new mt,f=new mt,g=new mt;o.add(h,f,g);let y={p:.95,r:1.29,n:1.19,b:1.29,q:1.37,k:1.46}[t];o.scale.set(y*e.size/100,y,y),Object.assign(r,{t,key:i,dye:n,body:o,arm:h,shield:f,base:g,sides:a,mesh:d,spine:l,head:c,guard:e.shield,legs:a.map(_=>_.thigh),weapon:e.weapon});let m=s?14872063:11577036,p=s?5267847:4470102,M=new Qe(kv,zv);M.rotation.x=-Math.PI/2,M.position.y=.009,M.scale.set(.35,.32,1),r.add(M),r.shadow=M;let v=new Qe(lm,Vv[Number(s)]);return v.rotation.x=Math.PI/2,v.position.y=.014,v.scale.setScalar(.296/y),g.add(v),Hv(c,n+e.crest+i[0],_=>{for(let T of[-1,1]){if(e.crest==="Wings")for(let S=0;S<4;S++)_(Fv,S%2?m:n,T*(.098+S*.018),.906+S*.018,-.02,.023,.105,.034,-T*(.3+S*.21));e.crest==="Horns"&&(_(Ov,p,T*.118,.908,0,.036,.116,.036,-T*1.12),_(Bv,m,T*.171,.99,0,.038,.155,.037,-T*.19))}e.crest==="Halo"&&(_(lm,n,0,1.054,0,.155,.155,.155).rotation.x=1.37)}),c.children[0].position.y=-.783,zc(h,e.weapon,s,n),r.glove=zc(h,"Grip",s,n),a[1].hand.scale.x=.19,zc(f,e.shield,s,n),t==="r"&&f.scale.set(1.46,1.75,1),r.power=_=>{d.material=Yu(i,n,!0),d.material.userData.power.value=_,r.spent||(r.spent=h.children[0].material.clone(),h.children[0].material=r.spent),r.spent.color.setScalar(.065+.935*_)},r.tip=qu[e.weapon],$i(r),r}$e();var qc=ah(Hc());$e();$e();var Wv=new O(0,1,0),gs=Dt.smoothstep,qv=matchMedia("(prefers-reduced-motion: reduce)");function pm(i,e){for(let t of e){let n=t.last?.07:.044,s=(i-t.at)/n;if(Math.abs(s)<1)return i-n*s*(1-s*s)**2*(t.last?.88:.55)}return i}var Xv={level:[.33,1,.39,-.19,.1],siege:[.12,1.04,.49,-.35,.06],vault:[-.22,1.13,.56,-.22,.02],low:[-.31,1.08,.31,-.25,.05],speed:[.29,1.05,-.62,.39,.085],hero:[-.26,1.09,.7,-.37,.06],spell:[.4,1.14,.79,-.48,.08],sky:[.69,1.19,-1.04,.56,.01],orbit:[.27,1.13,1.12,-.56,.08],flank:[.06,1.02,-.73,.42,.05],high:[.89,1.14,.42,-.27,.11],storm:[-.1,1.15,-.95,.48,.025]};function mm(i,e,t,n,s){let{a:r,d:o,plan:a}=i,[l,c,u,d,h]=Xv[a.camera],f=qv.matches||a.reduced,g=gs(e,0,.097)*(1-gs(e,.917,1)),y=gs(e,.54,.712)*(1-gs(e,.726,.806)),m=gs(e,.722,.826),p=gs(e,.849,.915),M=f?0:(d+u*gs(e,.09,.85)+.06*Math.sin(e*8))*a.flip,v=t.mid.clone(),_=t.liftA+t.liftD,T="bqrk".includes(r.t)||"bqkr".includes(o.t);v.y+=.042*y-.026*m+(T?.123:.034),v.lerp(r.position.clone().setY((a.victory==="raise"?.735:.587)*r.body.scale.y),p);let S=Math.max(r.body.scale.y+t.liftA,o.body.scale.y+t.liftD),w=1.19+.29*_,A=Math.max((T?2.65:2.4)*S,(r.position.distanceTo(o.position)+w)*1.74/n.aspect),b=Math.max(r.body.scale.y*(a.victory==="raise"?2.83:2.42),1.84/n.aspect),x=Dt.lerp(A*c*(1-h*y+.09*m),b,p),C=t.side.clone().negate().applyAxisAngle(Wv,M),D=v.clone().addScaledVector(C,x);if(D.y+=f?.43:Math.max(-v.y+.17,l+.28*_+.39*m-.52*p),!f&&!t.miss&&t.age>=0){let F=(1-gs(t.age,0,.038))*(t.heavy?.041:t.last?.026:.012);D.addScaledVector(t.axis,Math.cos(382*e)*F),D.y+=F*Math.sin(457*e)}return n.position.lerp(D,g),s.lerp(v,g),g}$e();$e();var Ju=ah(Hc());$e();var Ku=new Map;function In(i,...e){let t=["spine","arm"].map((s,r)=>{let o=e.flatMap(a=>new un().setFromEuler(new On(...a.slice(r*3,r*3+3),"YXZ")).toArray());return new ki(s+".quaternion",[0,.36,.68,1],o)}),n=new ra(i,1,t);Ku.set(i,n.tracks.map(s=>s.createInterpolant()))}In("cut",[0,.08,0,.4,0,-.4],[-.15,.84,-.26,-.65,0,-1.5],[.25,-.6,.13,1.2,0,.24],[.15,-.9,.28,1.6,0,1.1]);In("reverse",[0,-.2,0,.38,0,-.4],[.1,-.88,.23,1,0,1.47],[.2,.43,-.12,1.46,0,-.34],[.08,.71,-.23,1.1,0,-1.27]);In("low",[.1,.1,0,.8,0,-.41],[.46,.65,-.22,2.33,0,-.78],[.32,-.45,.12,1.12,0,.22],[-.14,-.75,.1,.3,0,.7]);In("point",[0,0,0,.49,0,-.4],[-.16,.61,-.09,1.55,0,-.34],[.39,-.56,.04,1.48,0,.09],[.25,-.48,.12,1.61,0,.08]);In("overhead",[0,0,0,.26,0,-.3],[-.4,.38,-.12,-1.1,-.3,-.62],[.51,-.3,.24,1.8,0,.03],[.67,-.44,.19,2.29,0,.03]);In("ram",[.16,0,0,.3,0,-.6],[.33,-.46,-.2,.15,.3,-.9],[.37,.43,.17,.22,.4,-1],[.26,.61,.17,.36,.2,-.9]);In("invoke",[0,.1,0,.08,0,-.31],[-.22,.38,-.12,-.36,0,-.49],[.14,-.29,.06,.85,0,.12],[.21,-.38,.05,1.1,0,.17]);In("ascend",[0,0,0,.23,0,-.25],[-.24,-.39,.21,-.25,0,-1.2],[-.15,.25,.05,.09,0,-.15],[.11,.41,.02,.28,0,.05]);In("broken",[0,0,0,.4,0,-.4],[-.53,.17,.23,1.35,0,-.71],[.49,.07,.35,1.73,0,-1.4],[.37,-.11,.4,2,0,-1]);In("kneel",[0,0,0,.31,0,-.4],[-.08,-.2,.13,.86,0,-.31],[.24,.05,.13,1.25,0,-.61],[.41,.04,.09,1.46,0,-.57]);In("salute",[.2,-.28,.1,1,0,-.7],[-.09,.21,-.09,.41,0,.1],[-.14,.17,-.05,.01,0,.25],[0,0,0,.12,0,.1]);In("land",[.36,-.41,.22,1.7,0,-.65],[.49,-.69,.23,2,0,-1],[.23,-.48,.14,1.44,0,-1.06],[0,-.16,.07,.59,0,-.82]);In("lower",[.2,-.25,.1,.85,0,.5],[.14,.33,-.04,1.55,0,-.6],[.05,.24,-.04,2.27,0,-.4],[0,.17,0,2.16,0,-.4]);In("raise",[.1,.14,.12,.72,0,-.63],[-.01,.21,-.1,.06,0,-.4],[-.25,.45,-.15,-.33,0,-.44],[-.18,.32,-.1,-.05,0,-.32]);var Yv={riposte:"reverse",staff:"reverse",spin:"reverse",cross:"reverse",rise:"low",joint:"low",sweep:"low",thrust:"point",dash:"point",punch:"point",pierce:"point",bash:"ram",charge:"ram",catch:"ram",vault:"overhead",crush:"overhead",slam:"overhead",cleave:"overhead",thunder:"overhead",dive:"overhead",seal:"ascend",nova:"ascend",storm:"ascend",duality:"ascend",meteor:"ascend",bind:"ascend"},gm=new un;function tr(i,e,t,n=1){let[s,r]=Ku.get(e);i.spine.quaternion.slerp(gm.fromArray(s.evaluate(t)),n),i.arm.quaternion.slerp(gm.fromArray(r.evaluate(t)),n)}function _m(i,e,t){let n=Yv[i]??(t?"invoke":"cut");return[t||!["cut","reverse","low"].includes(n)?n:e==="Lance"?"point":e==="Hammer"&&i==="cut"?"overhead":n,n,t?"invoke":"cut"].find(r=>Ku.has(r))}var ju=new Map,$v={w:{storm:3586815,arcane:16761936,spark:15858431,trail:13759999,stone:9296639},b:{storm:16720966,arcane:12608511,spark:16738366,trail:7156060,stone:16068931}},Zi=i=>$v[i.key[0]],Zv=i=>["bolt","blades","seal","chain","beam","nova","shatter","duality","storm","bind","burst","meteor","prism","lance","pierce"].includes(i),Ki=i=>"kn".includes(i.t)?Zi(i).storm:"qb".includes(i.t)?Zi(i).arcane:i.t==="r"?Zi(i).stone:Zi(i).spark;function ht(i,e,t,n,s,...r){let o=ju.get(i)||[],a=r.map(([l,c,u,d,h,f,g=0],y)=>({at:l/100,actor:c,move:u,reply:d,angle:h*Math.PI/180,range:f,push:g,last:y===r.length-1}));o.push({id:i+"-"+(o.length+1),title:e,entrance:t,camera:n,victory:s,beats:a}),ju.set(i,o)}ht("pp","Infantry Duel","march","level","salute",[20,"d","cut","shield",-9,,.23],[34,"a","riposte","shield",6,,.12],[47,"d","thrust","parry",19,,.25],[58,"a","bash","shield",34,,.1],[72,"a","rise","ribs",46]);ht("pb","Warrior Against Magic","brace","siege","lower",[22,"d","bolt","shield",6,1.83],[39,"a","cut","ward",12],[54,"d","staff","shield",-11,,.18],[72,"a","thrust","focus",-28]);ht("nr","Thunder Against Stone","circle","vault","land",[22,"d","bash","sidestep",-38,,.34],[38,"a","dash","shield",-78,,.28],[52,"d","punch","duck",-106,,.5],[72,"a","vault","shoulder",-162]);ht("pp","The Shield Bind","brace","flank","lower",[22,"a","thrust","parry",12],[37,"d","riposte","duck",28,,.26],[54,"a","bash","shield",-4,,.08],[72,"a","cut","shoulder",-24]);ht("pp","Turning the Blade","flank","speed","raise",[21,"d","sweep","sidestep",-24,,.28],[35,"a","cut","shield",-43],[48,"d","cut","shield",-29,,.12],[59,"a","riposte","deflect",-12],[72,"a","thrust","focus",5]);ht("pn","Underdog Victory","ambush","speed","land",[21,"d","dash","sidestep",18,,.61],[36,"d","cut","shield",35,,.46],[55,"a","bash","parry",52,,.21],[72,"a","rise","ribs",72]);ht("pr","Giant Slayer","flank","low","salute",[24,"d","crush","evade",-26,,.24],[41,"a","cut","shield",-58],[54,"d","bash","sidestep",-87,,.19],[72,"a","joint","joint",-134]);ht("pq","Impossible Victory","brace","orbit","raise",[21,"d","bind","trapped",-5,2.03],[36,"a","riposte","ward",-18],[53,"d","blades","shield",-31,1.42],[72,"a","rise","focus",-57]);ht("pk","Fall of a Monarch","rush","hero","lower",[24,"d","thunder","shield",6,,.26],[41,"d","cleave","duck",21,,.41],[56,"a","riposte","deflect",36],[72,"a","thrust","ribs",48]);ht("np","Lightning Execution","rush","speed","lower",[21,"a","dash","shield",-16],[34,"d","thrust","evade",-31,,.22],[46,"a","cut","parry",-47],[57,"a","riposte","shield",-57],[72,"a","cross","ribs",-85]);ht("nn","Elite Sword Duel","circle","speed","land",[19,"a","dash","parry",19],[31,"d","riposte","deflect",38,,.26],[44,"a","spin","duck",59],[57,"d","rise","parry",87,,.26],[72,"a","cross","shoulder",116]);ht("nn","The Passing Cut","ambush","flank","salute",[20,"d","dive","sidestep",-26,,.48],[34,"a","thrust","deflect",-55],[48,"d","spin","parry",-74,,.35],[59,"a","rise","parry",-98],[72,"a","dash","ribs",-134]);ht("nn","Split Second","flank","high","raise",[22,"a","spin","parry",-28],[38,"d","dash","duck",6,,.52],[53,"d","cut","deflect",39,,.24],[72,"a","dive","focus",74]);ht("nb","Speed Against Sorcery","flank","siege","land",[19,"d","bolt","sidestep",22,2.47],[35,"d","bolt","evade",-12,1.87],[53,"a","dash","ward",14],[72,"a","spin","focus",49]);ht("nq","Arcane Blade Duel","rush","orbit","salute",[22,"d","blades","deflect",-27,2.21],[37,"d","blades","parry",-52,1.69],[54,"a","spin","ward",-71],[72,"a","thrust","ribs",-94]);ht("nk","Lightning Rebellion","circle","storm","lower",[21,"d","thunder","parry",34,,.34],[36,"a","rise","deflect",59],[52,"d","cleave","sidestep",81,,.27],[72,"a","dash","focus",126]);ht("bp","Celestial Judgment","invoke","high","salute",[22,"d","thrust","ward",-7,,.58],[38,"a","seal","snare",-22,1.64],[54,"d","cut","ward",-25,,.39],[72,"a","burst","ribs",-12,1.93]);ht("bn","Magic Against Speed","ambush","speed","lower",[23,"d","dash","ward",25,,.72],[38,"a","staff","parry",53,,.47],[54,"a","seal","stagger",64,1.54],[72,"a","beam","focus",86,2.36]);ht("bb","Sorcerer's Duel","float","orbit","raise",[22,"d","bolt","ward",-12,2.25],[37,"a","seal","absorb",-26,1.92],[54,"d","beam","clash",-43,2.37],[72,"a","duality","focus",-64,2.23]);ht("br","Breaking the Fortress","charge","low","raise",[19,"a","bolt","shield",6,2.23,.16],[34,"d","bash","ward",19,,.58],[51,"a","chain","trapped",29,1.52,.44],[72,"a","beam","shoulder",34,2.08,.28]);ht("bq","Battle of Supreme Magic","float","spell","salute",[18,"d","blades","ward",18,2.47],[32,"a","beam","absorb",32,2.24],[46,"d","prism","clash",48,2.56],[57,"a","seal","ward",55,1.83],[72,"a","meteor","focus",71,2.43]);ht("bk","Divine Reckoning","brace","storm","raise",[23,"d","storm","ward",-27,2.09],[42,"d","thunder","absorb",-33,,.38],[56,"a","bind","snare",-49,1.82],[72,"a","lance","focus",-62,2.56]);ht("rp","Fortress Crush","march","low","raise",[23,"d","cut","shield",11,,.21],[42,"a","bash","shield",16],[57,"d","thrust","shield",24,,.11],[72,"a","crush","shoulder",29]);ht("rn","Stopping the Lightning","ambush","flank","land",[21,"d","dash","shield",-29,,.64],[38,"d","spin","shield",-61,,.45],[54,"a","catch","trapped",-75,,.32],[72,"a","sweep","ribs",-88]);ht("rb","Stone Against Magic","brace","siege","lower",[21,"d","bolt","shield",-8,2.38],[37,"d","beam","shield",-14,1.7],[54,"a","bash","ward",-19],[72,"a","slam","ribs",-28]);ht("rr","Clash of Titans","charge","low","raise",[22,"a","bash","shield",-6,,.39],[36,"d","punch","shield",8,,.33],[48,"a","punch","shield",18,,.12],[59,"d","charge","shield",22,,.35],[72,"a","crush","shoulder",34]);ht("rr","The Broken Wall","march","hero","land",[23,"d","bash","shield",16,,.28],[39,"a","sweep","shield",-3],[55,"a","charge","stagger",-22],[72,"a","slam","ribs",-43]);ht("rq","Fortress Breakthrough","rush","storm","salute",[18,"d","blades","shield",18,2.59],[35,"d","nova","shield",31,1.91],[53,"a","charge","ward",45],[72,"a","bash","ribs",49]);ht("rk","Siege of the Throne","march","hero","raise",[21,"d","storm","shield",-7,2.6],[39,"d","thunder","shield",-24,,.24],[58,"a","punch","parry",-32],[72,"a","cleave","shoulder",-43]);ht("qp","Royal Arcane Execution","invoke","level","lower",[22,"a","seal","shield",8,1.96],[39,"d","thrust","ward",16,,.58],[53,"a","bind","snare",25,1.62],[72,"a","pierce","focus",31,1.29]);ht("qn","Arcane Trap","ambush","high","salute",[21,"d","dash","ward",-33,,.65],[39,"d","spin","evade",-68,,.49],[55,"a","chain","trapped",-81,1.76,.23],[72,"a","burst","ribs",-88,2.34]);ht("qb","Supreme Sorcery","float","orbit","raise",[21,"d","beam","absorb",23,2.27],[34,"a","blades","ward",43,1.83],[49,"d","bolt","clash",66,2.23],[59,"a","prism","ward",79,2.01],[72,"a","nova","focus",94,2.13]);ht("qr","Magic Against the Fortress","float","sky","lower",[22,"d","charge","evade",-27,,.62],[37,"a","blades","shield",-62,1.96,.32],[54,"a","prism","stagger",-94,2.32],[72,"a","burst","shoulder",-119,1.87]);ht("qq","Battle of Empresses","sky","sky","raise",[21,"d","prism","ward",-23,2.45],[39,"a","blades","absorb",-45,2.14],[55,"d","duality","clash",-68,2.47],[72,"a","nova","focus",-94,2.42]);ht("qq","Orbit of Crowns","sky","orbit","salute",[19,"a","blades","ward",22,1.92],[33,"d","bind","snare",46,2.27],[47,"a","shatter","clash",68,2.57],[59,"d","beam","absorb",82,2.21],[72,"a","prism","ribs",105,1.83]);ht("qk","Fall of the Thunder Emperor","float","storm","raise",[24,"d","storm","absorb",12,2.54],[42,"d","thunder","ward",36,,.47],[55,"a","prism","deflect",53,1.73],[72,"a","shatter","focus",76,2.48]);ht("kp","Royal Judgment","march","hero","salute",[25,"d","thrust","parry",-13,,.35],[44,"a","cut","shield",-18],[57,"a","rise","deflect",-27],[72,"a","thunder","shoulder",-32]);ht("kn","Thunder Sword Duel","ambush","speed","raise",[19,"d","dash","parry",25,,.57],[31,"d","riposte","deflect",47,,.49],[44,"a","cut","parry",62],[56,"d","spin","parry",87,,.37],[72,"a","thunder","ribs",104]);ht("kb","Thunder Against Celestial Magic","brace","storm","lower",[22,"d","seal","parry",-7,2.1],[39,"d","beam","deflect",-18,1.72],[55,"a","storm","ward",-31,1.44],[72,"a","thunder","focus",-39]);ht("kr","Clash of Giants","charge","low","land",[21,"d","bash","parry",21,,.43],[36,"a","thunder","shield",37],[53,"d","crush","deflect",48,,.27],[72,"a","cleave","shoulder",61]);ht("kq","Storm Against Arcane Power","flank","hero","raise",[19,"d","blades","deflect",-18,2.43],[34,"d","prism","parry",-33,2.17],[49,"a","storm","ward",-45,1.89],[59,"a","storm","stagger",-52,1.5],[72,"a","thunder","focus",-59]);ht("kk","Battle of Monarchs","march","storm","salute",[19,"a","thunder","parry",12],[32,"d","cleave","deflect",24,,.34],[45,"a","riposte","parry",39],[57,"d","storm","absorb",48,1.84],[72,"a","thunder","shoulder",58]);function Qu(i,{preview:e=!1,ordinal:t=0,important:n=!1,options:s=localStorage}={}){let{a:r,d:o}=i,a=r.t+o.t;if(o.t==="k"&&!e)throw Error("Kings are preview opponents only");let l=ju.get(a);if(!l)throw Error("Unknown duel "+a);let c=l[t%l.length],u=i.from.distanceTo(i.to),d=Ju.default.tier(r.t,o.t,u,n),h=["3200","2100"].includes(s.speed),f=Number(s.playback)||1,g=Ju.default.battle(d,h,f),y=s.effects==="low"||s.quality==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches,m=c.beats.map(M=>{let v=i[M.actor],_=v===r?o:r,T=["bash","charge","catch"].includes(M.move),S=T&&v.guard!=="None",w=T&&!S?"punch":M.move,A=M.reply==="shield"&&_.guard==="None"?"parry":M.reply,b=Zv(w),x=["sidestep","duck","evade"].includes(A),C=v.weapon==="Hammer"||v.t==="r";return{...M,source:v,victim:_,move:w,reply:A,magic:b,miss:x,heavy:C,shieldDrive:S,clip:_m(w,v.weapon,b),sound:x?"air":b?"spell":C?"crush":A==="shield"?"guard":"steel",tint:b&&w!=="storm"?Zi(v).arcane:Ki(v)}}),p=Math.min(2.65,Math.max(1.44,u*.37)+(c.entrance==="circle"?.45:0));return{...c,beats:m,opening:p,duration:g,tier:d,reduced:y,preview:e,flip:r.key[0]==="b"?-1:1}}$e();var Gc=[[.0336,.7863,.0552,-.0832,1.2225,.1362,-.2401,1.112,.0762,-.3581,.9925,-.0536,-.4813,1.0393,.1302,.1094,1.1697,.1472,.318,1.1433,.1765,.2198,.9795,.2979,-.181,1.4519,.2106],[.0564,.7749,.0576,-.0805,1.204,.1453,-.2354,1.0915,.0839,-.3435,.9611,-.044,-.4693,.9908,.1415,.1117,1.1511,.1523,.3186,1.1102,.1754,.2213,.9468,.2979,-.1635,1.4393,.2177],[.0741,.7669,.0555,-.0746,1.1882,.157,-.2277,1.0751,.0923,-.3199,.9282,-.03,-.4395,.9345,.1618,.117,1.1349,.1586,.3181,1.0697,.1776,.2203,.9053,.2984,-.154,1.423,.2339],[.0802,.7666,.0473,-.0652,1.1821,.1701,-.2203,1.0732,.1029,-.2882,.9093,-.0135,-.3921,.8916,.1866,.1258,1.1271,.1644,.3178,1.0385,.1829,.2213,.8698,.2987,-.1443,1.4136,.2564],[.0693,.7744,.0344,-.0537,1.1886,.1812,-.2154,1.0886,.1159,-.2632,.9165,.0011,-.3431,.8796,.2094,.1359,1.129,.1659,.3194,1.0247,.1878,.2279,.8482,.2957,-.13,1.4175,.2763],[.0419,.7863,.0202,-.0433,1.2028,.1851,-.2145,1.1156,.1258,-.2801,.9521,.0074,-.3154,.9188,.2283,.1417,1.1325,.1588,.322,1.0228,.1804,.2408,.8416,.2889,-.1154,1.4293,.2887],[.0051,.791,.0096,-.0406,1.2119,.1791,-.223,1.1463,.1256,-.3522,1.0186,.0158,-.3488,1.0137,.2419,.1348,1.1234,.1447,.3202,1.0207,.1556,.2573,.8383,.2737,-.1092,1.4343,.2933],[-.0294,.7698,.0039,-.0534,1.1961,.165,-.2415,1.149,.1124,-.434,1.114,.03,-.3996,1.1293,.2531,.1124,1.0925,.1283,.3073,1.0095,.1169,.2721,.8266,.2453,-.1171,1.412,.2945],[-.0519,.7183,.0014,-.0824,1.1478,.1515,-.2723,1.1145,.0969,-.4575,1.1995,.0376,-.4402,1.2218,.262,.0804,1.04,.116,.279,.9835,.0667,.2779,.8053,.2059,-.1388,1.3551,.2982],[-.0649,.6542,7e-4,-.111,1.084,.1429,-.3022,1.0834,.0977,-.4522,1.225,.0479,-.4878,1.2663,.2674,.0514,.9756,.1088,.2361,.931,.0143,.2729,.7633,.1615,-.1607,1.276,.3122],[-.0742,.6009,3e-4,-.1254,1.0295,.1416,-.3153,1.0381,.0994,-.4578,1.1898,.0573,-.509,1.2304,.2739,.0354,.9192,.108,.197,.8624,-.0172,.2588,.6942,.1208,-.179,1.204,.3285],[-.0795,.5671,-.0018,-.124,.9931,.1474,-.3162,.9955,.109,-.4716,1.1362,.0758,-.5027,1.1553,.299,.0344,.8826,.1058,.1772,.8009,-.0282,.245,.6254,.0974,-.183,1.1665,.3334],[-.0776,.5546,-.0031,-.1143,.9774,.1568,-.3088,.9758,.1291,-.4743,1.1076,.1124,-.4864,1.1229,.3377,.0401,.8686,.1,.1662,.7682,-.0381,.2432,.5934,.0831,-.1653,1.1582,.3375],[-.0735,.5646,-.0013,-.095,.9845,.1679,-.2921,.9751,.1557,-.4641,1.0991,.1457,-.4788,1.1317,.369,.0533,.8771,.0945,.1661,.7791,-.0562,.2669,.612,.0582,-.1339,1.1699,.3466],[-.0736,.5994,.0046,-.0728,1.0182,.1764,-.2712,.999,.1774,-.4485,1.1149,.1643,-.485,1.1539,.3841,.0659,.9096,.0876,.1693,.8334,-.0813,.3074,.6889,.0247,-.0962,1.2112,.3491],[-.0759,.6495,.0145,-.0592,1.0727,.1744,-.257,1.0431,.1868,-.4411,1.1479,.1734,-.5047,1.196,.385,.0718,.9621,.0764,.1684,.9071,-.1044,.3437,.8089,-4e-4,-.0618,1.2778,.3342],[-.0783,.7038,.029,-.062,1.1379,.1601,-.2594,1.1038,.1726,-.4531,1.1893,.1585,-.5133,1.2435,.3697,.0717,1.0227,.0705,.1736,.9689,-.1076,.3732,.9443,-.0041,-.0573,1.3602,.2955],[-.082,.7506,.0481,-.0835,1.1993,.1334,-.2801,1.1605,.1225,-.483,1.2119,.0871,-.4895,1.2453,.3107,.067,1.0819,.0791,.2037,1.0066,-.0647,.3922,1.0715,.0423,-.1054,1.4426,.2227],[-.0846,.7888,.0716,-.1101,1.2477,.0962,-.2954,1.1938,.0408,-.495,1.1813,-.0303,-.4742,1.2213,.1913,.0571,1.1393,.1048,.2451,1.0584,.0488,.3813,1.2053,.154,-.1628,1.4999,.1355],[-.0853,.8176,.0942,-.132,1.2758,.0492,-.2826,1.1929,-.0545,-.4484,1.1053,-.1539,-.4709,1.1895,.0548,.0305,1.198,.1369,.2284,1.1593,.2029,.3027,1.3651,.2603,-.2005,1.5278,.0736],[-.0855,.839,.1108,-.138,1.2881,.0101,-.2255,1.1747,-.1303,-.3386,1.0312,-.2383,-.4332,1.1517,-.0719,-.016,1.256,.1666,.142,1.305,.2996,.1304,1.5301,.2811,-.2224,1.5341,.0429],[-.0889,.8552,.1215,-.1325,1.2965,-.0094,-.1519,1.1652,-.1598,-.2008,.984,-.2589,-.3621,1.113,-.1667,-.0714,1.2988,.1822,-7e-4,1.4158,.3445,-.0911,1.6054,.2604,-.224,1.5376,.0233],[-.0928,.864,.1258,-.1222,1.302,-.0165,-.0953,1.1645,-.1598,-.098,.9676,-.2389,-.2952,1.0745,-.2095,-.1068,1.3125,.1838,-.1885,1.3811,.3672,-.2883,1.5525,.2584,-.2174,1.54,.0159],[-.0919,.8652,.121,-.1092,1.3078,-.0078,-.055,1.1753,-.1478,-.0184,.9721,-.1967,-.2317,1.0402,-.2292,-.1283,1.3033,.1924,-.3166,1.2834,.2883,-.4269,1.4646,.2095,-.1998,1.5482,.0198],[-.0859,.8615,.114,-.1029,1.3098,.0078,-.0262,1.1895,-.1326,.0406,.9911,-.1672,-.1739,1.02,-.2328,-.146,1.2865,.2027,-.3488,1.2314,.2321,-.4996,1.3495,.1117,-.1839,1.5538,.0375],[-.0764,.8532,.1087,-.0966,1.3054,.0215,-.0067,1.1966,-.1204,.0773,1.0044,-.1529,-.1335,1.0037,-.2348,-.1508,1.265,.2105,-.3487,1.191,.1899,-.5071,1.2801,.0553,-.1721,1.5498,.0618],[-.0661,.8393,.1053,-.0821,1.2948,.0352,.004,1.1945,-.1152,.1031,1.0109,-.1539,-.1002,.979,-.2478,-.1315,1.239,.2212,-.3271,1.1707,.1751,-.4909,1.2666,.0521,-.163,1.5385,.0753],[-.0606,.8246,.1026,-.0626,1.2829,.0477,.0074,1.1866,-.1134,.1273,1.0195,-.1655,-.0625,.9465,-.2644,-.1019,1.2223,.2348,-.3038,1.1841,.182,-.4673,1.2994,.0762,-.1577,1.5259,.0606],[-.0614,.8182,.1083,-.046,1.2761,.0521,.0179,1.1722,-.1069,.1567,1.0183,-.1528,-.0068,.9162,-.271,-.09,1.2334,.2435,-.2956,1.2275,.1915,-.4401,1.3832,.1138,-.1636,1.5057,.0078],[-.0596,.8158,.1252,-.0425,1.2689,.046,.0468,1.1492,-.0878,.1881,.991,-.095,.0558,.895,-.2513,-.1182,1.2642,.2321,-.3236,1.2817,.1817,-.4124,1.4836,.1311,-.1867,1.4661,-.0447],[-.0521,.8033,.1425,-.0555,1.2491,.0358,.0675,1.1224,-.0592,.2004,.9622,-.0178,.0992,.8774,-.2015,-.1645,1.2763,.2009,-.3662,1.3187,.1505,-.365,1.5332,.0787,-.2225,1.419,-.0659],[-.0394,.7865,.1557,-.0672,1.2242,.0289,.0749,1.103,-.0442,.2003,.9549,.0417,.1302,.8552,-.1488,-.1921,1.2626,.1783,-.3882,1.2991,.1058,-.322,1.4638,-.0345,-.2477,1.3831,-.0658],[-.0324,.7781,.1615,-.0712,1.2095,.0191,.0775,1.0948,-.0513,.1965,.9608,.0625,.1524,.8254,-.1132,-.199,1.2363,.1702,-.3873,1.2129,.0752,-.3359,1.2694,-.1378,-.2553,1.3762,-.0518],[-.0325,.7707,.1632,-.0711,1.1969,.0076,.0788,1.0843,-.0631,.2007,.9584,.0565,.1671,.7971,-.0985,-.1955,1.2051,.1652,-.3701,1.1182,.0817,-.3797,1.061,-.137,-.2507,1.3745,-.0454],[-.034,.7616,.1592,-.0727,1.1844,-.0049,.0736,1.0691,-.0789,.2068,.9494,.035,.1774,.7803,-.1122,-.1933,1.1927,.1556,-.3652,1.0722,.1246,-.4314,.9519,-.0552,-.2434,1.3729,-.0473],[-.0338,.7603,.1546,-.0792,1.1811,-.0134,.0575,1.0596,-.0957,.2042,.9432,.0042,.1717,.773,-.1411,-.1856,1.1872,.1572,-.3592,1.0667,.1768,-.4712,.9217,.0442,-.2415,1.3792,-.0414],[-.0302,.7703,.1482,-.0952,1.1903,-.0155,.0303,1.0659,-.1104,.1896,.9452,-.0388,.1417,.7771,-.1823,-.181,1.1948,.1663,-.3541,1.0785,.2055,-.4927,.9205,.1219,-.253,1.3935,-.0285],[-.021,.7851,.1386,-.117,1.205,-.009,-.002,1.0849,-.1213,.1646,.9569,-.0908,.0925,.8003,-.2372,-.1784,1.2065,.1824,-.35,1.086,.2155,-.4947,.9244,.1513,-.2698,1.4129,-.0032],[-.0091,.7916,.1236,-.1373,1.2128,.006,-.0289,1.109,-.1271,.1316,.9717,-.1473,.0256,.8383,-.2961,-.1784,1.2003,.2024,-.3357,1.0582,.2116,-.4857,.9111,.1276,-.2863,1.4229,.0319],[4e-4,.7916,.103,-.1524,1.2147,.0255,-.0495,1.1367,-.1278,.0972,.9983,-.1938,-.0403,.8958,-.3413,-.1745,1.1727,.2207,-.3118,1.0119,.2024,-.4714,.8782,.1139,-.2813,1.4351,.0726],[-.0023,.8013,.0754,-.1593,1.2303,.0536,-.0828,1.1744,-.1231,.0599,1.0551,-.2253,-.0925,.9643,-.3657,-.146,1.1526,.238,-.2713,.9857,.199,-.4462,.8641,.1229,-.2535,1.4652,.1141],[-.0217,.825,.0465,-.1502,1.2637,.0784,-.1178,1.221,-.1149,.0208,1.1276,-.2458,-.131,1.0195,-.3739,-.1009,1.1583,.2406,-.2231,.9897,.1996,-.4226,.8953,.1498,-.2309,1.5046,.1396],[-.0501,.8514,.0321,-.1322,1.3001,.0851,-.141,1.2606,-.1113,-.0121,1.1726,-.255,-.1576,1.0515,-.3788,-.0627,1.1801,.2278,-.1953,1.0177,.1946,-.415,.9639,.1991,-.2131,1.5427,.1433],[-.075,.8668,.0417,-.1101,1.3256,.0695,-.1239,1.2752,-.124,-.0106,1.1614,-.2627,-.1701,1.0564,-.3838,-.0549,1.2054,.2178,-.2118,1.063,.2066,-.4321,1.0661,.2583,-.1973,1.5674,.1236],[-.0887,.8723,.061,-.0895,1.3348,.0448,-.0703,1.2588,-.1398,.0224,1.1052,-.253,-.1592,1.0426,-.3724,-.0827,1.2403,.2206,-.2641,1.1316,.2386,-.4742,1.1774,.3088,-.189,1.5705,.1007],[-.0905,.8764,.0751,-.0842,1.3362,.0255,-.0263,1.2353,-.1379,.0506,1.054,-.2172,-.134,1.0171,-.3425,-.125,1.2779,.2132,-.3211,1.2206,.2707,-.5159,1.3165,.3341,-.1885,1.5656,.0866],[-.0827,.8809,.0777,-.0931,1.3379,.0163,-.0151,1.2232,-.1288,.0565,1.0298,-.1791,-.1237,.9888,-.3094,-.1543,1.3111,.2059,-.354,1.3458,.2686,-.5424,1.4696,.2877,-.198,1.5642,.0807],[-.066,.8865,.0743,-.1002,1.3414,.0138,-.0183,1.224,-.1266,.0475,1.026,-.1655,-.1469,.987,-.2742,-.1518,1.3445,.2068,-.3375,1.4471,.2113,-.5342,1.5589,.2114,-.204,1.5646,.0896],[-.0497,.888,.0714,-.0949,1.3422,.0172,-.0294,1.227,-.1331,.0289,1.0274,-.1754,-.1885,1.0401,-.2366,-.1121,1.3407,.2167,-.2926,1.4477,.185,-.4832,1.5629,.1451,-.195,1.5609,.1111],[-.0349,.8834,.0688,-.0619,1.341,.025,-.0415,1.2309,-.1414,-.0151,1.0279,-.1974,-.2207,1.1219,-.203,-.0356,1.2981,.2198,-.2339,1.3714,.2012,-.4323,1.4561,.1332,-.1743,1.5519,.1263],[-.017,.8716,.0625,-.0299,1.3311,.0325,-.0631,1.2343,-.14,-.0897,1.0396,-.2203,-.2501,1.1931,-.1771,.0401,1.2599,.206,-.1535,1.2594,.2929,-.3359,1.2809,.1609,-.1537,1.5362,.1366],[.0043,.8411,.0535,-.0155,1.3007,.0542,-.1111,1.2214,-.1035,-.1773,1.06,-.2244,-.2949,1.2364,-.1456,.1071,1.2138,.1862,.0252,1.1105,.3525,-.16,1.0961,.2234,-.1406,1.5061,.1591],[.0264,.7954,.0456,-3e-4,1.2518,.0854,-.1541,1.1854,-.0256,-.2468,1.0818,-.186,-.3675,1.2402,-.0789,.164,1.1572,.1495,.2618,1.041,.2977,.049,.9834,.2468,-.1307,1.4558,.1847],[.0406,.7516,.0395,.0067,1.202,.1103,-.1708,1.137,.0421,-.2985,1.0839,-.1189,-.4619,1.1869,-.0012,.1888,1.1185,.1208,.3922,1.0735,.1616,.2117,.9538,.2271,-.1233,1.4013,.2157],[.0428,.7246,.0329,-.0015,1.1695,.1202,-.1822,1.097,.0704,-.3378,1.0641,-.0703,-.5327,1.1153,.0324,.1896,1.1076,.1108,.3999,1.1215,.0861,.2786,.9664,.1975,-.1259,1.3644,.2397],[.0366,.725,.024,-.0325,1.1649,.1138,-.2088,1.0826,.0636,-.3617,1.0404,-.0775,-.5625,1.0756,.0204,.1628,1.1176,.1055,.3729,1.1471,.0998,.2539,.9782,.1919,-.1579,1.3595,.2331],[.0267,.7535,.0152,-.0885,1.1861,.0944,-.2478,1.0982,.0093,-.3582,1.0454,-.1641,-.5499,1.0607,-.0451,.1052,1.1393,.1209,.3123,1.1359,.167,.1582,.9815,.2267,-.2221,1.3871,.1928],[.0099,.7971,.0156,-.1517,1.222,.0601,-.2558,1.1379,-.0898,-.2689,1.0581,-.286,-.469,1.0513,-.1808,.0128,1.1618,.1567,.1837,1.0959,.2638,-.0077,.9755,.2582,-.2912,1.429,.1378],[-.0178,.835,.0301,-.1919,1.2593,.0266,-.1883,1.193,-.1629,-.0916,1.0831,-.3165,-.3169,1.0639,-.3152,-.1045,1.177,.1851,-.0305,1.0589,.3452,-.2157,.958,.2634,-.3482,1.4552,.1011],[-.0541,.8546,.046,-.2064,1.2859,-8e-4,-.1,1.2356,-.163,.0662,1.1375,-.2513,-.1426,1.1014,-.3304,-.219,1.1921,.1749,-.2516,1.0581,.3362,-.4203,.9479,.2333,-.3972,1.4465,.0692],[-.0857,.8578,.0544,-.2073,1.296,-.019,-.0509,1.2474,-.1336,.143,1.1612,-.1364,-.0295,1.133,-.2799,-.2895,1.2066,.1403,-.3985,1.0708,.2617,-.5637,.9506,.1648,-.4184,1.4319,.0306],[-.1035,.8541,.0599,-.21,1.294,-.0243,-.038,1.2416,-.1111,.1496,1.1581,-.0574,.025,1.1428,-.2455,-.3218,1.2102,.1196,-.4733,1.0808,.1923,-.6415,.9607,.1002,-.4218,1.4317,.0081],[-.1101,.8461,.0641,-.2119,1.2862,-.0232,-.0333,1.2327,-.095,.1456,1.1464,-.0203,.0409,1.1319,-.2203,-.3389,1.2044,.1088,-.5085,1.0843,.1521,-.6693,.9522,.0634,-.4204,1.4306,-.0025],[-.1102,.8389,.0659,-.2077,1.2799,-.0205,-.0275,1.2249,-.0871,.1466,1.1288,-.0127,.0366,1.1211,-.2102,-.3413,1.2008,.1066,-.4957,1.0607,.1461,-.6514,.9282,.0491,-.4153,1.4268,-.0069],[-.1014,.8338,.0654,-.1974,1.276,-.0153,-.0218,1.2184,-.0914,.1533,1.1159,-.0291,.027,1.1136,-.2167,-.3257,1.1996,.1189,-.4591,1.0392,.1577,-.6135,.9093,.0555,-.4038,1.4254,-7e-4],[-.0807,.833,.0641,-.1854,1.275,-.0057,-.02,1.2176,-.1022,.1631,1.113,-.0782,.0019,1.1133,-.2369,-.2992,1.2027,.1433,-.427,1.0373,.1797,-.5867,.9132,.0782,-.3894,1.4268,.0232],[-.0498,.8433,.0606,-.1698,1.2836,.0133,-.0335,1.2274,-.1219,.1393,1.1121,-.1652,-.0638,1.1244,-.264,-.2372,1.2068,.1861,-.3899,1.0629,.2175,-.5485,.9334,.1212,-.3695,1.4401,.0598],[-.0205,.8547,.0552,-.1409,1.2969,.0457,-.0869,1.23,-.1356,.0424,1.1073,-.2509,-.1826,1.1218,-.2698,-.1226,1.2193,.2296,-.2733,1.0826,.2899,-.4348,.9525,.1994,-.36,1.4316,.0909],[.0043,.847,.0527,-.106,1.291,.072,-.1672,1.2031,-.0981,-.1023,1.0986,-.271,-.3197,1.0648,-.2183,.012,1.2218,.2179,-.0406,1.0753,.3621,-.2236,.9641,.2893,-.3406,1.393,.1253],[.0307,.801,.0548,-.0862,1.2399,.103,-.2159,1.1373,-.0113,-.2185,1.0671,-.2116,-.3943,.9708,-.1068,.0936,1.1845,.1705,.225,1.126,.3264,.0614,.9702,.3377,-.296,1.3754,.1789],[.0498,.732,.0556,-.0587,1.1657,.1474,-.2154,1.0618,.0763,-.2472,.992,-.1216,-.4018,.9017,.0165,.1394,1.134,.1613,.3389,1.2026,.1841,.3044,1.0113,.2999,-.2255,1.3445,.2371],[.0586,.6817,.0561,-.0306,1.1123,.1777,-.1904,.9984,.1335,-.2381,.9076,-.0523,-.3788,.8475,.1143,.1691,1.0996,.1581,.3319,1.2019,.0682,.3935,1.0367,.2099,-.16,1.3091,.2888],[.068,.665,.0579,-.0231,1.091,.192,-.1789,.967,.1644,-.2469,.8603,-.006,-.3598,.8026,.1813,.1731,1.0859,.1477,.3268,1.1532,.0178,.4155,.9989,.1574,-.1395,1.2891,.3145],[.0769,.6666,.0576,-.0243,1.0887,.1983,-.18,.9639,.1732,-.2659,.8489,.0169,-.3617,.7965,.2149,.1705,1.0782,.1492,.3349,1.1121,.0193,.4258,.9457,.1427,-.1491,1.2839,.3165],[.0813,.6747,.0561,-.0271,1.0933,.2026,-.1837,.9714,.1695,-.2797,.8578,.0181,-.3732,.8156,.2197,.169,1.0797,.1606,.3437,1.0978,.0415,.4173,.9132,.1496,-.157,1.2903,.3113]];var Ze=O,fi=un,xs=new Ze(0,1,0),Kt=(i,e,t)=>Dt.smoothstep(i,e,t),no=(i,e,t)=>1-Kt(Math.abs(i-e),0,t),mn=Dt.clamp,_s=(i,e)=>i.body.localToWorld(e),Jv=(i,e,t)=>Math.sin(Math.PI*mn((i-e)/(t-e),0,1)),jv=i=>"bq".includes(i.t),Qv=i=>i.sides[1].elbow.position.length()+i.sides[1].hand.position.length(),wn=i=>i.body.scale.y;function eM(i){let e=mn(i,0,Gc.length-1.001),t=Math.floor(e);return Array.from({length:9},(n,s)=>new Ze().fromArray(Gc[t],s*3).lerp(new Ze().fromArray(Gc[t+1],s*3),e-t))}function tM(i,e,t,n,s){if(!t)return;let r=i.weapon==="Hammer",o=r?new Ze(0,.416,.174):new Ze(0,i.tip,0),a=o.length(),l=i.sides[1],c=Qv(i)-.003,u=l.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),d=i.body.worldToLocal(e.clone()).sub(u),h=d.length()-mn(d.length(),a-c,a+c);if(h!==0&&!s){let A=d.clone().setY(0),b=Math.sqrt(Math.max(0,(d.length()-h)**2-d.y**2));A.setLength((A.length()-b)*t),i.position.add(A.clone().multiply(i.body.scale).applyQuaternion(i.quaternion));for(let x of i.sides){let C=(x.s>0?.115:-.118)-Math.min(.102,A.z*.47);ps(x,C,Math.max(.056,-i.body.position.y/wn(i)),x.s<0?.044*t:0,x.s*.11,x.s<0?.35*t:0)}}let f=i.sides[1],g=i.body.worldToLocal(e.clone()),y=f.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),m=g.clone().sub(y),p=m.length(),M=m.normalize(),v=mn((p*p+c*c-a*a)/(2*p),-c,c),_=new Ze(r?-.32:.72,n?.81:-.59,-.25);_.addScaledVector(M,-_.dot(M)).normalize();let T=y.addScaledVector(M,v).addScaledVector(_,Math.sqrt(Math.max(0,c*c-v*v)));yt(i,f,T,t);let S=g.sub(i.arm.position).normalize(),w=new fi().setFromUnitVectors(xs,S);if(r){let A=new Ze(0,-1,0).addScaledVector(S,S.y).normalize(),b=S.clone().cross(A).normalize();w.setFromRotationMatrix(new lt().makeBasis(b,S,A)),w.multiply(new fi().setFromAxisAngle(new Ze(1,0,0),-Math.atan2(o.z,o.y)))}i.arm.quaternion.slerp(w,t)}function nM(i,e,t,n){let s=i.sides[t?0:1],r=s.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),o=t?new Ze(0,.018,.102).multiply(i.shield.scale).applyQuaternion(i.shield.quaternion):new Ze,a=i.body.worldToLocal(e.clone()).sub(o).sub(r),l=s.elbow.position.length()+s.hand.position.length()-.001,c=mn(a.y,-.94*l,.94*l),u=(a.y-c)*n;if(Math.abs(u)>1e-5){i.body.position.y+=u*wn(i);let y=mn(-i.body.position.y/wn(i),0,.26);for(let m of i.sides)ps(m,.097*m.s,y,0,m.s*.068)}let d=Math.sqrt(l*l-c*c),h=new Ze(s.s*-.28,0,1).setLength(d).setY(c).add(r);yt(i,s,h,n);let f=t?Mm(i):i.arm.getWorldPosition(new Ze),g=e.clone().sub(f).multiplyScalar(n);i.position.add(g.setY(0))}function iM(i,e,t){let n=e.shield,s=n.worldToLocal(Wc(i)),r=n.worldToLocal(i.arm.getWorldPosition(new Ze)),o=new Ze,a=0;for(let u=0;u<=6;u++){o.lerpVectors(s,r,u/6);let d=Math.max(Math.abs(o.x)/.16,Math.abs(o.y)/.19),h=(.102-o.z)*(1-Kt(d,1,1.65));a=Math.max(a,h)}if(!a)return;let l=new Ze(0,0,1).applyQuaternion(e.quaternion),c=n.worldToLocal(n.getWorldPosition(new Ze).add(l)).z;i.position.addScaledVector(l,a*(1-Kt(Math.abs(t),.049,.07))/c)}function sM(i,e){let{block:t,attack:n,wind:s,recoil:r,dodge:o,finish:a,fall:l,step:c,frame:u,leap:d}=e,h=eM(u),f=h[5].clone().sub(h[2]),g=h[1].clone().sub(h[0]),y=i.t==="r",m=jv(i),M=.41*mn(-Math.atan2(f.z,f.x),-1.34,1.34)+.56*s-.78*n+.24*t+.65*o;i.spine.rotation.set(.52*g.z-.31*s+.41*n-.59*r+.76*o,M,-.18*s+.28*n+.53*o-.16*t,"YXZ"),i.head.rotation.set(-.16*n+.24*r-.43*o,-M*.68,-.22*o);let v=.047+mn(.82-h[0].y,0,.29)*.14+.051*s+.041*t+.099*o+.044*r;i.body.position.set(0,(-v+d)*wn(i),0),i.body.rotation.set(-1.53*l,0,l*.16),i.body.position.y+=(v+.129)*wn(i)*l,i.base.visible=!1;for(let[S,w]of i.sides.entries()){let A=S?5:2,b=i.spine.quaternion.clone().invert(),x=h[A+1].clone().sub(h[A]).applyQuaternion(b),C=h[A+2].clone().sub(h[A+1]).applyQuaternion(b);Gu(w,x,C),fs(i,w);let D=w.s===1,F=(D?.107:-.099)+(D?.062:-.042)*n+c*w.s*.075,I=(D?Math.max(0,c):Math.max(0,-c))*.073+d*(D?.17:.02),P=Math.max(.055,.34-v-I),U=Math.min(.3399,Math.hypot(P,F)),z=Math.acos(mn((U*U-.15**2-.19**2)/.057,-1,1)),B=-Math.atan2(F,P)-Math.atan2(.19*Math.sin(z),.15+.19*Math.cos(z));w.thigh.position.y=.425,w.thigh.rotation.set(B*(1-l*.85),0,w.s*.115),w.knee.rotation.x=z*(1-.9*l),w.ankle.rotation.x=-(B+z)*(1-l)}let _=new Ze(y?.086:m?.249:.171,.605,.173);_.y+=s*(y?.29:.21)+m*.055+n*.06,_.x+=s*.079-n*.105,_.z-=s*.21,yt(i,i.sides[1],_,.71+.27*s),yt(i,i.sides[0],new Ze(-.156+.12*t,.6+.12*t,.105+.195*t),.62+t*.38),i.shield.rotation.set(-.22*t,.18,-.21*t);let T=i.t==="k"||i.t==="q";i.arm.rotation.set(.4+n*1.6-s*(y?1.8:1.12)+r*.74,0,-.37+(T?1.81:.91)*n-.65*s,"ZXY"),a&&y&&i.guard==="None"&&(i.arm.rotation.x-=.58*s,yt(i,i.sides[0],i.arm.position.clone().add(new Ze(-.08,-.025,.01)),s*.93))}function vm(i,e){if(i.guard!=="None"||!["Greatsword","Hammer","Lance"].includes(i.weapon))return;let t=new Ze(0,1,0).applyQuaternion(i.arm.quaternion),s=i.sides[0].shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position).sub(i.arm.position).dot(t),r=i.weapon==="Greatsword"?-.081:mn(s,.083,.153);yt(i,i.sides[0],i.arm.position.clone().addScaledVector(t,r),e)}var Mm=i=>i.shield.localToWorld(new Ze(0,.018,.102)),Wc=i=>i.arm.localToWorld(i.weapon==="Hammer"?new Ze(0,.416,.174):new Ze(0,i.tip,0)),rM=(i,e,t)=>1-Kt(i,e,t),ed=Dt.lerp,Gn=(i,e,t,n,s)=>Kt(i,e,t)*rM(i,n,s),td=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,xm=(i,e,t)=>2*Math.PI*Kt(i,e,t),bm=(i,e,t)=>{let n=mn((i-e)/(t-e),0,1);return 4*n*(1-n)};function oM(i){let{source:e,victim:t,reply:n,move:s}=i;if(i.range)return i.range;let r=n==="shield"?.3:n==="parry"?.33:n==="ward"?.39:.107,o=i.shieldDrive?.31:s==="punch"?.25:e.tip+.115;return i.miss?wn(e)*o+wn(t)*.36:wn(e)*(o-(n==="joint"?.09:0))+r*wn(t)}function aM(i,e){let{a:t,d:n,from:s,to:r,plan:o}=i,a=r.clone().sub(s).normalize(),l=o.opening,c=0,u=0,d=0,h=.078;for(let P of o.beats){let U=P.at-.009,z=Kt(e,h,U);l=ed(l,oM(P),z),c=ed(c,P.angle*o.flip,z),u=ed(u,P.push,z),d+=Jv(e,h,U)*(P.actor==="a"?1:-1),h=P.at+.014}let f=Kt(e,0,.098),g=Kt(e,.894,1),y=a.clone().applyAxisAngle(xs,c),m=y.clone().cross(xs),p=i.defenderFrom??=n.position.clone();n.position.lerpVectors(p,r,f).addScaledVector(a,-u);let M=n.position.clone().addScaledVector(y,-l);t.position.lerpVectors(s,M,f);let v=0,_=0,T=0,S=0,w=0,A=0,b=Gn(e,0,.105,.116,o.beats[0].at),x=o.entrance;(x==="circle"||x==="flank")&&t.position.addScaledVector(m,b*(x==="circle"?.58:-.37)*o.flip),(x==="charge"||x==="ambush")&&n.position.addScaledVector(a,b*.52),(x==="float"||x==="sky")&&(T=.34*Gn(e,.07,.26,.74,.9)),x==="sky"&&(S=.41*Gn(e,.09,.32,.72,.825)),x==="rush"&&t.position.addScaledVector(a,-b*.43);for(let P of o.beats){let U=e-P.at,z=P.source,B=P.victim;if(P.miss){let H=Gn(U,-.093,-.009,.006,.078);B===t?v+=H:_+=H;let J=B===t?1:-1;B.position.addScaledVector(m,(P.reply==="duck"?.095:.43)*H*J*o.flip),P.reply==="evade"&&B.position.addScaledVector(y,-J*H*.26)}if(P.move==="vault"||P.move==="dive"){let H=bm(U,-.176,.065),J=(P.move==="vault"?.72:.43)*H;z===t?T+=J:S+=J,z.position.addScaledVector(m,H*.33*o.flip)}if((P.move==="spin"||P.move==="cross")&&(z===t?w+=xm(U,-.132,-.009):A+=xm(U,-.132,-.009)),!P.last&&!P.miss){let H=no(U,.034,.034)*(P.heavy?.139:.064);B.position.addScaledVector(y,B===t?-H:H)}}let C=mn((e-.725)/.116,0,1),D={p:.34,r:.13,b:.31,k:.24,n:.51,q:.43}[n.t]*(t.t==="r"?1.72:1);n.position.addScaledVector(y,D*C*(2-C)),t.position.lerp(r,g);let F=n.position.clone().sub(t.position).normalize(),I=Math.atan2(F.x,F.z);return i.startYaw??=[t.rotation.y,n.rotation.y],t.rotation.y=td(i.startYaw[0],I,f)+w,t.rotation.y=td(t.rotation.y,t.key[0]==="w"?Math.PI:0,g),n.rotation.y=td(i.startYaw[1],I+Math.PI,f)+A,{axis:y,side:m,gap:l,step:d,enter:f,leave:g,dodgeA:v,dodgeD:_,liftA:T,liftD:S,out:C}}function ym(i,e,t,n,s,r,o){let a=i.plan,l=e===i.a,c=0,u=0,d=0,h=0;for(let M of a.beats){let v=t-M.at;e===M.source?(u+=no(v,-.066,.054),c+=Gn(v,-.064,-.006,.008,.075)):(!M.last&&!M.miss&&(d+=Gn(v,-.084,-.009,.01,.069)),M.miss||(h+=no(v,.036,.036)*(M.last?1.27:.53)))}let f=Gn(t,0,.087,.89,1),g=Gn(t,.079,.15,.165,.26),y=a.entrance==="march"?Math.sin(t*55):a.entrance==="brace"?-.68:0,m=a.entrance==="rush"||a.entrance==="circle"?.44:0;l&&(n+=g*m);let p=l?2+68*Kt(t,.13,.765):1+67*Kt(t,.07,.686);sM(e,{block:d,wind:u,attack:c,recoil:h,dodge:n,finish:t>.55,fall:o,step:r*.79+g*y*.48,leap:s/wn(e),frame:p}),l&&a.entrance==="brace"&&(yt(e,e.sides[0],new Ze(-.11,.674,.25),g),e.spine.rotation.x+=.22*g);for(let M of a.beats){let v=t-M.at;if(M.source===e){let _=Gn(v,-.117,-.058,.009,.066);if(!_)continue;if(tr(e,M.clip,mn(.68+v*5.65,0,1),_),M.magic){let T=["storm","seal","nova","meteor","duality","bind"].includes(M.move);yt(e,e.sides[1],new Ze(.19,T?.876:.72,.156),_),yt(e,e.sides[0],new Ze(-.18,T?.82:.685,.22),_)}M.shieldDrive?(M.move==="charge"&&(e.spine.rotation.z+=.32*_),yt(e,e.sides[0],new Ze(-.066,.643,.264),_)):M.move==="punch"&&(yt(e,e.sides[1],new Ze(.085,.648,.264),_),e.arm.quaternion.slerp(new fi().setFromAxisAngle(xs,-.3),_),yt(e,e.sides[0],new Ze(-.255,.562,.025),_)),(M.move==="vault"||M.move==="dive")&&(e.spine.rotation.z-=.43*u*_,yt(e,e.sides[1],new Ze(.2,.95,.04),u*_))}else{let _=Gn(v,-.086,-.014,.011,.071);if(!_)continue;if(M.reply==="parry"||M.reply==="deflect"){yt(e,e.sides[1],new Ze(.142,.573,.207),_);let T=M.reply==="deflect"?-.89:-.7;e.arm.quaternion.slerp(new fi().setFromUnitVectors(xs,new Ze(T,.69,.35).normalize()),_)}else if(M.reply==="ward"||M.reply==="absorb"||M.reply==="clash")yt(e,e.sides[0],new Ze(-.082,.71,.227),_),yt(e,e.sides[1],new Ze(.186,.767,.135),_),e.arm.rotation.x-=.31*_;else if(M.reply==="shield")yt(e,e.sides[0],new Ze(-.07,.638,.229),_),e.shield.rotation.set(-.1*_,.11*_,-.12*_);else if(["trapped","stagger","snare"].includes(M.reply))e.spine.rotation.x-=.29*_,e.arm.rotation.z-=.83*_;else if(M.last){let T=Gn(v,-.085,-.019,.009,.061);yt(e,e.sides[0],new Ze(-.32,.49,.05),T),yt(e,e.sides[1],new Ze(.316,M.reply==="focus"?.83:.518,.071),T),e.arm.rotation.z-=.65*T}}}if(l&&a.entrance==="invoke"&&(yt(e,e.sides[0],new Ze(-.204,.828,.132),g),e.arm.rotation.z-=g*.77),s>0?e.shadow.scale.setScalar(.35/(1+s)):e.shadow.scale.set(.35,.32,1),!l&&t>.72){let M=Kt(t,.729,.86),v=bm(t,.726,.848),_=e.t==="r";tr(e,_||e.t==="k"?"kneel":"broken",M,Kt(t,.72,.776));let T={p:.22,n:-.84,r:.06,k:-.21,b:.51,q:-.45}[e.t];e.body.rotation.z+=T*o,e.body.position.y+=v*{p:.086,n:.21,r:.005,k:.04,b:.16,q:.23}[e.t]*(i.a.t==="r"?1.72:1),_&&(e.body.position.y-=.14*no(t,.786,.055),e.spine.rotation.x+=.54*no(t,.795,.059)),e.t==="k"&&e.power(1-M)}if(l&&t>.755){let M=Gn(t,.755,.822,.917,.99),v=a.victory;tr(e,v,Kt(t,.755,.9),M);let _=v==="raise"||v==="salute";yt(e,e.sides[1],new Ze(_?.148:.26,v==="raise"?.896:_?.667:.531,.146),M),yt(e,e.sides[0],new Ze(-.204,.539,.129),M),e.head.rotation.x-=M*(_?.17:.035);let T=no(t,.868,.083),S={p:.19,n:.08,b:-.04,r:.26,q:-.14,k:.31}[i.d.t];e.head.rotation.x+=S*T,e.t==="p"&&yt(e,e.sides[0],new Ze(-.11,.692,.173),T),e.t==="r"&&(e.spine.rotation.x+=T*.22),e.t==="b"&&yt(e,e.sides[0],new Ze(-.21,.758,.122),T),e.t==="n"&&(e.arm.rotation.z-=.84*T),e.t==="q"&&(e.arm.rotation.z+=.54*T),e.t==="k"&&(e.spine.rotation.y+=.35*T)}if(f<1&&l||t<.087){let M=1-f;e.body.position.multiplyScalar(f),e.spine.quaternion.slerp(new fi,M),e.head.quaternion.slerp(new fi,M);for(let w of e.sides)for(let A of[w.thigh,w.knee,w.ankle])A.quaternion.slerp(new fi,M);let v=e.arm.quaternion.clone(),_=e.shield.quaternion.clone(),T=e.sides.flatMap(w=>[w.shoulder,w.elbow]),S=T.map(w=>w.quaternion.clone());$i(e),T.forEach((w,A)=>w.quaternion.slerp(S[A],f)),e.arm.quaternion.slerp(v,f),e.shield.quaternion.slerp(_,f)}for(let M of e.sides)fs(e,M);vm(e,f*(1-o))}function lM(i){let e=i.victim;switch(i.reply){case"shield":return Mm(e);case"deflect":case"parry":return e.arm.localToWorld(new Ze(0,Math.min(.243,e.tip*.66),0));case"ward":case"absorb":return _s(e,new Ze(0,.634,.4));case"clash":return i.source.position.clone().lerp(e.position,.5).setY((wn(i.source)+wn(e))*.32+(i.source.body.position.y+e.body.position.y)*.5);case"duck":return _s(e,new Ze(-.085,1.15,.11));case"evade":case"sidestep":return _s(e,new Ze(-.37,.77,.39));case"focus":return _s(e,new Ze(.132,.72,.102));case"joint":return _s(e,new Ze(.087,.34,.1));case"shoulder":return _s(e,new Ze(.104,.746,.089));case"ribs":return _s(e,new Ze(-.046,.53,.095));default:return _s(e,new Ze(.018,.615,.096))}}function Sm(i,e){let{a:t,d:n,plan:s}=i,r=aM(i,e),{axis:o,side:a,step:l,dodgeA:c,dodgeD:u,liftA:d,liftD:h}=r,f=Kt(e,n.t==="r"?.78:.744,n.t==="r"?.872:.854);ym(i,t,e,c,d,l,0),ym(i,n,e,u,h,-l,f);let g=s.beats,y=0;for(;y<g.length-1&&e>(g[y].at+g[y+1].at)/2;)y++;let m=g[y],{source:p,victim:M,move:v,last:_,magic:T,miss:S}=m,w=e-m.at,A=lM(m),b=Gn(w,-.056,-.005,.006,.049);b>0&&!T&&(m.shieldDrive||v==="punch"?S||nM(p,A,m.shieldDrive,b):(tM(p,A,b,["overhead","reverse"].includes(m.clip),S),vm(p,1))),m.reply==="shield"&&!T&&!m.shieldDrive&&v!=="punch"&&Math.abs(w)<.07&&iM(p,M,w),w>=0&&i.lock!==y&&(i.lock=y,i.contact=A.clone()),w>=0&&A.copy(i.contact);let x=Kt(e,.832,.924);n.dissolve(x),n.visible=x<1,n.shadow.scale.multiplyScalar(1-x),n.shield.scale.set(n.t==="r"?1.46:1,n.t==="r"?1.75:1,1).multiplyScalar(1-Kt(e,.803,.87)),n.head.children[0].visible=e<.899,cM(i,e,o,a);let C=t.position.clone().lerp(n.position,.5);return C.y=Math.max(wn(t)+d,wn(n)+h)*.513,{...r,...m,index:y,age:w,contact:A,mid:C,fall:f,liftA:d,liftD:h}}function cM(i,e,t,n){let s=i.d,r=s.arm;if(e<.739)return;if(s.glove.visible=!1,s.sides[1].hand.scale.x=1,!i.drop){let S=r.getWorldPosition(new Ze),w=r.getWorldQuaternion(new fi),A=t.clone().addScaledVector(n,.76).normalize(),b=A.clone().cross(xs).normalize(),x=new fi().setFromRotationMatrix(new lt().makeBasis(b,A,xs));i.drop={start:S,q:w,flat:x}}let{start:o,q:a,flat:l}=i.drop,c=mn((e-.739)/.17,0,1),u=c*(2-c),d=s.weapon==="Hammer"?.53:.64,h=mn(c/d,0,1),f=mn((c-d)/(1-d),0,1),g=new fi().setFromAxisAngle(n,Math.PI*2*h),y=a.clone().premultiply(g).slerp(l,Kt(h,.68,1)),m=xs.clone().applyQuaternion(y),p=wn(s),M={Hammer:.22,Staff:.39,Lance:.317,Greatsword:.19}[s.weapon]||.14,v=s.weapon==="Hammer"?.176:.046,_=p*(v+Math.max(-m.y*s.tip,m.y*M)),T=o.clone().addScaledVector(n,-.95*u).addScaledVector(t,.54*u);T.y=Math.max(_,o.y*(1-h*h)+_*h*h+.87*h*(1-h))+.083*Math.sin(f*Math.PI),r.position.copy(s.body.worldToLocal(T)),r.quaternion.copy(s.body.getWorldQuaternion(new fi).invert().multiply(y)),r.scale.setScalar(1-Kt(e,.879,.927))}var ir=O,nr=new ir(0,1,0),wm=new ir(0,0,1),io=Dt.smoothstep,hM=Dt.clamp,Tm={transparent:!0,blending:bn,depthWrite:!1,side:Vt};function Em(i){let e=new Rt,t=new nt;function n(m,p,M){let v=new Mn(m,new _t({...Tm,opacity:M}),p);return i.add(v),v.frustumCulled=!1,v.instanceMatrix.setUsage(xa),v}let s=n(new en(.78,1,1,5),148,.88),r=n(new zn(1),72,.92),o=n(new hi(1,.018,5,56),16,.76),a=new Qe(new ci(1,40),new _t({...Tm,opacity:.18}));i.add(a);function l(m,p,M,v,_,T,S){e.position.copy(p),e.quaternion.copy(M),e.scale.set(v,_,T),e.updateMatrix(),m.setColorAt(m.count,t.set(S)),m.setMatrixAt(m.count++,e.matrix)}let c=(m,p)=>new un().setFromUnitVectors(m,p.clone().normalize());function u(m,p,M,v,_=s){let T=p.clone().sub(m);l(_,m.clone().lerp(p,.5),c(nr,T),M,T.length()*(_===s?1:.5),M,v)}function d(m,p,M,v,_,T=.06){let S=m;for(let w=1;w<=12;w++){let A=w/12,b=Math.sin(A*Math.PI)*T,x=m.clone().lerp(p,A);x.x+=b*Math.cos(37*w+_),x.y+=b*Math.sin(17*w+_),x.z+=b*Math.sin(63*w-_),u(S,x,M,v),S=x}}function h(m,p,M,v,_,T){let S=c(wm,p);if(l(o,m,S,M,M,M,v),!!T){l(o,m,S,M*.81,M*.81,M,v);for(let w=0;w<12;w++){let A=_*4+w*Math.PI/6,b=x=>new ir(Math.cos(x),Math.sin(x),0).applyQuaternion(S).multiplyScalar(M*.82).add(m);u(b(A),b(A+Math.PI*(w%2?2/3:1/19)),.006,v)}}}function f(m,p,M,v,_,T){a.visible=!0,a.quaternion.copy(c(wm,p)),a.position.copy(m),a.scale.setScalar(M),a.material.color.set(v),h(m,p,M,v,_,T)}function g(m,p,M,v){for(let _=0;_<2;_++){let T;for(let S=0;S<=16;S++){let w=S*Math.PI/8+_*2+M*5,A=new ir(Math.cos(w)*.36,.39+_*.28+Math.sin(w)*.145,Math.sin(w)*.36);A.multiplyScalar(m.body.scale.y).add(m.position),T&&u(T,A,v?.018:.01,p,S%2?s:r),T=A}}}function y(m,p,M,v,_,T,S){for(let w=0;w<T;w++){let A=S+2*Math.PI*w/T,b=m.clone().addScaledVector(M,Math.cos(A)*.69);b.y+=.79*Math.sin(A)+.23;let x=p.clone().sub(b).normalize();b.lerp(p,io(_,0,.92+.08*(w%3)/2));let C=b.clone().addScaledVector(x,T===1?-.67:-.43);u(C,b,.048,v,r),u(C,b,.011,16775661);let D=x.clone().cross(M).normalize();u(C.clone().addScaledVector(D,-.084),C.clone().addScaledVector(D,.084),.013,v)}}return(m,p,M)=>{let{source:v,victim:_,age:T,move:S,reply:w,contact:A,side:b,axis:x,tint:C,last:D}=M,F=Wc(v),I=Wc(_),P=m.plan.reduced,U=io(T,-.115,-.024)*(1-io(T,.003,.057)),z=hM(1+T/.079,0,1);s.count=r.count=o.count=0,a.visible=!1;let B=T>=0?1-io(T,0,.115):0;for(let H of m.plan.beats){let J=p-H.at;if(J<-.045||J>.15)continue;let se=io(J,-.045,0)*(1-io(J,.079,.15));H.move==="chain"||H.move==="bind"?(g(H.victim,H.tint,p,se>.28),P||h(H.victim.position.clone().setY(.039),nr,.61*se,H.tint,p,!1)):H.move==="seal"&&h(H.victim.position.clone().setY(.027),nr,.67*se,H.tint,p,!0)}if(U>0){let H=Ki(_);if((w==="ward"||w==="absorb")&&f(A,x,.54*U,H,p,!P),w==="clash"){let J=F.clone().lerp(A,z),se=I.clone().lerp(A,z);h(F,x,.38*U,C,p,!0),h(I,x,.37*U,H,-p,!0),u(F,J,.036,C),u(I,se,.038,H),P||d(I,se,.013,H,p*118)}if(["beam","prism","lance","duality","shatter","burst"].includes(S)){let J=F.clone().lerp(A,z);u(F,J,(S==="burst"?.083:.042)*U,C),u(F,J,.016*U,16775661),h(F,x,(D?.46:.23)*U,C,p,!P),P||d(F,J,.013,C,p*125,.135)}if((S==="blades"||S==="prism"||S==="pierce")&&y(F,A,b,C,z,S==="pierce"?1:P?3:6,p*5),S==="nova"||S==="meteor"||S==="duality"){let J=A.clone().addScaledVector(nr,1.15);h(J,nr,.76*U,C,p,!P),y(J,A,x,C,z,P?3:9,p*6)}if(S==="storm"||S==="thunder"||S==="meteor"){let J=F.clone().addScaledVector(nr,2.84);d(J,F,.027*U,C,p*118,.23),S==="storm"&&d(F,F.clone().lerp(A,z),.022,C,p*78)}if("nk".includes(v.t)&&!M.magic&&(d(v.arm.getWorldPosition(new ir),F,.015*U,C,p*253),v.t==="n"&&!P)){let J=v===m.a?1:-1;for(let se=0;se<12;se++){let pe=v.position.clone().addScaledVector(b,.21*Math.sin(se*6.7));pe.y+=.18+se*.067+Math.max(0,v.body.position.y),u(pe,pe.clone().addScaledVector(x,-J*U*(.32+se*.044)),.006,se%2?C:Zi(v).trail)}}"nk".includes(_.t)&&["parry","deflect"].includes(w)&&d(_.arm.getWorldPosition(new ir),I,.012*U,H,p*141)}if(B&&(M.heavy||S==="slam"||S==="nova"||S==="shatter"||S==="meteor")&&!M.miss){let H=A.clone().setY(.026);if(h(H,nr,.06+(1-B)*(D?1.36:.74),C,p,!1),!P)for(let J=0;J<19;J++){let se=new ir(Math.sin(J*2.4),0,Math.cos(J*2.4)),pe=H.clone().addScaledVector(se,(1-B)*(.38+J*.047));pe.y+=Math.sin(B*Math.PI)*(.12+J*.018),u(pe,pe.clone().addScaledVector(se,.14*B),.034*B,C,r)}}for(let H of[s,r,o])H.visible=H.count>0,H.visible&&(H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0)}}$e();function Am(i){let e={transparent:!0,blending:bn,depthWrite:!1},t=64,n=new Uint8Array(t*t*4);for(let w=0;w<t*t;w++){let A=Math.hypot(w%t-31.5,Math.floor(w/t)-31.5)/32;n.set([255,255,255,Math.round(255*Math.max(0,1-A)**3)],4*w)}let s=new Fi(n,t,t);s.needsUpdate=!0;let r=new li(new Jn({...e,map:s})),o=new Mn(new Oi(1,1),new _t({transparent:!0,map:s,depthWrite:!1,side:Vt,color:1642025}),9);o.frustumCulled=!1,i.add(o);let a=new Hi(10078975,.8);i.add(r,a,a.target);let l=new mt,c=new _t({...e,side:Vt}),u=new Mn(new Cn(.026,.012,.15),c,32);l.add(u);for(let w=0;w<32;w++){let A=new Rt,b=w*Math.PI/16;A.position.set(.88*Math.sin(b),0,.88*Math.cos(b)),A.rotation.y=b,w%4===0&&A.scale.set(2,1,2),A.updateMatrix(),u.setMatrixAt(w,A.matrix)}let d=new Qe(new Gs(.728,.745,64),c);d.rotation.x=-Math.PI/2,l.add(d),i.add(l);let h=new St,f=new Lt(new Float32Array(96),3);h.setAttribute("position",f);let g=[];for(let w=0;w<30;w+=2)g.push(w,w+1,w+2,w+1,w+3,w+2);h.setIndex(g);let y=new Qe(h,new _t({...e,side:Vt}));y.frustumCulled=!1,i.add(y);let m=new Mn(new zn(1),new _t({...e}),84);m.frustumCulled=!1;let p=new Rt;i.add(m);let M=new mt,v=new _t({...e}),_=Array.from({length:26},()=>{let w=new Qe(new en(.005,.007,1,5),v);return M.add(w),w});i.add(M);let T=new O(0,1,0);function S(w,A,b,x,C){let D=A;w.forEach((F,I)=>{let P=(I+1)/w.length,U=Math.sin(P*Math.PI)*C,z=A.clone().lerp(b,P);z.x+=U*Math.sin(I*13.5+x),z.y+=U*Math.cos(I*21.73+x),z.z+=U*Math.cos(I*7.48+x*2),F.position.lerpVectors(D,z,.5),F.scale.y=D.distanceTo(z)+.009,F.quaternion.setFromUnitVectors(T,z.clone().sub(D).normalize()),D=z})}return function(w,A,b,x,C,D,F,I,P,U,z){let B=w.plan.reduced;a.color.set(b.key[0]==="w"?10936319:16747420),a.target.position.copy(C),a.position.copy(C).addScaledVector(P,-3).y+=2;let H=x>=0?Math.max(0,1-x/.056):0;if(o.visible=!B&&!U&&b.key[0]==="b"&&x>=0&&x<.132,o.visible){let ue=x/.132;o.material.opacity=.55*(1-ue);for(let me=0;me<o.count;me++)p.position.copy(C).addScaledVector(P,(me%3-1)*.16),p.position.x+=Math.cos(me*2.4)*ue*.54,p.position.z+=Math.sin(me*2.4)*ue*.54,p.position.y+=ue*(.29+me*.061),p.quaternion.setFromUnitVectors(new O(0,0,1),P),p.scale.setScalar(.27+ue*.91),p.updateMatrix(),o.setMatrixAt(me,p.matrix);o.instanceMatrix.needsUpdate=!0}r.material.color.set(z),r.visible=D.visible||!U&&H>0,r.position.copy(D.visible?D.position:C),r.scale.setScalar(D.visible?1.65:(I?1.95:1.13)*Math.sqrt(H)),l.visible=!B&&!!F&&I&&x>-.1&&x<.15,l.position.copy(C),l.position.y=.027,l.rotation.y=A*7,l.scale.setScalar((F?1.35:.92)+Math.max(0,x)*3),c.opacity=Math.min(1,(x+.1)*18,(.15-x)*12),c.color.set(z);let J=Dt.smoothstep(x,.089,.245);if(m.visible=!B&&I&&x>.089&&x<.245,m.visible){m.material.color.set(w.d.dye),m.material.opacity=Math.min(1,J*8)*(1-J);for(let ue=0;ue<m.count;ue++){let me=ue*2.399+J*1.75,Ce=.06+ue%9*.032+J*.55;p.position.copy(w.d.position),p.position.x+=Math.cos(me)*Ce,p.position.z+=Math.sin(me)*Ce,p.position.y=.07+ue%11*.023+J*(.48+ue%13*.121),p.rotation.set(me,J*8,me*2),p.scale.set(.025,.075,.021).multiplyScalar(1-J*.63),p.updateMatrix(),m.setMatrixAt(ue,p.matrix)}m.instanceMatrix.needsUpdate=!0}(w.swing!==b||x<-.105||w.ribbon!==w.lock&&x<-.035)&&(w.ribbon=w.lock,w.swing=b,w.samples=[]);let se=b.arm.localToWorld(new O(0,b.tip,0)),pe=b.arm.localToWorld(new O(0,.09,0));if(M.visible=!B&&D.visible&&!U&&x>-.085&&x<.067,M.visible){v.color.set(z),v.opacity=Math.min(1,(x+.085)*22,(.067-x)*18);let ue=x<0?D.position:C;S(_.slice(0,13),se,ue,A*300,.083);let me=b.t==="q"&&I?ue.clone().addScaledVector(T,2.2):se;S(_.slice(13),me,ue,-A*180,.16)}D.visible&&(se.copy(D.position),pe.copy(se),pe.y-=.13),w.samples.unshift({tip:se,base:pe,t:A}),w.samples=w.samples.filter(ue=>A-ue.t<.055).slice(0,16),w.samples.forEach((ue,me)=>{let Ce=(A-ue.t)/.055,te=ue.base.clone().lerp(ue.tip,.32+.68*Ce);f.setXYZ(me*2,...ue.tip.toArray()),f.setXYZ(me*2+1,...te.toArray())}),f.needsUpdate=!0,h.setDrawRange(0,(w.samples.length-1)*6),y.visible=!B&&x>-.098&&x<.044,y.material.color.set(F?z:Zi(b).trail),y.material.opacity=Math.max(0,Math.min(.21,(x+.098)*13,(.044-x)*14))}}var Ta=i=>Dt.smoothstep(i,0,1),pt;window.addEventListener("portalvolume",()=>{window.portalMuted&&pt?.suspend()});var Rm=document.querySelector("#sound");function Im(){Rm.textContent=localStorage.muted==="yes"?"Sound off":"Sound on"}Im();Rm.onclick=()=>{localStorage.muted=localStorage.muted==="yes"?"no":"yes",Im()};document.addEventListener("click",()=>{window.AudioContext&&!window.portalMuted&&localStorage.muted!=="yes"&&(pt??=new AudioContext,pt.state==="suspended"&&pt.resume())});function Cm(i,e,t){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let n=pt.currentTime;if(so){let r=pt.createBufferSource(),o=pt.createBiquadFilter(),a=pt.createGain();r.buffer=so,o.type="lowpass",o.frequency.setValueAtTime(i?4200:7800,n),o.frequency.exponentialRampToValueAtTime(e?94:520,n+.11),a.gain.setValueAtTime(e?.42:.22,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.19),r.connect(o).connect(a).connect(pt.destination),r.start(),r.stop(n+.2)}let s={guard:[104,332,830],crush:[84,137,217],steel:[115,740,1130,1890]};for(let r of i?[330,495,660]:s[t]||s.steel){let o=pt.createOscillator(),a=pt.createGain();o.type=r<200?"triangle":"sine",o.frequency.setValueAtTime(r,n),o.frequency.exponentialRampToValueAtTime(r*(i?2:r<200?.24:.93),n+.22),a.gain.setValueAtTime((e?.095:.05)*(r>700?.42:1),n),a.gain.exponentialRampToValueAtTime(1e-4,n+(e?.65:.32)),o.connect(a).connect(pt.destination),o.start(),o.stop(n+.7)}}function ro(i){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let e=pt.currentTime,t=i==="r",n="bq".includes(i);for(let s of{p:[205,620],n:[142,290],b:[554,831],q:[659,988],k:[128,390],r:[105,56,240]}[i]){let r=pt.createOscillator(),o=pt.createGain();r.type=n?"sine":"triangle",r.frequency.setValueAtTime(s,e),r.frequency.exponentialRampToValueAtTime(s*(n?1.06:.28),e+.14),o.gain.setValueAtTime(t?.14:.032,e),o.gain.exponentialRampToValueAtTime(1e-4,e+(t||n?.42:.14)),r.connect(o).connect(pt.destination),r.start(),r.stop(e+.46)}}function Pm(i){let e=new mt,t=new _t({color:16765532}),n=new Vi(16755268,0,3),s=new Qe(new ia(.135,1),t),r=new Qe(new hi(1,.022,6,48),t);r.rotation.x=Math.PI/2,e.add(n,s,r);let o=new Cn(.008,.085,.008),a=new Mn(o,t,26),l=new Rt;a.frustumCulled=!1,a.instanceMatrix.setUsage(xa),e.add(a),i.add(e);let c=Am(e),u=Em(e);return function(h,f,g,y,m){if(e.visible=!!h?.d,!e.visible)return;let p=f;f=pm(p,h.plan.beats);let{a:M,d:v}=h,_=Sm(h,f),{index:T,source:S,age:w,contact:A,magic:b,last:x,miss:C,side:D,axis:F}=_;u(h,f,_),x&&!h.charged&&(h.charged=!0,fM(M.t,Math.max(.1,-w*h.duration/1e3))),h.drop&&!h.clatter&&f>.739+.17*(v.weapon==="Hammer"?.53:.64)&&(h.clatter=!0,Cm(!1,!1));let I=x?1.16:.86;w>=-.053&&h.swoosh!==T&&(h.swoosh=T,uM(_.heavy,b)),!C&&w>=0&&h.beat!==T&&(h.beat=T,Cm(b,x,_.sound),(x||_.heavy)&&dM());let P=!C&&w>=0&&w<.11;t.color.set(_.tint),n.color.copy(t.color);let U=S.arm.localToWorld(new O(0,S.tip,0));if(s.visible=b&&["bolt","seal","chain","bind","clash"].includes(_.move)&&w>=-.079&&w<0,s.position.copy(U).lerp(A,Ta(1+w/.079)),s.position.y+=.21*Math.sin(Math.PI*Ta(1+w/.079)),s.scale.setScalar(x?1.13:.61),n.position.copy(s.visible?s.position:A),n.intensity=s.visible?1.36:P?(x?2.9:1.6)*(1-Ta(w/.048)):0,h.plan.reduced&&(n.intensity*=.42),c(h,f,S,w,A,s,b,x,D,C,_.tint),r.visible=P&&!!b,r.position.copy(A),x?(r.rotation.set(Math.PI/2,0,0),r.position.y=.034):r.quaternion.setFromUnitVectors(new O(0,0,1),D),r.scale.setScalar(.035+Ta(w/.109)*(x?1.24:.38)),a.visible=P,a.count=0,P)for(let B=0;B<(h.plan.reduced?7:26);B++){let H=w*11,J=B*2.399,se=.33+B%7*.136;l.position.copy(A).addScaledVector(F,Math.cos(J)*se*H*I),l.position.addScaledVector(D,Math.sin(J)*se*H*.7),l.position.y+=H*(B%9*.284-.64-H*.95),!(l.position.y<=.025)&&(l.rotation.set(J,H,-J+H),l.scale.setScalar(I*(1-Ta(H))),l.updateMatrix(),a.setMatrixAt(a.count++,l.matrix))}P&&(a.instanceMatrix.needsUpdate=!0);let z=mm(h,p,_,g,y);for(let B of Object.values(m))B!==M&&B!==v&&(B.visible=z<.42);return _}}var so;function uM(i,e){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let t=pt.currentTime;if(!so){so=pt.createBuffer(1,Math.floor(pt.sampleRate*.29),pt.sampleRate);let o=so.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1}let n=pt.createBufferSource(),s=pt.createBiquadFilter(),r=pt.createGain();n.buffer=so,s.type="bandpass",s.frequency.setValueAtTime(e?480:i?840:2100,t),s.frequency.exponentialRampToValueAtTime(e?3600:180,t+.26),r.gain.setValueAtTime(.001,t),r.gain.exponentialRampToValueAtTime(.125,t+.115),r.gain.exponentialRampToValueAtTime(.001,t+.275),n.connect(s).connect(r).connect(pt.destination),n.start()}function dM(){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let i=pt.currentTime,e=pt.createOscillator(),t=pt.createGain();e.frequency.setValueAtTime(135,i),e.frequency.exponentialRampToValueAtTime(39,i+.37),t.gain.setValueAtTime(.32,i),t.gain.exponentialRampToValueAtTime(1e-4,i+1.1),e.connect(t).connect(pt.destination),e.start(),e.stop(i+1.12)}function fM(i,e){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let t=pt.currentTime,n={p:164,n:247,b:330,q:440,r:65,k:110}[i];for(let s of[1,1.5,2]){let r=pt.createOscillator(),o=pt.createGain();r.type=i==="r"?"triangle":"sine",r.frequency.setValueAtTime(n*s*.45,t),r.frequency.exponentialRampToValueAtTime(n*s,t+e),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.055,t+e*.86),o.gain.exponentialRampToValueAtTime(1e-4,t+e+.16),r.connect(o).connect(pt.destination),r.start(),r.stop(t+e+.17)}}var Wt=i=>Dt.smoothstep(i,0,1),Dm=matchMedia("(prefers-reduced-motion: reduce)");function Um(i,e,t){let{a:n,d:s,from:r,to:o,plan:a}=i,l=r.distanceTo(o),c=i.duration/qc.default.battle(a.tier),u=Math.min(1.28,l*.78),d=o.clone().lerp(r,u/l),h=Math.round((t?360:210)*c),f=qc.default.approach(n.t,l,c),g=Math.round((t?360:260)*c);i.walk={a:n,from:r,to:d,lead:h,scale:c,duration:f,total:h+f+g,defenderYaw:s.rotation.y,label:(t?"Counterattack  \xB7  ":"")+e.from.toUpperCase()+" \u2192 "+e.to.toUpperCase()},i.elapsed=0,i.from=d,a.opening=u}function nd(i,e,t){let{a:n,d:s,walk:r,elapsed:o}=i,a=Wt(o/r.total),l=n.position.clone().sub(s.position),c=Math.atan2(l.x,l.z)-r.defenderYaw;s.rotation.y=r.defenderYaw+Math.atan2(Math.sin(c),Math.cos(c))*Wt(o/(r.lead+r.duration*.72));let u=s.position.clone().lerp(n.position,.5);u.y=.46*Math.max(n.body.scale.y,s.body.scale.y);let d=Math.max(5.8,2.05*(l.length()+1.9)/Math.min(1,e.aspect),5.1/e.aspect),h=e.position.clone().sub(t).normalize(),f=i.plan.reduced?1:Wt(o/Math.min(570*r.scale,r.total*.55)),g=i.plan.reduced?Math.max(d,2.05*(r.from.distanceTo(s.position)+1.9)/Math.min(1,e.aspect)):d+(1-a)*2.6;i.plan.reduced&&u.lerpVectors(r.from,s.position,.5).setY(.55),e.position.lerp(u.clone().addScaledVector(h,g),f),t.lerp(u,f)}function Nm(i,e,t,n){let s=!1;for(let[r,o]of Object.entries(i)){if(o===t?.a||o===t?.d||o===t?.castle?.rook)continue;let a=!t&&r===e&&!Dm.matches?1:0;if(!o.ready&&!a)continue;o.readyTarget!==a&&(o.readyStart=n,o.readyFrom=o.ready||0,o.readyTarget=a);let l=Math.min(1,(n-o.readyStart)/235);s||=l<1;let c=o.ready=Dt.lerp(o.readyFrom,a,Wt(l)),u=o.t==="r"||o.t==="p";o.spine.rotation.set(.068*c,(u?-.14:.15)*c,0,"YXZ"),o.head.rotation.set(-.105*c,-o.spine.rotation.y*.85,0);for(let d of o.sides)ps(d,d.s*.035*c,.019*c,0,d.s*.036*c);o.body.position.y=-.019*c*o.body.scale.y,o.base.position.y=.019*c,$i(o,-.28*c,.63*c,.27*c)}return s}var Lm=new Gs(.94,1,32);function pM(){let i=[];function e(n,s,r,o,a){let l=Math.atan2(o-s,r-n),c=a*Math.sin(l),u=-a*Math.cos(l);i.push(n-c,0,s-u,n+c,0,s+u,r,0,o)}for(let n=0;n<9;n++){let s=n*2.4,r=0,o=0;for(let a=0;a<5;a++){let l=s+Math.sin(n*41+a*9)*.58,c=r+Math.cos(l)*.09,u=o+Math.sin(l)*.09;e(r,o,c,u,.024-a*.003),a===2&&e(r,o,r+.124*Math.cos(l+1),o+.124*Math.sin(l+1),.012),r=c,o=u}}let t=new St;return t.setAttribute("position",new gt(i,3)),t}function Fm(i){let e=pM(),t=new zn(1),n=new mt;i.add(n);let s=new _t({transparent:!0,side:Vt,blending:bn,depthWrite:!1}),r=Array.from({length:3},()=>new Qe(Lm,s)),o=Array.from({length:24},()=>new Qe(t,s));n.add(...r,...o);function a(f,g,y,m,p){let M=f.t;n.visible="nkbq".includes(M)&&localStorage.effects!=="low"&&localStorage.quality!=="low",n.visible&&(s.color.set(Ki(f)),s.opacity=Math.min(1,p*4),r.forEach((v,_)=>{v.visible=M!=="n"&&M!=="q",v.rotation.set(Math.PI/2,0,m*6),M==="b"?(v.position.copy(f.position),v.position.y=.12+_*.41+.13*Math.sin(9*m+_),v.scale.setScalar(.36+.08*Math.sin(m*7+_))):(v.position.copy(f.position),v.position.y=.025,v.scale.setScalar(.32+_*.072))}),o.forEach((v,_)=>{let T=_*Math.PI/12+m*4;if(v.visible=!0,v.rotation.set(0,T,0),M==="q"){let S=m*9+Math.floor(_/8)*2.094-_%8*.13;v.position.copy(f.position).add(new O(Math.sin(S)*.48,.7+.3*Math.sin(S*2),Math.cos(S)*.48)),v.scale.setScalar(.066*(1-_%8/8))}else if(M==="n"){let S=Math.max(0,m-_*.011);v.position.lerpVectors(g,y,Wt(S)),v.position.y=.22+.96*Math.sin(S*Math.PI),v.scale.setScalar(.07*(1-_/24))}else v.position.copy(f.position).add(new O(Math.sin(T)*.41,M==="b"?(m*2+_/24)%1.25:.097,Math.cos(T)*.41)),v.scale.set(.023,M==="k"&&_%3===0?.15:.049,.023)}))}let l=Array.from({length:18},()=>{let f=new mt,g=(M,v)=>{let _=new Qe(M,new _t({side:Vt,color:v,transparent:!0,depthWrite:!1}));return f.add(_),_},y=g(e,1183266),m=g(Lm,16777215);m.rotation.x=-Math.PI/2;let p=Array.from({length:10},()=>g(t,16777215));return i.add(f),f.visible=!1,{group:f,ring:m,crack:y,bits:p}}),c=0;function u(f,g,y,m){let p=l[c++%l.length];p.start=y,p.type=f.t,p.group.visible=!0,p.group.position.copy(g),p.group.position.y=.029,p.group.rotation.y=c*2.4,p.crack.visible=f.t==="r",p.ring.material.color.set(Ki(f)),p.bits.forEach((M,v)=>M.material.color.set(f.t==="r"&&v%2?4537940:Ki(f)))}function d(f,g){for(let{group:y,ring:m,crack:p,bits:M,start:v,type:_}of l){if(!y.visible)continue;let T=_==="r",S="bq".includes(_),w=_==="k",A=Math.max(0,(f-v)/1e3),b=A/(T?2.2:S?.87:.58);if(b>=1){y.visible=!1;continue}if(T&&!Dm.matches&&localStorage.effects!=="low"&&localStorage.quality!=="low"&&A<.26){let x=(1-A/.26)*g.position.length()*.0048;g.position.x+=Math.sin(A*135)*x,g.position.y+=Math.cos(A*94)*x}p.material.opacity=1-Wt((b-.52)*2.09),p.scale.setScalar(.22+.89*Wt(A*9)),m.scale.setScalar(.08+(T?.72:w?.5:S?.35:.18)*Wt(A*2.7)),m.material.opacity=(T?.92:.67)*(1-Wt(A*2)),M.forEach((x,C)=>{let D=C*2.4,F=A*(.72+C*.091),I=S?F*.73:F*(T?1.7:w?.96:.67)-F*F*2.7;x.visible=I>0&&b<1,x.visible&&(x.position.set(Math.cos(D)*F*.62,I,Math.sin(D)*F*.62),x.rotation.set(F*9,D,F*4),x.scale.setScalar((T?.064:S?.029:.021)*(1-b)),x.scale.y*=S?2.8:1,x.material.opacity=1-b)})}}function h(f,g,y){let{a:m,from:p,to:M}=f,v=m.t,_=p.distanceTo(M),T=Math.min(1,Math.max(0,(g-f.start)/(f.duration||(0,qc.default)(v,_)))),S=!f.duration,w=S?Math.min(1,T/.85):T,A=S?Wt((T-.85)/.15):0,b=v==="r",x=v==="n",C=v==="k",D=v==="b",F=v==="q",I=m.body.scale.y,P=Math.max(3,1+Math.ceil(_/(I*(b?.344:C?.32:.369)))),U=_/((P-1)*I),z=w*P,B=Math.min(Math.floor(z),P-1),H=z-B,J=B%2?-1:1,se=Math.sin(Math.PI*H),pe=se*se,ue=Wt(Math.min(w,1-w)*P*1.8),me=ue*(1-pe),Ce=x||D||F,te=Math.max(0,Math.min(1,(w-.134)/.705)),ne=x?4*te*(1-te):Math.sin(w*Math.PI),Ee=H+(Wt(H)-H)*(b?.77:.18),De=x?te:Ce?Wt(w):B===0?.5*Ee**2/(P-1):B===P-1?1-.5*(1-Ee)**2/(P-1):(B+Ee-.5)/(P-1),Z=Math.atan2(M.x-p.x,M.z-p.z);f.heading===void 0&&(f.heading=m.rotation.y);let Se=Z-f.heading,qe=Wt(w*Math.max(5,P*1.35));m.rotation.y=f.heading+Math.atan2(Math.sin(Se),Math.cos(Se))*qe*(1-A),m.position.lerpVectors(p,M,De),m.base.visible=!1;let N=x?ne*.98:D?.205*ne:F?.13*ne:0,le=x?.108*Wt(w/.126)*(1-Wt((w-.126)/.12)):0,re=x?.115*Wt((w-.799)/.073)*(1-Wt((w-.872)/.128)):0,X=x?le+re:Ce?0:ue*(b?.028:.012)+me*(b?.056:.044);m.shadow.scale.set(.35-.12*ne*x,.32-.1*ne*x,1);let j=J*pe;m.body.position.set(-j*(Ce?0:b?.052:.024)*I,N-X*I,0),m.body.rotation.set(0,0,0);let ae=-J*Math.cos(H*Math.PI)*ue,ce=Ce?(F?-.45:D?.29:.51)*ne:ae*(C?.094:b?.128:.22),ye=x?.36*ne+le*1.8+re*2:b?.084*ue+.16*me:C?.021*ue:D?-.092*ne:F?.088*ne:.121*ue;m.spine.rotation.set(ye,ce,Ce?-.093*ne:j*(b?.113:.058),"YXZ"),m.head.rotation.set(-ye*.78,-ce*.86,-m.spine.rotation.z*.52);for(let Ne of m.sides){let L=J===Ne.s,E=Math.max(0,B-1),q=Math.min(P-1,B+1),ie=((L?Dt.lerp(E,q,Wt(H)):B)-De*(P-1))*U,de=L?pe*(b?.136:C?.078:.112):0,oe=L?.33*Math.sin(2*Math.PI*H)*se:0;Ce&&(ie=ne*(x?Ne.s*.163:-.079+.056*Ne.s),de=ne*(x?Ne.s>0?.195:.105:D?.028:.048)),ps(Ne,ie,X,de,Ce?Ne.s*.06*ne:j*.085,Ce?ne*(x?.22:.38):oe)}$i(m,Ce?ne*.75:ae,me,Ce?ne:j,x?ne:0);let Ke=Ce?w<.13?0:w<(x?.842:.908)?1:2:Math.min(P,Math.floor(z+.045));if(Ke>0&&f.step!==Ke){f.step=Ke;let Ne=Ke%2?1:-1,L=Ce?m.position.clone():p.clone().lerp(M,Math.min(1,Ke/(P-1)));L.x+=Math.cos(Z)*Ne*.105*I,L.z-=Math.sin(Z)*Ne*.105*I,u(m,L,g,Ne),ro(v)}if(a(m,p,M,w,ne),f.castle){let{rook:Ne,start:L,end:E}=f.castle;Ne.position.lerpVectors(L,E,Wt(w)),Ne.position.z+=Math.sign(L.z)*.57*ne,Ne.position.y=.095*ne,Ne.rotation.y=(Ne.key[0]==="w"?Math.PI:0)+.24*Math.sin(Math.PI*2*w),Ne.base.visible=!1,w>.88&&!f.placed&&(u(Ne,E,g),ro("r"),f.placed=!0)}return T>=1}return{tick:d,walk:h,stamp:u,get active(){return l.some(f=>f.group.visible)},hide(){n.visible=!1},reset(){n.visible=!1;for(let f of l)f.group.visible=!1}}}$e();var Ea=document.querySelector("#fullscreen"),Ji=document.documentElement;if(!window.CROWN_PORTAL&&self===top&&["localhost","127.0.0.1","[::1]",""].includes(location.hostname)){Ea.hidden=!1;let i=()=>document.fullscreenElement||document.webkitFullscreenElement||Ji.classList.contains("focus"),e=()=>{Ea.ariaLabel=Ea.title=i()?"Exit fullscreen":"Fullscreen",Ea.textContent=i()?"\u2199":"\u26F6"};Ea.onclick=async()=>{let t=Ji.requestFullscreen||Ji.webkitRequestFullscreen,n=document.exitFullscreen||document.webkitExitFullscreen;try{Ji.classList.contains("focus")?Ji.classList.remove("focus"):i()?await n.call(document):t?await t.call(Ji):Ji.classList.add("focus")}catch{Ji.classList.toggle("focus")}e()},document.addEventListener("fullscreenchange",e),document.addEventListener("webkitfullscreenchange",e),document.addEventListener("keydown",t=>{t.key==="Escape"&&(Ji.classList.remove("focus"),e())}),e()}function Om(i,e,t,n){let s=matchMedia("(orientation: landscape) and (max-height: 600px)"),r=new ha,o=new O,a=null,l,c,u=null,d=null;i.title="Scroll to zoom \xB7 Left drag to pan \xB7 Right drag to orbit";let h=document.createElement("button");h.id="orbitMode",e.closest("label").before(h),e.step="0.1";let f=!0,g=0,y=!1;function m(){let Z=n();y=Z!==null,g=Z==="b"?180:0,h.hidden=!y,h.textContent=f?"Free orbit":g?"Black side":"White side",h.title=f?"Return to your side":"Unlock 360\xB0 rotation",h.setAttribute("aria-pressed",String(f));let Se=y&&!f?50:180;e.min=g-Se,e.max=g+Se}h.onclick=()=>{f=!f,m(),f||(e.value=g,u=null,me(0,0))};let p=[];for(let Z of[-1,1])for(let Se of[-1,1])p.push(new O(Z*4.32,0,Se*4.32),new O(Z*3.65,1.34,Se*3.65));let M=new O,v,_=null,T=!1,S=new Map,w=!1,A=!1,b,x,C,D,F=1,I=0,P=0,U,z,B,H=!1,J=document.createElement("div");J.className="zoom",J.innerHTML='<button title="Zoom out" aria-label="Zoom out">\u2212</button><output>100%</output><button title="Zoom in" aria-label="Zoom in">+</button>',e.closest("label").after(J);let[se,pe]=J.querySelectorAll("button"),ue=(Z,Se)=>Math.max(-Se,Math.min(Se,Z));function me(Z,Se){let qe=Math.max(.34,(F-1)*.5+.29);I=ue(Z,qe),P=ue(Se,qe)}function Ce(Z,Se=0,qe=0){let N=F;F=Math.max(.55,Math.min(5,Z)),me(Se+(I-Se)*F/N,qe+(P-qe)*F/N),J.querySelector("output").textContent=Math.round(F*100)+"%",se.disabled=F<=.55,pe.disabled=F>=5}let te=!1,ne=[{zoom:1,x:0,y:0},{zoom:1,x:0,y:0}];se.onclick=()=>Ce(F-.15),pe.onclick=()=>Ce(F+.15),i.addEventListener("wheel",Z=>{!t()||Z.ctrlKey||(Z.preventDefault(),Ce(F*Math.exp(-ue(Z.deltaY*(Z.deltaMode?16:1),160)*.00135),Z.offsetX/i.clientWidth-.5,Z.offsetY/i.clientHeight-.5))},{passive:!1}),i.oncontextmenu=Z=>Z.preventDefault();let Ee=()=>{let[Z,Se]=S.values();return[(Z.clientX+Se.clientX)/2,(Z.clientY+Se.clientY)/2]},De=()=>{let[Z,Se]=S.values();return Math.max(1,Math.hypot(Z.clientX-Se.clientX,Z.clientY-Se.clientY))};return i.onpointerdown=Z=>{if(!(S.size>=2)&&(w=!1,!!t())){if(i.setPointerCapture(Z.pointerId),S.set(Z.pointerId,Z),b=Z,x=Number(e.value),l=r.phi,c=r.theta,U=I,z=P,S.size===1&&(A=!1,H=Z.pointerType==="mouse"&&Z.button!==2),_=null,!H&&y&&!d&&v&&F>1.05){let Se=v.position,qe=new O(0,0,.5).unproject(v).sub(Se);if(qe.y<-1e-4){let N=Se.clone().addScaledVector(qe,-Se.y/qe.y);Math.max(Math.abs(N.x),Math.abs(N.z))<4.5&&(_=N)}}S.size>=2&&(C=De(),D=F,B=Ee(),w=A=!0)}},i.onpointermove=Z=>{if(!S.has(Z.pointerId))return;S.set(Z.pointerId,Z);let Se=Z.clientX-b.clientX,qe=Z.clientY-b.clientY;if(Math.hypot(Se,qe)>5&&(w=!0),!(!w||!t())){if(i.style.cursor="grabbing",S.size>=2){Ce(D*De()/C);let[N,le]=Ee(),re=i.getBoundingClientRect(),X=(B[0]-re.left)/re.width-.5,j=(B[1]-re.top)/re.height-.5;me(X+(U-X)*F/D+(N-B[0])/re.width,j+(z-j)*F/D+(le-B[1])/re.height)}else if(!A&&H)me(U+Se/i.clientWidth,z+qe/i.clientHeight);else if(!A){let N=y&&!f&&!d,le=Z.pointerType==="touch",re=Se*(N?1.85:le?3.1:3.45)/i.clientWidth,X=le?Math.sign(qe)*Math.max(0,Math.abs(qe)-8)/Math.max(360,i.clientHeight):qe/i.clientHeight,j=Math.max(.09,Math.min(N?1.02:1.55,l-X*(le?1:N?1.18:1.85)));if(d)a??=r.clone(),a.theta=c-re,a.phi=j;else{T=!0,u=j;let ae=x-g-re*180/Math.PI;e.value=g+(N?ue(ae,50):(ae%360+540)%360-180)}}}},i.onpointerup=i.onpointercancel=i.onlostpointercapture=Z=>{S.delete(Z.pointerId)&&(i.style.cursor="",S.size===1&&(b=[...S.values()][0],x=Number(e.value),A=!1,H=!1,_=null,l=r.phi,c=r.theta))},i.addEventListener("click",Z=>{w&&Z.stopImmediatePropagation()},!0),{configure:m,get moving(){return S.size>0},switchDuel(Z){if(Z===te)return;h.hidden=Z||!y,ne[Number(te)]={zoom:F,x:I,y:P},te=Z;let Se=ne[Number(Z)];Ce(Se.zoom),me(Se.x,Se.y),S.clear(),i.style.cursor=""},apply(Z,Se,qe){if(d!==qe&&(d=qe,a=null),o.subVectors(Z.position,Se),r.setFromVector3(o),a&&qe){let{a:N,d:le}=qe;Se.copy(N.position),le.visible&&Se.lerp(le.position,.5),Se.y=Math.max(N.body.scale.y,le.body.scale.y)*.5,a.radius=Math.max(a.radius,2.35*Math.max(N.body.scale.y,le.body.scale.y),3.8/Z.aspect),r.copy(a),Z.up.set(0,1,0)}else!qe&&u!==null&&(r.phi=u);if((a||!qe&&u!==null)&&(Z.position.copy(Se).add(o.setFromSpherical(r)),Z.position.y=Math.max(.12,Z.position.y)),v=Z,y&&!qe){Z.lookAt(Se),Z.updateMatrixWorld();let N=Math.tan(Z.fov*Math.PI/360),le=s.matches,re=le?-1/0:0;for(let X of p){M.copy(X).applyMatrix4(Z.matrixWorldInverse);let j=le?.94:i.clientHeight<475?.89:.84,ae=le?.92:i.clientHeight<475?.755:.79,ce=Math.max(Math.abs(M.x)/(.962*Z.aspect),Math.abs(M.y)/(M.y>0?j:ae))/N;re=Math.max(re,ce+M.z)}(le||re>0)&&Z.position.addScaledVector(o.subVectors(Z.position,Se).normalize(),re),T&&_&&(Z.updateMatrixWorld(),M.copy(_).applyMatrix4(Z.matrixWorldInverse),me(-M.x*F/(2*N*Z.aspect*-M.z),M.y*F/(2*N*-M.z)))}T=!1,Z.zoom=F,I||P?Z.setViewOffset(i.clientWidth,i.clientHeight,-I*i.clientWidth,-P*i.clientHeight,i.clientWidth,i.clientHeight):Z.view?.enabled&&Z.clearViewOffset()},reset(Z=!1){Z&&(ne[0]=ne[1]={zoom:1,x:0,y:0},te=!1),a=null,_=null,T=!1,(Z||!d)&&(u=null,f=!0,m()),Ce(1),me(0,0),S.clear(),i.style.cursor=""}}}$e();var id=document.querySelector("#music"),gn,sd,oo=0,ji=0,mM=[[50,57,65,69],[46,53,62,65],[48,55,64,67],[45,52,61,64]];function Bm(){if(!(!gn||gn.state!=="running"||localStorage.music!=="on"||document.hidden))for(ji<gn.currentTime&&(ji=gn.currentTime+.04);ji<gn.currentTime+.35;){let e=function(t,n,s,r){let o=gn.createOscillator(),a=gn.createGain();o.type=r<.1?"triangle":"sine",o.frequency.value=440*2**((t-69)/12),a.gain.setValueAtTime(0,ji),a.gain.linearRampToValueAtTime(n,ji+r),a.gain.exponentialRampToValueAtTime(1e-4,ji+s),o.connect(a).connect(sd),o.start(ji),o.stop(ji+s)},i=mM[Math.floor(oo/8)%4];oo%8===0&&(e(i[0]-12,.12,5,.6),e(i[1],.055,4,.7)),e(i[[0,1,2,1,3,2,1,2][oo%8]],.037,1.85,.025),oo%4===2&&e(i[oo%8===2?2:1]+12,.02,2.6,.22),ji+=.49,oo++}}function km(){id.textContent=window.AudioContext?"\u266B Music "+(localStorage.music==="on"?"on":"off"):"Music unavailable",id.disabled=!window.AudioContext}function rd(){let i=localStorage.music==="on"&&!document.hidden&&!window.portalMuted;i&&!gn&&window.AudioContext&&(gn=new AudioContext,sd=gn.createGain(),sd.connect(gn.destination),setInterval(Bm,140)),gn&&(i?gn.resume().then(Bm):gn.suspend())}km();id.onclick=()=>{localStorage.music=localStorage.music==="on"?"off":"on",km()};document.addEventListener("click",rd);window.addEventListener("portalvolume",()=>{gn&&rd()});document.addEventListener("visibilitychange",()=>{gn&&rd()});function gM(){let i=document.createElement("canvas");i.width=2048,i.height=512;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);for(let[a,l]of[[0,"#050b1a"],[.27,"#122645"],[.46,"#214767"],[.61,"#9c7693"],[.72,"#384462"],[1,"#081126"]])t.addColorStop(a,l);e.fillStyle=t,e.fillRect(0,0,2048,512);let n=517,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<2400;a++)e.fillStyle="rgba(200,227,255,"+s()*.8+")",e.fillRect(s()*2048,s()*270,s()*1.7+.32,1);for(let a=0;a<3;a++){let l=238+a*30;e.fillStyle=["#465777","#243956","#14243f"][a],e.beginPath(),e.moveTo(0,512);for(let c=0;c<=2048;c+=3){let u=c*Math.PI/1024;e.lineTo(c,l+Math.sin(u*16+a)*18+Math.cos(u*28+a)*12+Math.cos(u*65)*4+s()*4)}e.lineTo(2048,512),e.fill()}let r=new Bn(i);r.colorSpace=Pt;let o=new Qe(new en(34,34,29,64,1,!0),new _t({side:Yt,map:r,fog:!1}));return o.position.y=1,o}function _M(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createRadialGradient(256,256,0,256,256,255);for(let[r,o]of[[0,"#fffdf3"],[.2,"#fff6dc"],[.211,"#ffeac2"],[.215,"#ffe8c798"],[.34,"#ffecbd39"],[.71,"#b0ddff18"],[1,"#8ecaff00"]])t.addColorStop(r,o);e.fillStyle=t,e.fillRect(0,0,512,512);let n=new Bn(i);n.colorSpace=Pt;let s=new li(new Jn({map:n,fog:!1,depthWrite:!1}));return s.position.set(-8.8,5.95,-23),s.scale.setScalar(11.6),s}function zm(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new St,n=Array.from({length:118},()=>[Math.random()*Math.PI*2,6.25+Math.random()*2.7,Math.random()*6]),s=new Lt(new Float32Array(n.length*3),3);t.setAttribute("position",s);let r=new Vs(t,new cs({color:16759400,size:.042,transparent:!0,opacity:.8,blending:bn}));r.frustumCulled=!1,i.add(r),i.add(gM(),_M());let o=new Vi(10473471,2.5,6);return o.position.set(-1,2.6,1.7),i.add(o),function(a,l,c,u,d,h){let f=e.matches?0:a*.001;if(o.visible=c,!r.visible&&!c)return;n.forEach(([m,p,M],v)=>{let _=m+.06*f;s.setXYZ(v,Math.sin(_)*p,(M+f*.29)%6-1.4,Math.cos(_)*p)}),s.needsUpdate=!0;let g=0;for(let m of Object.values(l)){if(!c||m===h?.a||m===h?.d)continue;let p=f*1.85+g++*2.39,M=m.t==="r",v=Math.sin(p*.76);m.body.rotation.x=(M?.011:.016)*v,m.spine.rotation.set(.019*v,.048*Math.sin(p*.43),0),m.head.rotation.set(-.015*v,.072*Math.sin(p*.52),0);for(let _ of m.sides)fs(m,_);m.shield.rotation.z=.038*Math.cos(p),m.arm.rotation.x=(M?.19:.08)+.038*Math.cos(p*.84)}if(!c)return;let y=Math.max(6.25,6.6/u.aspect);u.position.set(.44*Math.sin(f*.18),1.28+.08*Math.cos(f*.32),y),d.set(0,1.23,0)}}$e();var Vm=ah(Hc()),Aa=O,wi=Dt.smoothstep;function Hm(i,e,t,n=localStorage){let s=Object.values(i).filter(l=>l.t==="k"),r=s.find(l=>l.key[0]!==e),o=s.find(l=>l.key[0]===e),a=["2100","3200"].includes(n.speed);return{a:r,d:o,from:r.position.clone(),to:o.position.clone(),mate:!0,start:t,duration:Vm.default.battle("mate",a,Number(n.playback)||1),plan:{title:"Checkmate",reduced:n.effects==="low"||n.quality==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches}}}function Gm(i){let e=new mt,t=new Vi(16777215,0,5),n=new _t({transparent:!0,depthWrite:!1,blending:bn}),s=new Qe(new hi(1,.014,6,64),n);s.rotation.x=Math.PI/2;let r=new Mn(new zn(1),n,44),o=new Rt;return r.frustumCulled=!1,e.add(t,s,r),i.add(e),(a,l,c,u,d)=>{if(e.visible=!!a?.mate,!e.visible)return;let{a:h,d:f,from:g,to:y,plan:m}=a,p=y.clone().sub(g).normalize(),M=p.clone().cross(new Aa(0,1,0)),v=Math.atan2(p.x,p.z),_=wi(l,0,.14)*(1-wi(l,.866,1)),T=wi(l,.23,.51)*_,S=wi(l,.46,.73)*_,w=wi(l,.43,.69),A=y.clone().lerp(g,.5),b=(P,U,z)=>{P.position.lerpVectors(U,A.clone().addScaledVector(p,z*.96),_);let B=P.key[0]==="w"?Math.PI:0,H=v+(z>0?Math.PI:0)-B;P.rotation.y=B+Math.atan2(Math.sin(H),Math.cos(H))*_,P.base.visible=_<.33,P.body.rotation.set(0,0,0),P.spine.rotation.set(0,0,0),P.head.rotation.set(0,0,0),$i(P)};b(h,g,-1),b(f,y,1);let x=wi(l,.08,.2)*(1-wi(l,.29,.43));f.head.rotation.set(.24*x+.31*T,-.5*x,0),f.power(1-wi(l,.16,.42)*_),tr(f,"kneel",wi(l,.2,.52),_),f.body.position.y=-.199*f.body.scale.y*T;for(let P of f.sides){let U=P.s===-1;ps(P,(U?-.186:.156)*T,.199*T,0,.058*P.s*T,U?.95*T:0)}yt(f,f.sides[0],new Aa(-.16,.476,.19),T),yt(f,f.sides[1],new Aa(.19,.561,.216),T),tr(h,"raise",wi(l,.47,.73),S),yt(h,h.sides[1],new Aa(.199,.899,.119),S),yt(h,h.sides[0],new Aa(-.222,.6,.07),S),h.head.rotation.x=-.135*S;for(let P of[h,f])for(let U of P.sides)fs(P,U);l>.44&&!a.knelt&&(a.knelt=!0,ro("k")),l>.67&&!a.raised&&(a.raised=!0,ro("q"));let C=Ki(h);if(n.color.set(C),t.color.set(C),n.opacity=.82*S,t.position.copy(h.position).addScaledVector(M,-.61).y=1.56,t.intensity=S*(m.reduced?.83:2.5),s.position.copy(h.position).y=.026,s.scale.setScalar(.33+.66*S),r.visible=S>0&&!m.reduced,r.visible){for(let P=0;P<r.count;P++){let U=P*2.4+l*3,z=(P*.397+l*2.9)%1;o.position.set(.78*Math.cos(U),z*2.35,.78*Math.sin(U)).add(h.position),o.scale.set(.016,.083,.016).multiplyScalar(Math.sin(Math.PI*z)),o.updateMatrix(),r.setMatrixAt(P,o.matrix)}r.instanceMatrix.needsUpdate=!0}for(let P of Object.values(d))P!==h&&P!==f&&(P.visible=_<.35);let D=f.position.clone().lerp(h.position,.21+.58*w);D.y=.82-.19*T+.53*w;let F=Math.max(4.22,4.72/c.aspect)+(m.reduced?0:1.97*Math.sin(w*Math.PI)),I=D.clone().addScaledVector(M,-F).addScaledVector(p,1.16*(2*w-1));return I.y+=.34-.58*w,c.position.lerp(I,_),u.lerp(D,_),A}}$e();function xM(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function yM(i,e,t,n,s){let r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function vM(...i){let[e,...t]=i,n=e;for(let s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function MM(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function bM(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function lo(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,lo.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}bM(lo,Error);function od(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}lo.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=od("",r.line.toString().length," "),c=t[s.line-1],u=s.line===a.line?a.column:c.length+1,d=u-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+od("",s.column-1," ")+od("",d,"^")}else e+=`
 at `+o}return e};lo.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var u=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return t[c.type](c)}function a(c){var u=c.map(o),d,h;if(u.sort(),u.length>0){for(d=1,h=1;d<u.length;d++)u[d-1]!==u[d]&&(u[h]=u[d],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function SM(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:Ua},r=Ua,o="[",a='"',l="]",c=".",u="O-O-O",d="O-O",h="0-0-0",f="0-0",g="$",y="{",m="}",p=";",M="(",v=")",_="1-0",T="0-1",S="1/2-1/2",w="*",A=/^[a-zA-Z]/,b=/^[^"]/,x=/^[0-9]/,C=/^[.]/,D=/^[a-zA-Z1-8\-=]/,F=/^[+#]/,I=/^[!?]/,P=/^[^}]/,U=/^[^\r\n]/,z=/^[ \t\r\n]/,B=on("tag pair"),H=kt("[",!1),J=kt('"',!1),se=kt("]",!1),pe=on("tag name"),ue=xn([["a","z"],["A","Z"]],!1,!1),me=on("tag value"),Ce=xn(['"'],!0,!1),te=on("move number"),ne=xn([["0","9"]],!1,!1),Ee=kt(".",!1),De=xn(["."],!1,!1),Z=on("standard algebraic notation"),Se=kt("O-O-O",!1),qe=kt("O-O",!1),N=kt("0-0-0",!1),le=kt("0-0",!1),re=xn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),X=xn(["+","#"],!1,!1),j=on("suffix annotation"),ae=xn(["!","?"],!1,!1),ce=on("NAG"),ye=kt("$",!1),Ke=on("brace comment"),Ne=kt("{",!1),L=xn(["}"],!0,!1),E=kt("}",!1),q=on("rest of line comment"),ie=kt(";",!1),de=xn(["\r",`
`],!0,!1),oe=on("variation"),He=kt("(",!1),be=kt(")",!1),Be=on("game termination marker"),ke=kt("1-0",!1),ge=kt("0-1",!1),Le=kt("1/2-1/2",!1),je=kt("*",!1),We=on("whitespace"),Ae=xn([" ","	","\r",`
`],!1,!1),at=function(V,$){return MM(V,$)},k=function(V){return Object.fromEntries(V)},ve=function(V,$){return[V,$]},we=function(V,$){return{root:V,marker:$}},Fe=function(V,$){return vM(xM(V),...$.flat())},_e=function(V,$,Y,fe,Re){return yM(V,$,Y,fe,Re)},he=function(V){return V},ze=function(V){return V.replace(/[\r\n]+/g," ")},st=function(V){return V.trim()},Ct=function(V){return V},vt=function(V,$){return{result:V,comment:$}},K=e.peg$currPos|0,rn=[{line:1,column:1}],Tn=K,Xn=e.peg$maxFailExpected||[],Te=e.peg$silentFails|0,es;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function kt(V,$){return{type:"literal",text:V,ignoreCase:$}}function xn(V,$,Y){return{type:"class",parts:V,inverted:$,ignoreCase:Y}}function Da(){return{type:"end"}}function on(V){return{type:"other",description:V}}function fo(V){var $=rn[V],Y;if($)return $;if(V>=rn.length)Y=rn.length-1;else for(Y=V;!rn[--Y];);for($=rn[Y],$={line:$.line,column:$.column};Y<V;)i.charCodeAt(Y)===10?($.line++,$.column=1):$.column++,Y++;return rn[V]=$,$}function po(V,$,Y){var fe=fo(V),Re=fo($),Ve={source:n,start:{offset:V,line:fe.line,column:fe.column},end:{offset:$,line:Re.line,column:Re.column}};return Ve}function Xe(V){K<Tn||(K>Tn&&(Tn=K,Xn=[]),Xn.push(V))}function ih(V,$,Y){return new lo(lo.buildMessage(V,$),V,$,Y)}function Ua(){var V,$,Y;return V=K,$=sh(),Y=G(),V=at($,Y),V}function sh(){var V,$,Y;for(V=K,$=[],Y=Na();Y!==t;)$.push(Y),Y=Na();return Y=ot(),V=k($),V}function Na(){var V,$,Y,fe,Re,Ve,zt;return Te++,V=K,ot(),i.charCodeAt(K)===91?($=o,K++):($=t,Te===0&&Xe(H)),$!==t?(ot(),Y=rh(),Y!==t?(ot(),i.charCodeAt(K)===34?(fe=a,K++):(fe=t,Te===0&&Xe(J)),fe!==t?(Re=R(),i.charCodeAt(K)===34?(Ve=a,K++):(Ve=t,Te===0&&Xe(J)),Ve!==t?(ot(),i.charCodeAt(K)===93?(zt=l,K++):(zt=t,Te===0&&Xe(se)),zt!==t?V=ve(Y,Re):(K=V,V=t)):(K=V,V=t)):(K=V,V=t)):(K=V,V=t)):(K=V,V=t),Te--,V===t&&Te===0&&Xe(B),V}function rh(){var V,$,Y;if(Te++,V=K,$=[],Y=i.charAt(K),A.test(Y)?K++:(Y=t,Te===0&&Xe(ue)),Y!==t)for(;Y!==t;)$.push(Y),Y=i.charAt(K),A.test(Y)?K++:(Y=t,Te===0&&Xe(ue));else $=t;return $!==t?V=i.substring(V,K):V=$,Te--,V===t&&($=t,Te===0&&Xe(pe)),V}function R(){var V,$,Y;for(Te++,V=K,$=[],Y=i.charAt(K),b.test(Y)?K++:(Y=t,Te===0&&Xe(Ce));Y!==t;)$.push(Y),Y=i.charAt(K),b.test(Y)?K++:(Y=t,Te===0&&Xe(Ce));return V=i.substring(V,K),Te--,$=t,Te===0&&Xe(me),V}function G(){var V,$,Y;return V=K,$=Q(),ot(),Y=ft(),Y===t&&(Y=null),ot(),V=we($,Y),V}function Q(){var V,$,Y,fe;for(V=K,$=Ue(),$===t&&($=null),Y=[],fe=ee();fe!==t;)Y.push(fe),fe=ee();return V=Fe($,Y),V}function ee(){var V,$,Y,fe,Re,Ve,zt,Qn;if(V=K,ot(),W(),ot(),$=xe(),$!==t){for(Y=Pe(),Y===t&&(Y=null),fe=[],Re=Oe();Re!==t;)fe.push(Re),Re=Oe();for(Re=ot(),Ve=Ue(),Ve===t&&(Ve=null),zt=[],Qn=Ye();Qn!==t;)zt.push(Qn),Qn=Ye();V=_e($,Y,fe,Ve,zt)}else K=V,V=t;return V}function W(){var V,$,Y,fe,Re,Ve;for(Te++,V=K,$=[],Y=i.charAt(K),x.test(Y)?K++:(Y=t,Te===0&&Xe(ne));Y!==t;)$.push(Y),Y=i.charAt(K),x.test(Y)?K++:(Y=t,Te===0&&Xe(ne));if(i.charCodeAt(K)===46?(Y=c,K++):(Y=t,Te===0&&Xe(Ee)),Y!==t){for(fe=ot(),Re=[],Ve=i.charAt(K),C.test(Ve)?K++:(Ve=t,Te===0&&Xe(De));Ve!==t;)Re.push(Ve),Ve=i.charAt(K),C.test(Ve)?K++:(Ve=t,Te===0&&Xe(De));$=[$,Y,fe,Re],V=$}else K=V,V=t;return Te--,V===t&&($=t,Te===0&&Xe(te)),V}function xe(){var V,$,Y,fe,Re,Ve;if(Te++,V=K,$=K,i.substr(K,5)===u?(Y=u,K+=5):(Y=t,Te===0&&Xe(Se)),Y===t&&(i.substr(K,3)===d?(Y=d,K+=3):(Y=t,Te===0&&Xe(qe)),Y===t&&(i.substr(K,5)===h?(Y=h,K+=5):(Y=t,Te===0&&Xe(N)),Y===t&&(i.substr(K,3)===f?(Y=f,K+=3):(Y=t,Te===0&&Xe(le)),Y===t))))if(Y=K,fe=i.charAt(K),A.test(fe)?K++:(fe=t,Te===0&&Xe(ue)),fe!==t){if(Re=[],Ve=i.charAt(K),D.test(Ve)?K++:(Ve=t,Te===0&&Xe(re)),Ve!==t)for(;Ve!==t;)Re.push(Ve),Ve=i.charAt(K),D.test(Ve)?K++:(Ve=t,Te===0&&Xe(re));else Re=t;Re!==t?(fe=[fe,Re],Y=fe):(K=Y,Y=t)}else K=Y,Y=t;return Y!==t?(fe=i.charAt(K),F.test(fe)?K++:(fe=t,Te===0&&Xe(X)),fe===t&&(fe=null),Y=[Y,fe],$=Y):(K=$,$=t),$!==t?V=i.substring(V,K):V=$,Te--,V===t&&($=t,Te===0&&Xe(Z)),V}function Pe(){var V,$,Y;for(Te++,V=K,$=[],Y=i.charAt(K),I.test(Y)?K++:(Y=t,Te===0&&Xe(ae));Y!==t;)$.push(Y),$.length>=2?Y=t:(Y=i.charAt(K),I.test(Y)?K++:(Y=t,Te===0&&Xe(ae)));return $.length<1?(K=V,V=t):V=$,Te--,V===t&&($=t,Te===0&&Xe(j)),V}function Oe(){var V,$,Y,fe,Re;if(Te++,V=K,ot(),i.charCodeAt(K)===36?($=g,K++):($=t,Te===0&&Xe(ye)),$!==t){if(Y=K,fe=[],Re=i.charAt(K),x.test(Re)?K++:(Re=t,Te===0&&Xe(ne)),Re!==t)for(;Re!==t;)fe.push(Re),Re=i.charAt(K),x.test(Re)?K++:(Re=t,Te===0&&Xe(ne));else fe=t;fe!==t?Y=i.substring(Y,K):Y=fe,Y!==t?V=he(Y):(K=V,V=t)}else K=V,V=t;return Te--,V===t&&Te===0&&Xe(ce),V}function Ue(){var V;return V=Je(),V===t&&(V=et()),V}function Je(){var V,$,Y,fe,Re;if(Te++,V=K,i.charCodeAt(K)===123?($=y,K++):($=t,Te===0&&Xe(Ne)),$!==t){for(Y=K,fe=[],Re=i.charAt(K),P.test(Re)?K++:(Re=t,Te===0&&Xe(L));Re!==t;)fe.push(Re),Re=i.charAt(K),P.test(Re)?K++:(Re=t,Te===0&&Xe(L));Y=i.substring(Y,K),i.charCodeAt(K)===125?(fe=m,K++):(fe=t,Te===0&&Xe(E)),fe!==t?V=ze(Y):(K=V,V=t)}else K=V,V=t;return Te--,V===t&&($=t,Te===0&&Xe(Ke)),V}function et(){var V,$,Y,fe,Re;if(Te++,V=K,i.charCodeAt(K)===59?($=p,K++):($=t,Te===0&&Xe(ie)),$!==t){for(Y=K,fe=[],Re=i.charAt(K),U.test(Re)?K++:(Re=t,Te===0&&Xe(de));Re!==t;)fe.push(Re),Re=i.charAt(K),U.test(Re)?K++:(Re=t,Te===0&&Xe(de));Y=i.substring(Y,K),V=st(Y)}else K=V,V=t;return Te--,V===t&&($=t,Te===0&&Xe(q)),V}function Ye(){var V,$,Y,fe;return Te++,V=K,ot(),i.charCodeAt(K)===40?($=M,K++):($=t,Te===0&&Xe(He)),$!==t?(Y=Q(),Y!==t?(ot(),i.charCodeAt(K)===41?(fe=v,K++):(fe=t,Te===0&&Xe(be)),fe!==t?V=Ct(Y):(K=V,V=t)):(K=V,V=t)):(K=V,V=t),Te--,V===t&&Te===0&&Xe(oe),V}function ft(){var V,$,Y;return Te++,V=K,i.substr(K,3)===_?($=_,K+=3):($=t,Te===0&&Xe(ke)),$===t&&(i.substr(K,3)===T?($=T,K+=3):($=t,Te===0&&Xe(ge)),$===t&&(i.substr(K,7)===S?($=S,K+=7):($=t,Te===0&&Xe(Le)),$===t&&(i.charCodeAt(K)===42?($=w,K++):($=t,Te===0&&Xe(je))))),$!==t?(ot(),Y=Ue(),Y===t&&(Y=null),V=vt($,Y)):(K=V,V=t),Te--,V===t&&($=t,Te===0&&Xe(Be)),V}function ot(){var V,$;for(Te++,V=[],$=i.charAt(K),z.test($)?K++:($=t,Te===0&&Xe(Ae));$!==t;)V.push($),$=i.charAt(K),z.test($)?K++:($=t,Te===0&&Xe(Ae));return Te--,$=t,Te===0&&Xe(We),V}if(es=r(),e.peg$library)return{peg$result:es,peg$currPos:K,peg$FAILED:t,peg$maxFailExpected:Xn,peg$maxFailPos:Tn};if(es!==t&&K===i.length)return es;throw es!==t&&K<i.length&&Xe(Da()),ih(Xn,Tn<i.length?i.charAt(Tn):null,Tn<i.length?po(Tn,Tn+1):po(Tn,Tn))}var Yc=0xffffffffffffffffn;function ad(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Wm(i,e){return i*e&Yc}function wM(i){return function(){let e=BigInt(i&Yc),t=BigInt(i>>64n&Yc),n=Wm(ad(Wm(e,5n),7n),9n);return t^=e,e=(ad(e,24n)^t^t<<16n)&Yc,t=ad(t,37n),i=t<<64n|e,n}}var Kc=wM(0xa187eb39cdcaed8f31c4b365b102e01en),TM=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Kc()))),EM=Array.from({length:8},()=>Kc()),AM=Array.from({length:16},()=>Kc()),ld=Kc(),_n="w",Wn="b",qt="p",fd="n",$c="b",Ra="r",Ms="q",Jt="k",cd="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",ao=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,u=sn(r),d=sn(o);this.color=n,this.piece=s,this.from=u,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=u+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let h in it)it[h]&a&&(this.flags+=sr[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(sr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(sr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(sr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(sr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(sr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(sr.BIG_PAWN)>-1}},ln=-1,sr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var it={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},pd={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},CM={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},RM={...pd,...CM},tt={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},hd={b:[16,32,17,15],w:[-16,-32,-17,-15]},qm={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},IM=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],PM=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],LM={p:1,n:2,b:4,r:8,q:16,k:32},DM="pnbrqkPNBRQK",Xm=[fd,$c,Ra,Ms],UM=7,NM=6,FM=1,OM=0,Xc={[Jt]:it.KSIDE_CASTLE,[Ms]:it.QSIDE_CASTLE},ys={w:[{square:tt.a1,flag:it.QSIDE_CASTLE},{square:tt.h1,flag:it.KSIDE_CASTLE}],b:[{square:tt.a8,flag:it.QSIDE_CASTLE},{square:tt.h8,flag:it.KSIDE_CASTLE}]},BM={b:FM,w:NM},ud="--";function rr(i){return i>>4}function Ia(i){return i&15}function $m(i){return"0123456789".indexOf(i)!==-1}function sn(i){let e=Ia(i),t=rr(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Ca(i){return i===_n?Wn:_n}function kM(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if($m(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function zM(i,e){let t=i.from,n=i.to,s=i.piece,r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let u=e[l].from,d=e[l].to,h=e[l].piece;s===h&&t!==u&&n===d&&(r++,rr(t)===rr(u)&&o++,Ia(t)===Ia(u)&&a++)}return r>0?o>0&&a>0?sn(t):a>0?sn(t).charAt(1):sn(t).charAt(0):""}function vs(i,e,t,n,s,r=void 0,o=it.NORMAL){let a=rr(n);if(s===qt&&(a===UM||a===OM))for(let l=0;l<Xm.length;l++){let c=Xm[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|it.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function Ym(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:qt:(e=e.toLowerCase(),e==="o"?Jt:e)}function dd(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Zc=class{_board=new Array(128);_turn=_n;_header={};_kings={w:ln,b:ln};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=cd,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:ln,b:ln},this._turn=_n,this._castling={w:0,b:0},this._epSquare=ln,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...RM},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:a,error:l}=kM(e);if(!a)throw new Error(l)}let r=s[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if($m(l))o+=parseInt(l,10);else{let c=l<"a"?_n:Wn;this._put({type:l.toLowerCase(),color:c},sn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=it.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=it.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=it.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=it.QSIDE_CASTLE),this._epSquare=s[3]==="-"?ln:tt[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=tt.a8;o<=tt.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===_n?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==tt.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[_n]&it.KSIDE_CASTLE&&(s+="K"),this._castling[_n]&it.QSIDE_CASTLE&&(s+="Q"),this._castling[Wn]&it.KSIDE_CASTLE&&(s+="k"),this._castling[Wn]&it.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==ln)if(e)r=sn(this._epSquare);else{let o=this._epSquare+(this._turn===_n?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===qt){this._makeMove({color:c,from:l,to:this._epSquare,piece:qt,captured:qt,flags:it.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){r=sn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return TM[s][r][e]}_epKey(){return this._epSquare===ln?0n:EM[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return AM[e]}_computeHash(){let e=0n;for(let t=tt.a8;t<=tt.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=ld),e}_updateSetup(e){this._history.length>0||(e!==cd?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(cd)}get(e){return this._board[tt[e]]}findPiece(e){let t=[];for(let n=tt.a8;n<=tt.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(sn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(DM.indexOf(e.toLowerCase())===-1||!(n in tt))return!1;let s=tt[n];if(e==Jt&&!(this._kings[t]==ln||this._kings[t]==s))return!1;let r=this._board[s];return r&&r.type===Jt&&(this._kings[r.color]=ln),this._set(s,{type:e,color:t}),e===Jt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(tt[e]),t&&t.type===Jt&&(this._kings[t.color]=ln),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[tt.e1]?.type===Jt&&this._board[tt.e1]?.color===_n,t=this._board[tt.e8]?.type===Jt&&this._board[tt.e8]?.color===Wn;(!e||this._board[tt.a1]?.type!==Ra||this._board[tt.a1]?.color!==_n)&&(this._castling.w&=-65),(!e||this._board[tt.h1]?.type!==Ra||this._board[tt.h1]?.color!==_n)&&(this._castling.w&=-33),(!t||this._board[tt.a8]?.type!==Ra||this._board[tt.a8]?.color!==Wn)&&(this._castling.b&=-65),(!t||this._board[tt.h8]?.type!==Ra||this._board[tt.h8]?.color!==Wn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===ln)return;let e=this._epSquare+(this._turn===_n?-16:16),t=this._epSquare+(this._turn===_n?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Ca(this._turn)||this._board[t]?.type!==qt){this._hash^=this._epKey(),this._epSquare=ln;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===qt;n.some(s)||(this._hash^=this._epKey(),this._epSquare=ln)}_attacked(e,t,n){let s=[];for(let r=tt.a8;r<=tt.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],a=r-t;if(a===0)continue;let l=a+119;if(IM[l]&LM[o.type]){if(o.type===qt){if(a>0&&o.color===_n||a<=0&&o.color===Wn)if(n)s.push(sn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(sn(r));continue}else return!0;let c=PM[l],u=r+c,d=!1;for(;u!==t;){if(this._board[u]!=null){d=!0;break}u+=c}if(!d)if(n){s.push(sn(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,tt[e],!0):this._attacked(this._turn,tt[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(Ca(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,tt[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,s=0;for(let r=tt.a8;r<=tt.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===$c&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[$c]===1||e[fd]===1))return!0;if(n===e[$c]+2){let r=0,o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let s=this._moves({square:t,piece:n});return e?s.map(r=>new ao(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=Ca(a),c=tt.a8,u=tt.h1,d=!1;if(s)if(s in tt)c=u=tt[s],d=!0;else return[];for(let f=c;f<=u;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:g}=this._board[f],y;if(g===qt){if(r&&r!==g)continue;y=f+hd[a][0],this._board[y]||(vs(o,a,f,y,qt),y=f+hd[a][1],BM[a]===rr(f)&&!this._board[y]&&vs(o,a,f,y,qt,void 0,it.BIG_PAWN));for(let m=2;m<4;m++)y=f+hd[a][m],!(y&136)&&(this._board[y]?.color===l?vs(o,a,f,y,qt,this._board[y].type,it.CAPTURE):y===this._epSquare&&vs(o,a,f,y,qt,qt,it.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,p=qm[g].length;m<p;m++){let M=qm[g][m];for(y=f;y+=M,!(y&136);){if(!this._board[y])vs(o,a,f,y,g);else{if(this._board[y].color===a)break;vs(o,a,f,y,g,this._board[y].type,it.CAPTURE);break}if(g===fd||g===Jt)break}}}}if((r===void 0||r===Jt)&&(!d||u===this._kings[a])){if(this._castling[a]&it.KSIDE_CASTLE){let f=this._kings[a],g=f+2;!this._board[f+1]&&!this._board[g]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,g)&&vs(o,a,this._kings[a],g,Jt,void 0,it.KSIDE_CASTLE)}if(this._castling[a]&it.QSIDE_CASTLE){let f=this._kings[a],g=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,g)&&vs(o,a,this._kings[a],g,Jt,void 0,it.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let h=[];for(let f=0,g=o.length;f<g;f++)this._makeMove(o[f]),this._isKingAttacked(a)||h.push(o[f]),this._undoMove();return h}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(ud,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===sn(r[o].from)&&e.to===sn(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&it.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new ao(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=Ca(t);if(this._push(e),e.flags&it.NULL_MOVE){t===Wn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=ln;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&it.EP_CAPTURE&&(this._turn===Wn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Jt){if(this._kings[t]=e.to,e.flags&it.KSIDE_CASTLE){let s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&it.QSIDE_CASTLE){let s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=ys[t].length;s<r;s++)if(e.from===ys[t][s].square&&this._castling[t]&ys[t][s].flag){this._castling[t]^=ys[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=ys[n].length;s<r;s++)if(e.to===ys[n][s].square&&this._castling[n]&ys[n][s].flag){this._castling[n]^=ys[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&it.BIG_PAWN){let s;t===Wn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===qt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===qt&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=ln}else this._epSquare=ln;e.piece===qt?this._halfMoves=0:e.flags&(it.CAPTURE|it.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Wn&&this._moveNumber++,this._turn=n,this._hash^=ld}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new ao(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ld;let n=this._turn,s=Ca(n);if(t.flags&it.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&it.EP_CAPTURE){let r;n===Wn?r=t.to-16:r=t.to+16,this._set(r,{type:qt,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(it.KSIDE_CASTLE|it.QSIDE_CASTLE)){let r,o;t.flags&it.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],s=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+e),s=!0;s&&this._history.length&&n.push(e);let r=h=>{let f=this._comments[this.fen()];if(typeof f<"u"){let g=h.length>0?" ":"";h=`${h}${g}{${f}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(h,f){for(let g of f.split(" "))if(g){if(h+g.length>t){for(;c();)h--;n.push(e),h=0}n.push(g),h+=g.length,n.push(" "),h++}return c()&&h--,h},d=0;for(let h=0;h<a.length;h++){if(d+a[h].length>t&&a[h].includes("{")){d=u(d,a[h]);continue}d+a[h].length>t&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):h!==0&&(n.push(" "),d++),n.push(a[h]),d+=a[h].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??pd[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=pd[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let s=SM(e);this.reset();let r=s.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&it.KSIDE_CASTLE)n="O-O";else if(e.flags&it.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&it.NULL_MOVE)return ud;if(e.piece!==qt){let s=zM(e,t);n+=e.piece.toUpperCase()+s}e.flags&(it.CAPTURE|it.EP_CAPTURE)&&(e.piece===qt&&(n+=sn(e.from)[0]),n+="x"),n+=sn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=dd(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==ud)return{color:this._turn,from:0,to:0,piece:"k",flags:it.NULL_MOVE};let s=Ym(n),r=this._moves({legal:!0,piece:s});for(let h=0,f=r.length;h<f;h++)if(n===dd(this._moveToSan(r[h],r)))return r[h];if(t)return null;let o,a,l,c,u,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0))),s=Ym(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let h=0,f=r.length;h<f;h++)if(l){if((!o||o.toLowerCase()==r[h].piece)&&tt[l]==r[h].from&&tt[c]==r[h].to&&(!u||u.toLowerCase()==r[h].promotion))return r[h];if(d){let g=sn(r[h].from);if((!o||o.toLowerCase()==r[h].piece)&&tt[c]==r[h].to&&(l==g[0]||l==g[1])&&(!u||u.toLowerCase()==r[h].promotion))return r[h]}}else if(n===dd(this._moveToSan(r[h],r)).replace("x",""))return r[h];return null}ascii(){let e=`   +------------------------+
`;for(let t=tt.a8;t<=tt.h1;t++){if(Ia(t)===0&&(e+=" "+"87654321"[rr(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===_n?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=tt.a8;n<=tt.h1;n++)this._board[n]==null?t.push(null):t.push({square:sn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in tt){let t=tt[e];return(rr(t)+Ia(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?n.push(new ao(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[Jt,Ms])t[s]!==void 0&&(t[s]?this._castling[e]|=Xc[s]:this._castling[e]&=~Xc[s]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[Jt]===void 0||t[Jt]===n[Jt])&&(t[Ms]===void 0||t[Ms]===n[Ms])}getCastlingRights(e){return{[Jt]:(this._castling[e]&Xc[Jt])!==0,[Ms]:(this._castling[e]&Xc[Ms])!==0}}moveNumber(){return this._moveNumber}};var Bt=i=>document.querySelector(i),_i=Bt("canvas"),co=Bt("aside"),Ss=Bt("dialog"),th=Bt("#angle"),ws=Bt("#skip"),Jc=new Nc({canvas:_i,alpha:!0,antialias:!0}),jt=new ko,Ft=new an(36,1,.1,100),Zm=Pm(jt),Km=Gm(jt),Pn=document.createElement("div");Pn.id="cinema";Bt("section").append(Pn);var md;function vd(i){if(md!==i&&(md=i,document.body.classList.toggle("cinematic",!!i),delete Pn.dataset.phase,i)){let e=t=>t.key[0]==="w"?"Frost":"Eclipse";Pn.textContent=e(i.a)+" "+Si[i.a.t]+"   \u2694   "+e(i.d)+" "+Si[i.d.t],i.mate&&(Pn.textContent=e(i.a)+" wins"),Pn.dataset.title=i.plan.title,Pn.dataset.sequence=i.plan.id||"mate",Pn.dataset.duration=i.duration,ws.textContent=i.mate?"Skip ending":"Skip duel"}}var Jm=matchMedia("(pointer: coarse)"),Xt=null,ho=Om(_i,th,()=>!!wt,()=>qn()?Xt?.side||"w":null);jt.add(new aa(16774108,9015756,1.7));for(let[i,e,t]of[[-5,4,16769455],[4,-6,10538751]]){let n=new Hi(t,2.4);n.position.set(i,6,e),jt.add(n)}var r0=new Cn,VM={},HM={};function pi(i,e,t,n,s,r,o,a,l){let c=l===void 0?r0:HM[l]??=new en(l*.5,.5,1,10),u=new Qe(c,VM[e]??=new Vn({fog:!1,color:e,metalness:.32,roughness:.46,flatShading:!0}));return u.position.set(t,n,s),u.scale.set(r,o,a),i.add(u),u}var jc=15185500,o0=1383469,mi={},or=i=>new O(i.charCodeAt(0)-100.5,0,4.5-Number(i[1])),GM=jt.children.length,Ln=new mt;pi(Ln,o0,0,-.31,0,8.59,.5,8.59);for(let i of[-.075,-.14,-.49])pi(Ln,i===-.14?9725511:jc,0,i,0,8.62,.028,8.62);for(let i of[-1,1]){for(let e of[4.013,4.266])pi(Ln,jc,0,-.046,e*i,8.55,.02,.018),pi(Ln,jc,e*i,-.046,0,.018,.02,8.55);for(let e=-3;e<=3;e++)pi(Ln,11306581,e,-.038,4.135*i,.044,.01,.044).rotation.y=.785,pi(Ln,11306581,4.135*i,-.038,e,.044,.01,.044).rotation.y=.785}for(let i of[-4.15,4.15])for(let e of[-4.15,4.15])pi(Ln,jc,i,-.24,e,.385,.62,.385,1),pi(Ln,o0,i,.084,e,.3,.056,.3,1),pi(Ln,e>0?6807284:11700991,i,.152,e,.195,.119,.195,.025);Xi(Ln,"board-frame");Ln.children[0].material=Ln.children[0].material.clone();Ln.children[0].material.fog=!1;jt.add(Ln);for(let i=0;i<8;i++)for(let e=1;e<=8;e++){let t="abcdefgh"[i]+e;mi[t]=pi(jt,(i+e)%2?3493481:12766162,i-3.5,-.056,4.5-e,.991,.11,.991),mi[t].name=t,mi[t].base=mi[t].material}Yp(mi);for(let i of new Set(Object.values(mi).map(e=>e.material))){let e=new Mn(r0,i,32),t=0;for(let n of Object.values(mi))n.material===i&&(n.updateMatrixWorld(),n.visible=!1,e.setMatrixAt(t++,n.matrix));jt.add(e)}Xp(jt,pi);var WM=zm(jt),qM=new St().setFromPoints(Array.from({length:2500},()=>new O().randomDirection().multiplyScalar(30)));jt.add(new Vs(qM,new cs({size:.046,color:16768932})));var a0=$p(jt,Jc,jt.children.slice(GM).filter(i=>!mi[i.name])),Ti=Fm(jt),Md=qp(jt,mi),gd=!0,jm="",_d,xd=!1,Cs=()=>{gd=!0},uo=Kp(co,{choose:p0,canMove:La,hover:Pa,redraw:Cs,modal:Ss}),l0=typeof Tt=="function"?Tt({panel:co,botName:Sa,ui:As,resetClock:Vu,busy:()=>qn()&&!Ht,begin(i,e){Qi("local",i,e)},fallback(){Qi("pc")},menu(){Qi("")},apply(i){eh(i,!0)},end(i){!Xt||Ht||(Ht=i,Ss.close(),kc(rt,wt,Ht,Xt.label),As())}}):null;function qn(){return["pc","local"].includes(wt)}function c0(){return{game:rt,mode:wt,result:Ht,previous:nh,checked:_d,selected:gi,options:cr}}function Pa(i){i!==jm&&(jm=i,Md.hover(i||null),uo.inspect(i),Cs())}for(let i of["input","click","wheel","pointerup","pointercancel","visibilitychange"])document.addEventListener(i,Cs,{capture:!0,passive:!0});window.addEventListener("resize",Cs);typeof ResizeObserver<"u"&&new ResizeObserver(Cs).observe(_i);var bd="wr",Sd,Ei=null;function Ts({color:i,type:e,square:t},n=Vc(i+e)){let s=fm(i+e,n);return s.position.copy(or(t)),s.rotation.y=i==="w"?Math.PI:0,jt.add(s),s}function h0(i){i.mesh.material.userData.burn.value=0,i.mesh.material.userData.power.value=1,i.spent?.dispose(),i.mesh.skeleton.dispose(),jt.remove(i)}function u0(){for(let i of Object.values(bt))h0(i);bt={}}function XM(i){let e={},t=rt.board().flat();for(let n of t){if(!n)continue;let s=bt[n.square];s&&s!==i.a&&s!==i.d&&s!==i.castle?.rook&&s.key===n.color+n.type&&(s.visible=!0,e[n.square]=s)}for(let[n,s]of Object.entries(bt))e[n]||h0(s);for(let n of t)n&&!e[n.square]&&(e[n.square]=Ts(n));bt=e,Es("")}function wd(i,e,t=!1){u0(),Ei=null,t||Ti.reset(),bd=i,Sd=e;let n=bt.d4=Ts({color:i[0],type:i[1],square:"d4"},e);n.position.set(0,0,0),n.rotation.y=.33}function YM(){wd(bd,Sd),Ei={a:bt.d4,from:new O(-1.5,0,-1.9),to:new O(1.5,0,1.9),start:performance.now(),duration:bt.d4.t==="r"?3960:bt.d4.t==="n"?1640:2900}}var rt,bt={},wt="",Ht="",gi="",cr=[],Ge,Td,bs;function Ed(){if(u0(),wt==="forge")return Es("");if(!wt){let i=bt.c4=Ts({color:"w",type:"r",square:"c4"}),e=bt.f4=Ts({color:"b",type:"q",square:"f4"});i.position.set(-1.29,0,0),e.position.set(1.29,0,0),i.rotation.y=.49,e.rotation.y=-.49;for(let t of[i,e])t.scale.setScalar(1.35);return Es("")}rt.board().flat().filter(Boolean).forEach(i=>bt[i.square]=Ts(i)),Es("")}var nh,ar=[];function Es(i){gi=i,cr=i?rt.moves({square:i,verbose:!0}):[],_d=rt.inCheck()?rt.board().flat().find(e=>e?.type==="k"&&e.color===rt.turn())?.square:null,Pa(""),Cs(),Md.mark(gi,cr,nh,_d),d0()}function d0(){let i=Bt("#pieceInfo");if(i.hidden=!gi||!!Ht,!i.hidden){let e=new Set(cr.map(t=>t.to)).size;i.textContent=Si[rt.get(gi).type]+"  \xB7  "+gi.toUpperCase()+"   /   "+e+" legal move"+(e===1?"":"s")}qn()&&uo.update(c0())}var Qm=(i,e,t)=>"<label>"+i+'<select id="'+e+'">'+Object.entries(Si).map(([n,s])=>'<option value="'+n+'" '+(t===n?"selected":"")+">"+s+"</option>").join("")+"</select></label>",e0={};Bt("#preview").onclick=()=>Qi("demo");function As(){if(Cs(),window.crownPlay(!!(qn()&&!Ht&&!document.hidden)),document.body.classList.toggle("playing",qn()),document.body.classList.toggle("title",!wt),Bt("#preview").hidden=!!wt,document.body.classList.toggle("studio",wt==="forge"),document.body.classList.toggle("arena",wt==="demo"),wt==="forge"){Bt("#march")||am(co,wd,YM);return}if(wt==="demo"){Bt("#attacker")||(co.innerHTML='<small>COMBAT PREVIEW</small><h1>Duel arena</h1><label>Attacking faction<select id="team"><option value="w">Frost</option><option value="b">Eclipse</option></select></label><div class="fields">'+Qm("Attacker","attacker","p")+Qm("Defender","defender","p")+'</div><span>King defeats are exclusive to this preview.</span><button class="primary" id="duel">Play duel</button><button data-mode="forge">Armory</button><button data-mode="">Back to menu</button>',Bt("#duel").onclick=()=>{Ge=null,Ed();let i=Bt("#team").value,e=bt.d4=Ts({type:Bt("#attacker").value,color:i,square:"d4"}),t=bt.e5=Ts({type:Bt("#defender").value,color:i==="w"?"b":"w",square:"e5"});Ge={a:e,d:t,start:performance.now(),from:or("d4"),to:or("e5")};let n=e.t+t.t;e0[n]??=0,Ge.plan=Qu(Ge,{preview:!0,ordinal:e0[n]++}),Ge.duration=Ge.plan.duration,ws.hidden=!1,Bt("#duel").textContent="Replay duel"},Bt("#duel").click());return}if(wt){uo.mount({...c0(),level:ba()+1+" \xB7 "+Sa(),history:ar}),Xt?.render(Ht),Qc();return}co.innerHTML=em(),l0?.menu(),Bt("#botLevel").onchange=i=>{eo.level=localStorage.level=i.target.value,As(),Bt("#botLevel").focus({preventScroll:!0})},d0(),Qc()}function Qc(i=!1){return Xt?(Ma(rt.turn(),!Ht),!1):!qn()||Ht&&!i?(Ht&&qn()&&Ma(rt.turn(),!1),!1):Ma(rt.turn(),!Ge,i)?(Es(""),Ma(rt.turn(),!0,!0),clearTimeout(Td),Ss.close(),Ht=(rt.turn()==="w"?"Eclipse":"Frost")+" wins on time",kc(rt,wt,Ht),As(),!0):!1}setInterval(Qc,150);function Qi(i,e=null,t=[]){Xt&&Xt!==e&&Xt.close(),Xt=e,bs?.terminate(),bs=null,vd(null),uo.reset(e?.side),ho.reset(!0),Ei=null,xd=!1,Ti.reset(),clearTimeout(Td),Ge=null,ws.hidden=!0,Ss.close(),Vu(),wt=i,Ht="",ho.configure(),th.value=e?.side==="b"?180:0,rt=new Zc,ar=t.map(n=>rt.move(n)),nh=ar.at(-1),i==="demo"&&rt.clear(),Ed(),As()}co.onclick=i=>{let e=i.target;if(e.id==="settings")return Jp();if(e.id==="again"){if(Xt)return Xt.rematch();window.crownStartWithAd?window.crownStartWithAd(()=>Qi(wt),"next"):Qi(wt);return}if(e.id==="history")return nm();let t=i.target.closest("[data-mode]");if(t){let n=t.dataset.mode;n&&["pc","local"].includes(n)&&window.crownStartWithAd?window.crownStartWithAd(()=>Qi(n),"start"):Qi(n)}};Bt("#reset").onclick=()=>{ho.reset(),md||(th.value=Xt?.side==="b"?180:0)};Bt("#reset").onpointerup=i=>{i.pointerType==="touch"&&Bt("#reset").click()};async function $M(){await cm(),Qi(""),l0?.init(),window.requestIdleCallback&&window.requestIdleCallback(a0.prepare,{timeout:4e3}),hm().then(Cs).catch(()=>{}),document.addEventListener("visibilitychange",As),window.addEventListener("pageshow",As),Jc.setAnimationLoop(KM)}var yd=new ca;function La(){return qn()&&!Ge&&!Ht&&(wt!=="pc"||rt.turn()==="w")&&(!Xt||Xt.canMove(rt.turn()))}function f0(i){return yd.setFromCamera({x:i.offsetX/_i.clientWidth*2-1,y:1-i.offsetY/_i.clientHeight*2},Ft),yd.intersectObjects(Object.values(mi))[0]?.object}_i.addEventListener("pointermove",i=>{let e=La()&&!i.buttons&&i.pointerType==="mouse"&&f0(i),t=e&&(rt.get(e.name)?.color===rt.turn()||cr.some(n=>n.to===e.name));Pa(e?.name||""),i.buttons||(_i.style.cursor=t?"pointer":"")});_i.addEventListener("pointerleave",()=>Pa(""));_i.onclick=i=>{if(!La())return;let e=f0(i),n=e&&(rt.get(e.name)?.color===rt.turn()||cr.some(r=>r.to===e.name))?e:yd.intersectObjects([...Object.values(mi),...Object.values(bt)],!0)[0]?.object;if(!n)return;for(;n.parent!==jt;)n=n.parent;let s=n.name||Object.keys(bt).find(r=>bt[r]===n);p0(s)};function p0(i){if(!La()||!i)return;let e=cr.find(t=>t.to===i);if(!e){let t=rt.get(i);Es(t?.color===rt.turn()&&i!==gi?i:""),t&&t.color!==rt.turn()&&Pa(i);return}if(e.promotion){Ss.innerHTML="<h2>Promote pawn</h2>";for(let[t,n]of Object.entries({q:"Queen",r:"Rook",b:"Bishop",n:"Knight"})){let s=document.createElement("button");s.textContent=n,Ss.append(s),s.onclick=()=>{Ss.close(),eh({from:gi,to:i,promotion:t})}}Ss.showModal()}else eh({from:gi,to:i})}function eh(i,e=!1){if(Xt&&!e){La()&&Xt.submit(i,ar.length),Es("");return}if(Ge&&lr(),Qc(!0))return;let t=rt.move(i);nh=t,ar.push(t),Es(""),!Xt&&rt.isGameOver()&&(Ht=rt.isCheckmate()?(t.color==="w"?"Frost":"Eclipse")+" wins":"Draw"),Ht&&kc(rt,wt,Ht);let n=bt[t.from],s=t.captured&&bt[t.isEnPassant()?t.to[0]+t.from[1]:t.to];if(Ge={a:n,d:s,start:performance.now(),from:or(t.from),to:or(t.to)},s){let r=ar.filter(o=>o.piece===n.t&&o.captured===s.t).length-1;Ge.plan=Qu(Ge,{ordinal:r,important:rt.inCheck()||!!t.promotion}),Ge.duration=Ge.plan.duration}if(s&&localStorage.speed!=="0"){let r=ar.at(-2);Um(Ge,t,r?.captured&&r.to===t.to)}if(t.isKingsideCastle()||t.isQueensideCastle()){let r=t.isKingsideCastle(),o=t.from[1],a=(r?"h":"a")+o;Ge.castle={rook:bt[a],start:or(a),end:or((r?"f":"d")+o)}}(s?localStorage.speed==="0":uo.large)&&lr(),ws.hidden=!Ge?.d,As()}function lr(){if(!Ge)return;if(Ge.d&&Ti.reset(),vd(null),wt==="demo"){let s=Ge.a.t,r=Ge.a.key[0];Ge=null,ws.hidden=!0,Ed(),bt.e5=Ts({type:s,color:r,square:"e5"});return}let i=!Ge.mate&&rt.isCheckmate()&&localStorage.speed!=="0",e=Ge;if(Ge=null,ws.hidden=!0,XM(e),i){Ge=Hm(bt,rt.turn(),performance.now()),ws.hidden=!1;return}let t=wt==="pc"&&!Ht&&rt.turn()==="b",n=t&&e.walk&&!e.skipped?Math.round(1050*e.walk.scale):0;Xt||jp(n),rt.isCheckmate()&&(Xt?Xt.side!==rt.turn():wt==="local"||wt==="pc"&&rt.turn()==="b")&&Qp(),t&&(Td=setTimeout(ZM,n+280))}ws.onclick=()=>{Ge&&(Ge.skipped=!0),lr()};function ZM(){if(wt!=="pc"||Ht||rt.turn()!=="b")return;let i=rt,e=t=>{rt===i&&(bs?.terminate(),bs=null,rt===i&&!Ht&&wt==="pc"&&rt.turn()==="b"&&eh(t||rt.moves()[0]))};try{bs=new Worker("./bot.js"),bs.onmessage=t=>e(t.data),bs.onerror=t=>{t.preventDefault(),e()},bs.postMessage({fen:rt.fen(),level:ba()})}catch{e()}}var t0=-100,n0=0,i0=0,s0;function KM(i){if(document.hidden)return;if(uo.large&&qn()&&!Ge?.d){Ge&&lr();return}let e=Ei||Ge||ho.moving||Ti.active||xd;if(!gd&&!e&&(qn()||i-t0<32))return;if(gd=!1,t0=i,Ft.up.set(0,1,0),Ge?.walk){let h=Ge,f=h.frame===void 0?0:Math.min(100,Math.max(0,i-h.frame));h.frame=i,h.elapsed+=f,h.start=i-h.elapsed+h.walk.total,h.walk.start=i-h.elapsed+h.walk.lead}let t=!!Ge?.d;vd(t?Ge:null);let n=_i.clientWidth,s=_i.clientHeight;if(!n||!s)return;let r=localStorage.quality||"auto";(n0!==n||i0!==s||r!==s0)&&(s0=r,n0=n,i0=s,Jc.setDrawingBufferSize(n,s,Math.min(Math.max(devicePixelRatio,Jm.matches?1:1.25),r==="low"?1:Jm.matches?1.5:2,Math.sqrt((r==="low"?84e4:r==="high"?36e5:16e5)/(n*s))))),Ft.aspect=n/s;let o=th.value*Math.PI/180,a=Math.max(18,18.8/Ft.aspect);s<470&&wt&&(a*=Ft.aspect<1?.86:1.07),Ft.position.set(Math.sin(o)*.57,.822,Math.cos(o)*.57).multiplyScalar(a);let l=new O(.58*Math.sin(o),.15,.58*Math.cos(o));if(Zm(null),Km(null),Ti.hide(),WM(i,bt,!wt,Ft,l,Ge),qn()&&(xd=Nm(bt,gi,Ge,i)),wt==="forge"){let h=bt.d4,f=Ei?.start;if(Ei&&Ti.walk(Ei,i,Ft)){let M=Ei.to.clone();wd(bd,Sd,!0),bt.d4.position.copy(M)}let g=bt.d4.position,y=bt.d4.body.scale.y;l.copy(g),l.y=y*.526+Math.max(0,h.body.position.y)*.85;let m=Ei?Math.sin(Math.PI*(i-f)/Ei.duration):0,p=Math.max(1.18,1.06/Ft.aspect)*y*(2.02+.4*m);Ft.position.copy(l).add(new O(Math.sin(o)*p,(.12+m*.31)*y,Math.cos(o)*p))}let c=wt==="forge"?new O:null,u=0;if(Ge){let{a:h,d:f,start:g,from:y,to:m}=Ge;if(Ge.mate){let p=Math.max(0,(i-g)/Ge.duration);if(p>=1)lr();else{let M=Km(Ge,p,Ft,l,bt);p>.055&&p<.949&&(c=M)}}else if(!f)Ti.walk(Ge,i,Ft)&&lr();else if(Ge.walk&&i<g){let p=Ge.walk,M=i<p.start?"face":i<p.start+p.duration?"approach":"guard";Pn.dataset.phase!==M&&(Pn.dataset.phase=M,Pn.dataset.title=p.label),i>=p.start&&Ti.walk(p,Math.min(i,p.start+p.duration),Ft),nd(Ge,Ft,l)}else{let p=Math.max(0,(i-g)/Ge.duration);if(p>=1)lr();else{Ge.walk&&p<.1&&nd(Ge,Ft,l),Pn.dataset.phase!=="duel"&&(Pn.dataset.phase="duel",Pn.dataset.title=Ge.plan.title),p>.041&&p<.963&&(c=m.clone().addScaledVector(m.clone().sub(y).normalize(),-.52),u=Math.atan2(m.x-y.x,m.z-y.z));let M=Zm(Ge,p,Ft,l,bt);!Ge.plan.reduced&&M.age>=0&&!M.miss&&M.heavy&&Ge.stomp!==M.index&&(Ti.stamp(M.source,M.contact,i),Ge.stomp=M.index)}}}Md.layer.visible=qn()&&!Ge,Ti.tick(i,Ft),ho.switchDuel(wt==="demo"||!!Ge?.d),ho.apply(Ft,l,Ge?.d?Ge:null);let d=qn()&&r!=="high"&&Ft.zoom<(r==="low"?2.25:1.64);for(let h of Object.values(bt))um(h,d&&h!==Ge?.a&&h!==Ge?.d&&h!==bt[gi]);a0(c,i,u,Ft,r),Ft.lookAt(l),Ft.updateProjectionMatrix(),Jc.render(jt,Ft),window.crownReady()}$M().catch(i=>{console.error(i),window.crownFail()});})();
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
