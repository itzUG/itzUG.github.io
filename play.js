(()=>{var x0=Object.create;var Id=Object.defineProperty;var M0=Object.getOwnPropertyDescriptor;var b0=Object.getOwnPropertyNames;var S0=Object.getPrototypeOf,w0=Object.prototype.hasOwnProperty;var T0=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var E0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var A0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of b0(e))!w0.call(i,s)&&s!==t&&Id(i,s,{get:()=>e[s],enumerable:!(n=M0(e,s))||n.enumerable});return i};var uh=(i,e,t)=>(t=i!=null?x0(S0(i)):{},A0(e||!i||!i.__esModule?Id(t,"default",{value:i,enumerable:!0}):t,i));function Tt(i){let e=!!window.CROWN_PORTAL,t=window.crownSDK,n=t?.game,s=null,r="",o;function a({roomName:h}={}){if(!(!h||h===s?.room))if(i.busy()||s){let f=document.createElement("dialog");f.innerHTML='<h2>Leave this game?</h2><p>Joining your friend will close your current game.</p><form method="dialog"><button value="stay">Stay</button> <button value="join">Join friend</button></form>',f.onclose=()=>{f.remove(),f.returnValue==="join"&&d("join",h)},document.body.append(f),f.showModal()}else d("join",h)}function l(){let h=new URLSearchParams(location.hash.slice(1)).get("invite");h!==null&&(history.replaceState(history.state,"",location.pathname+location.search),a({roomName:h||"invalid"}))}function c(){if(!e)return window.addEventListener("hashchange",l),l();try{o=Promise.resolve().then(()=>t?.user?.getUser?.()).then(f=>{r=f?.username||""}).catch(()=>{}),n?.addJoinRoomListener?.(a);let h=n?.inviteParams?.roomName||n?.getInviteParam?.("roomName");h?a({roomName:h}):n?.isInstantMultiplayer&&d("create")}catch(h){console.warn("Invites unavailable",h)}}function u(){let h=document.createElement("div");h.className="onlineModes",h.innerHTML='<button id="onlinePlay" type="button">Play online<span>Bot after 30s</span></button><button id="friendPlay" type="button">Invite friend<span>Private link</span></button>',h.firstChild.onclick=()=>d(),h.lastChild.onclick=()=>d("create"),i.panel.querySelector("[data-mode=pc]").after(h)}function d(h,f){let g=!!h,v=h==="create";s?.close(),i.menu();let m=Array.from(crypto.getRandomValues(new Uint8Array(24)),q=>q.toString(16).padStart(2,"0")).join(""),p=document.createElement("dialog");p.id="searchMatch",p.setAttribute("aria-labelledby","searchTitle");let b=v?"Invite a friend":g?"Joining your friend":"Finding an opponent";p.innerHTML="<small>"+(g?"PRIVATE":"ONLINE")+' \xB7 5 MIN EACH</small><h2 id="searchTitle">'+b+"</h2>"+(g?'<div id="shareRoom" hidden><input readonly aria-label="Private invite link"><button class="primary">Copy link</button></div>':'<div class="countdown"><strong>30</strong></div>')+'<p role="status">Connecting\u2026</p><div class="nextBot"></div><button class="cancel">'+(g?"Cancel":"Cancel search")+"</button>";let x=p.querySelector(".nextBot"),_=p.querySelector("p"),T=p.querySelector("#shareRoom");x.textContent=g?"":"No match in 30s? Play "+i.botName()+" (bot).",document.body.append(p);let S,w,E,M,y,C,D=0,N=!1,I=!1,P="",U=!1,k=!1,B={},H="",Q=performance.now()+3e4,re=()=>Math.max(0,Math.ceil(Q-performance.now())),pe=s={side:"",room:f,label:g?"Friend":"Online opponent",offer:"",get ready(){return N&&!U},resign(){return we({resign:!0})},draw(q){return we({draw:q})},get rematchLabel(){return H==="closed"?g?"New invite":"Find new match":H==="sent"?"Waiting\u2026":H==="requested"?"Accept rematch":"Rematch"},rematch(){if(H==="closed")return d(g?"create":void 0);!U||H==="sent"||(H=we({again:!0})?"sent":"closed",i.ui())},canMove:q=>N&&!I&&q===pe.side,submit(q,K){I=we({move:q,ply:K})},render(q){let K=pe.side==="w"?"White":"Black";za("#turn small").textContent=(g?"Friends":"Online")+" \xB7 You play "+K;for(let ne of["w","b"]){let ue=za("#team"+ne.toUpperCase()+" .faction");ue&&B[ne]&&(ue.textContent=ue.title=B[ne],ue.classList.add("onlineName"))}if(P&&!q){let ne=document.createElement("span");ne.setAttribute("role","status"),ne.textContent=P,za("#outcome").prepend(ne)}},close:De};function he(q,K){if(pe.room=q,!(!n||!q))try{n.updateRoom?.({roomId:q,isJoinable:K,...K?{inviteParams:{roomName:q}}:{}}),k=!0}catch{}}function me(){if(k)try{n.leftRoom?.()}catch{}k=!1}async function Ce(q){he(q,!0),_.textContent="Waiting for your friend\u2026",x.textContent="Share this link and keep this tab open. The first person to join gets Black. Link expires in 15 minutes.";try{let K=e?await n?.inviteLink?.({roomName:q}):location.origin+location.pathname+"#invite="+q;if(!K)throw Error();let ne=T.querySelector("input"),ue=T.querySelector("button");ne.value=K,ne.onclick=()=>ne.select(),ue.onclick=async()=>{try{await navigator.clipboard.writeText(K),ue.textContent="Copied!"}catch{ne.focus(),ne.select(),_.textContent="Copy the selected link to share it."}},T.hidden=!1,ue.focus()}catch{x.textContent="Invite links are unavailable here. Try the CrazyGames Friends menu."}}function te(){De(),p.innerHTML='<h2 id="searchTitle">Room unavailable</h2><p>This invitation has expired, the room is full, or the host has left.</p><button>Back to menu</button>',p.oncancel=null,p.onclose=()=>{p.open||p.remove()},p.querySelector("button").onclick=()=>p.close(),document.body.append(p),p.showModal()}function ie(){clearInterval(w),clearTimeout(M),clearTimeout(y),p.close(),p.remove()}function we(q){return S?.readyState!==1?!1:(S.send(JSON.stringify(q)),!0)}function De(){s===pe&&(s=null,ie(),clearTimeout(E),clearTimeout(C),me(),we({leave:!0}),S?.close())}function Z(){if(g||s!==pe||pe.side)return;De(),i.fallback();let q=document.createElement("div");q.id="botNotice",q.setAttribute("role","status"),q.textContent="No opponent found \xB7 Playing "+i.botName()+" (bot)",za("#outcome").append(q),setTimeout(()=>q.remove(),3500)}function be(q,K,ne){U||(U=!0,P=K,clearTimeout(E),clearTimeout(C),i.end(q,K,ne))}function qe(){if(s!==pe||U)return;if(!g&&!pe.side&&!re())return Z();let q;try{q=S=new WebSocket("wss://crownfall-pages.utkarshhgupta24.workers.dev/play")}catch{return F()}q.onopen=async()=>{if(o&&await Promise.race([o,new Promise(K=>setTimeout(K,1200))]),s!==pe||S!==q)return q.close();we({token:m,resume:!!pe.side,remaining:re(),action:h,room:g?pe.room:void 0,name:r})},q.onmessage=K=>{if(s!==pe||S!==q)return;let ne=JSON.parse(K.data);if(N=!0,D=0,ne.unavailable)return te();if(ne.room)return Ce(ne.room);if(ne.ended)return H="closed",me(),be("Match ended","Unable to resume");if(ne.rematch)return H=ne.rematch,H==="closed"&&me(),i.ui();if(!(U&&!ne.side)){if(ne.feedback)return i.notify(ne.feedback);if("offer"in ne&&(pe.offer=ne.offer),ne.waiting){p.querySelector("p").textContent="Looking for another player\u2026";return}if(ne.fallback)return Z();if(ne.side&&(ie(),clearTimeout(C),C=null,U=!1,H="",B=ne.names||{},he(ne.roomId,!1),pe.side=ne.side,I=!1,P=ne.notice||"",i.begin(pe,ne.moves)),ne.clock&&i.resetClock(ne.clock,ne.pause),ne.move&&(I=!1,i.apply(ne.move)),ne.result)return be(ne.result,ne.notice,ne.winner);"notice"in ne&&(P=ne.notice),i.ui()}},q.onclose=()=>{s!==pe||S!==q||(U?(H="closed",me(),i.ui()):F())}}function F(){N=!1,pe.side?(P="Reconnecting\u2026",i.ui(),C??=setTimeout(()=>{H="closed",me(),S?.close(),be("Disconnected","Match closed")},32e3)):p.querySelector("p").textContent="Reconnecting\u2026",E=setTimeout(qe,Math.min(4e3,500*2**D++))}if(p.oncancel=q=>{q.preventDefault(),De()},p.querySelector(".cancel").onclick=De,p.showModal(),g)return qe();let le=p.querySelector("strong"),oe=p.querySelector(".countdown");w=setInterval(()=>{let q=re();le.textContent=Math.ceil(q/1e3),oe.style.setProperty("--left",q/3e4*360+"deg")},150),M=setTimeout(()=>{if(!we({check:!0}))return Z();y=setTimeout(Z,2e3)},3e4),qe()}return window.addEventListener("pagehide",()=>{s&&(s.close(),i.menu())}),{menu:u,init:c}}var za,Xe=T0(()=>{za=i=>document.querySelector(i)});var qc=E0((ww,vs)=>{Xe();vs.exports=function(e,t){return Math.round(({r:660,p:300,n:535,b:330,k:450,q:320}[e]||400)+t*({r:272,p:138,n:83,b:78,k:153,q:82}[e]||100))};var Kx={common:3650,important:4850,major:6100,mate:7600};vs.exports.battle=(i,e=!1,t=1)=>{let n=Kx[i]*(e?.5:1)/Math.max(.75,Math.min(2,t));return Math.round(n)};vs.exports.tier=(i,e,t,n=!1)=>"qk".includes(e)||i===e&&"rn".includes(i)?"major":n||"rkbq".includes(i)||e==="r"||t>4?"important":"common";vs.exports.preview=i=>vs.exports.battle(vs.exports.tier(i[0],i[1],Math.SQRT2));vs.exports.approach=(i,e,t=1)=>{let n={p:620,n:1080,b:820,r:1050,q:790,k:800}[i],s={p:125,n:110,b:148,r:255,q:145,k:175}[i],r=Math.min(2650,n+s*Math.max(0,e-1));return Math.round(r*t)}});Xe();Xe();Xe();Xe();var yf=0,tu=1,vf=2;var _a=1,xf=2,bi=3,Oi=0,Yt=1,Ht=2,Xi=0,Bs=1,bn=2,nu=3,iu=4,Mf=5,ds=100,bf=101,Sf=102,wf=103,Tf=104,Ef=200,Af=201,Cf=202,Rf=203,_l=204,yl=205,If=206,Pf=207,Lf=208,Df=209,Uf=210,Nf=211,Ff=212,Of=213,Bf=214,ql=0,Xl=1,Yl=2,ks=3,$l=4,Zl=5,Kl=6,Jl=7,su=0,kf=1,zf=2,Yi=0,Vf=1,Hf=2,Gf=3,Wf=4,qf=5,Xf=6,Yf=7,Vh="attached",$f="detached",ru=300,Zs=301,Ks=302,Ql=303,jl=304,ya=306,vl=1e3,us=1001,xl=1002,Cn=1003,Zf=1004;var va=1005;var On=1006,ec=1007;var ps=1008;var ui=1009,ou=1010,au=1011,Xr=1012,tc=1013,ms=1014,Qn=1015,Yr=1016,nc=1017,ic=1018,$r=1020,lu=35902,cu=35899,hu=1021,uu=1022,Gn=1023,Lr=1026,Zr=1027,sc=1028,rc=1029,du=1030,oc=1031;var ac=1033,xa=33776,Ma=33777,ba=33778,Sa=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37808,gc=37809,_c=37810,yc=37811,vc=37812,xc=37813,Mc=37814,bc=37815,Sc=37816,wc=37817,Tc=37818,Ec=37819,Ac=37820,Cc=37821,Rc=36492,Ic=36494,Pc=36495,Lc=36283,Dc=36284,Uc=36285,Nc=36286;var Oo=2300,Ml=2301,ml=2302,Hh=2400,Gh=2401,Wh=2402,Kf=2500;var Jf=3200,Qf=3201;var fu=0,jf=1,$i="",Lt="srgb",zs="srgb-linear",Bo="linear",At="srgb";var Fs=7680;var qh=519,ep=512,tp=513,np=514,pu=515,ip=516,sp=517,rp=518,op=519,bl=35044,wa=35048;var mu="300 es",si=2e3,ko=2001;var Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,Do=Math.PI/180,Dr=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function gu(i,e){return(i%e+e)%e}function C0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function R0(i,e,t){return i!==e?(t-i)/(e-i):0}function Uo(i,e,t){return(1-t)*i+t*e}function I0(i,e,t,n){return Uo(i,e,1-Math.exp(-t*n))}function P0(i,e=1){return e-Math.abs(gu(i,e*2)-e)}function L0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function D0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function U0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function N0(i,e){return i+Math.random()*(e-i)}function F0(i){return i*(.5-Math.random())}function O0(i){i!==void 0&&(Pd=i);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function B0(i){return i*Do}function k0(i){return i*Dr}function z0(i){return(i&i-1)===0&&i!==0}function V0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function H0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function G0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ut={DEG2RAD:Do,RAD2DEG:Dr,generateUUID:Kn,clamp:ut,euclideanModulo:gu,mapLinear:C0,inverseLerp:R0,lerp:Uo,damp:I0,pingpong:P0,smoothstep:L0,smootherstep:D0,randInt:U0,randFloat:N0,randFloatSpread:F0,seededRandom:O0,degToRad:B0,radToDeg:k0,isPowerOfTwo:z0,ceilPowerOfTwo:V0,floorPowerOfTwo:H0,setQuaternionFromProperEuler:G0,normalize:Et,denormalize:ii},xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==h||c!==f||u!==g){let m=1-a,p=l*h+c*f+u*g+d*v,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),S=Math.atan2(T,p*b);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let _=a*b;if(l=l*m+h*_,c=c*m+f*_,u=u*m+g*_,d=d*m+v*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dh.copy(this).projectOnVector(e),this.sub(dh)}reflect(e){return this.sub(dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new O,Ld=new un,ct=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],b=s[1],x=s[4],_=s[7],T=s[2],S=s[5],w=s[8];return r[0]=o*v+a*b+l*T,r[3]=o*m+a*x+l*S,r[6]=o*p+a*_+l*w,r[1]=c*v+u*b+d*T,r[4]=c*m+u*x+d*S,r[7]=c*p+u*_+d*w,r[2]=h*v+f*b+g*T,r[5]=h*m+f*x+g*S,r[8]=h*p+f*_+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fh.makeScale(e,t)),this}rotate(e){return this.premultiply(fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fh=new ct;function _u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=Ur("canvas");return i.style.display="block",i}var Dd={};function Nr(i){i in Dd||(Dd[i]=!0,console.warn(i))}function lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ud=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var yt=W0();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Ur("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},q0=0,Fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,mh=new O,dn=class i extends Bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=us,s=us,r=On,o=ps,a=Gn,l=ui,c=i.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Kn(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vl:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vl:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ru;dn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(f+1)/2,T=(p+1)/2,S=(u+h)/4,w=(d+v)/4,E=(g+m)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=w/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zo=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),Ha.subVectors(this.max,bo),pr.subVectors(e.a,bo),mr.subVectors(e.b,bo),gr.subVectors(e.c,bo),rs.subVectors(mr,pr),os.subVectors(gr,mr),Ls.subVectors(pr,gr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ls.z,Ls.y,rs.z,0,-rs.x,os.z,0,-os.x,Ls.z,0,-Ls.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ls.y,Ls.x,0];return!gh(t,pr,mr,gr,Ha)||(t=[1,0,0,0,1,0,0,0,1],!gh(t,pr,mr,gr,Ha))?!1:(Ga.crossVectors(rs,os),t=[Ga.x,Ga.y,Ga.z],gh(t,pr,mr,gr,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new O,new O,new O,new O,new O,new O,new O,new O],ei=new O,Va=new ri,pr=new O,mr=new O,gr=new O,rs=new O,os=new O,Ls=new O,bo=new O,Ha=new O,Ga=new O,Ds=new O;function gh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=n.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Y0=new ri,So=new O,_h=new O,oi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Y0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(_h)),this.expandByPoint(So.copy(e.center).sub(_h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new O,yh=new O,Wa=new O,as=new O,vh=new O,qa=new O,xh=new O,Vs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yh.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),as.copy(this.origin).sub(yh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=as.dot(this.direction),l=-as.dot(Wa),c=as.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yh).addScaledVector(Wa,h),f}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){vh.subVectors(t,e),qa.subVectors(n,e),xh.crossVectors(vh,qa);let o=this.direction.dot(xh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let l=a*this.direction.dot(qa.crossVectors(as,qa));if(l<0)return null;let c=a*this.direction.dot(vh.cross(as));if(c<0||l+c>o)return null;let u=-a*as.dot(xh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,g,v,m)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($0,e,Z0)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ls.crossVectors(n,Nn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ls.crossVectors(n,Nn)),ls.normalize(),Xa.crossVectors(Nn,ls),s[0]=ls.x,s[4]=Xa.x,s[8]=Nn.x,s[1]=ls.y,s[5]=Xa.y,s[9]=Nn.y,s[2]=ls.z,s[6]=Xa.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],x=n[7],_=n[11],T=n[15],S=s[0],w=s[4],E=s[8],M=s[12],y=s[1],C=s[5],D=s[9],N=s[13],I=s[2],P=s[6],U=s[10],k=s[14],B=s[3],H=s[7],Q=s[11],re=s[15];return r[0]=o*S+a*y+l*I+c*B,r[4]=o*w+a*C+l*P+c*H,r[8]=o*E+a*D+l*U+c*Q,r[12]=o*M+a*N+l*k+c*re,r[1]=u*S+d*y+h*I+f*B,r[5]=u*w+d*C+h*P+f*H,r[9]=u*E+d*D+h*U+f*Q,r[13]=u*M+d*N+h*k+f*re,r[2]=g*S+v*y+m*I+p*B,r[6]=g*w+v*C+m*P+p*H,r[10]=g*E+v*D+m*U+p*Q,r[14]=g*M+v*N+m*k+p*re,r[3]=b*S+x*y+_*I+T*B,r[7]=b*w+x*C+_*P+T*H,r[11]=b*E+x*D+_*U+T*Q,r[15]=b*M+x*N+_*k+T*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*a*h+n*c*h+s*a*f-n*l*f)+v*(+t*l*f-t*c*h+r*o*h-s*o*f+s*c*u-r*l*u)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*d+t*a*h+s*o*d-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=d*m*c-v*h*c+v*l*f-a*m*f-d*l*p+a*h*p,x=g*h*c-u*m*c-g*l*f+o*m*f+u*l*p-o*h*p,_=u*v*c-g*d*c+g*a*f-o*v*f-u*a*p+o*d*p,T=g*d*l-u*v*l-g*a*h+o*v*h+u*a*m-o*d*m,S=t*b+n*x+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=b*w,e[1]=(v*h*r-d*m*r-v*s*f+n*m*f+d*s*p-n*h*p)*w,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*w,e[3]=(d*l*r-a*h*r-d*s*c+n*h*c+a*s*f-n*l*f)*w,e[4]=x*w,e[5]=(u*m*r-g*h*r+g*s*f-t*m*f-u*s*p+t*h*p)*w,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*w,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*f+t*l*f)*w,e[8]=_*w,e[9]=(g*d*r-u*v*r-g*n*f+t*v*f+u*n*p-t*d*p)*w,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*w,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*f-t*a*f)*w,e[12]=T*w,e[13]=(u*v*s-g*d*s+g*n*h-t*v*h-u*n*m+t*d*m)*w,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*w,e[15]=(o*d*s-u*a*s+u*n*l-t*d*l-o*n*h+t*a*h)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,v=o*u,m=o*d,p=a*d,b=l*c,x=l*u,_=l*d,T=n.x,S=n.y,w=n.z;return s[0]=(1-(v+p))*T,s[1]=(f+_)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(h+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+x)*w,s[9]=(m-b)*w,s[10]=(1-(h+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let c=1/r,u=1/o,d=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,t.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ko)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===si)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ko)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new O,ti=new lt,$0=new O(0,0,0),Z0=new O(1,1,1),ls=new O,Xa=new O,Nn=new O,Fd=new lt,Od=new un,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Od.setFromEuler(this),this.setFromQuaternion(Od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},K0=0,Bd=new O,yr=new un,Li=new lt,Ya=new O,wo=new O,J0=new O,Q0=new un,kd=new O(1,0,0),zd=new O(0,1,0),Vd=new O(0,0,1),Hd={type:"added"},j0={type:"removed"},vr={type:"childadded",child:null},Mh={type:"childremoved",child:null},Rt=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Bn,n=new un,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ct}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(kd,e)}rotateY(e){return this.rotateOnAxis(zd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return Bd.copy(e).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kd,e)}translateY(e){return this.translateOnAxis(zd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(wo,Ya,this.up):Li.lookAt(Ya,wo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Li),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hd),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),Mh.child=e,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hd),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,J0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new O(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new O,Di=new O,bh=new O,Ui=new O,xr=new O,Mr=new O,Gd=new O,Sh=new O,wh=new O,Th=new O,Eh=new Mt,Ah=new Mt,Ch=new Mt,Ni=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Di.subVectors(n,t),bh.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Di),l=ni.dot(bh),c=Di.dot(Di),u=Di.dot(bh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Eh.setScalar(0),Ah.setScalar(0),Ch.setScalar(0),Eh.fromBufferAttribute(e,t),Ah.fromBufferAttribute(e,n),Ch.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(Ah,r.y),o.addScaledVector(Ch,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Di.subVectors(e,t),ni.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),Mr.subVectors(r,n),Sh.subVectors(e,n);let l=xr.dot(Sh),c=Mr.dot(Sh);if(l<=0&&c<=0)return t.copy(n);wh.subVectors(e,s);let u=xr.dot(wh),d=Mr.dot(wh);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(xr,o);Th.subVectors(e,r);let f=xr.dot(Th),g=Mr.dot(Th);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Mr,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Gd.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Gd,a);let p=1/(m+v+h);return o=v*p,a=h*p,t.copy(n).addScaledVector(xr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=gu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rh(o,r,e+1/3),this.g=Rh(o,r,e),this.b=Rh(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return yt.workingToColorSpace(hn.copy(this),e),Math.round(ut(hn.r*255,0,255))*65536+Math.round(ut(hn.g*255,0,255))*256+Math.round(ut(hn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Lt){yt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL($a);let n=Uo(cs.h,$a.h,t),s=Uo(cs.s,$a.s,t),r=Uo(cs.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new it;it.NAMES=cp;var eg=0,Mi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Bs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=yl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new O,Za=new xe,tg=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var Vo=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ho=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ng=0,Zn=new lt,Ih=new Rt,br=new O,Fn=new ri,To=new ri,jt=new O,St=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?Ho:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Fn.min,To.min),Fn.expandByPoint(jt),jt.addVectors(Fn.max,To.max),Fn.expandByPoint(jt)):(Fn.expandByPoint(To.min),Fn.expandByPoint(To.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)jt.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(e,c),jt.add(br)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new O,l[E]=new O;let c=new O,u=new O,d=new O,h=new xe,f=new xe,g=new xe,v=new O,m=new O;function p(E,M,y){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[E].add(v),a[M].add(v),a[y].add(v),l[E].add(m),l[M].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,M=b.length;E<M;++E){let y=b[E],C=y.start,D=y.count;for(let N=C,I=C+D;N<I;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new O,_=new O,T=new O,S=new O;function w(E){T.fromBufferAttribute(s,E),S.copy(T);let M=a[E];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(S,M);let C=_.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,M=b.length;E<M;++E){let y=b[E],C=y.start,D=y.count;for(let N=C,I=C+D;N<I;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,d=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Dt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wd=new lt,Us=new Vs,Ka=new oi,qd=new O,Ja=new O,Qa=new O,ja=new O,Ph=new O,el=new O,Xd=new O,tl=new O,je=class extends Rt{constructor(e=new St,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){el.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Ph.fromBufferAttribute(d,e),o?el.addScaledVector(Ph,u):el.addScaledVector(Ph.sub(t),u))}t.add(el)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Ka.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Ka,qd)===null||Us.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Wd.copy(r).invert(),Us.copy(e.ray).applyMatrix4(Wd),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,T=x;_<T;_+=3){let S=a.getX(_),w=a.getX(_+1),E=a.getX(_+2);s=nl(this,p,e,n,c,u,d,S,w,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=nl(this,o,e,n,c,u,d,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,T=x;_<T;_+=3){let S=_,w=_+1,E=_+2;s=nl(this,p,e,n,c,u,d,S,w,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=m,x=m+1,_=m+2;s=nl(this,o,e,n,c,u,d,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ig(i,e,t,n,s,r,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Oi,a),l===null)return null;tl.copy(a),tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:i}}function nl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ja),i.getVertexPosition(l,Qa),i.getVertexPosition(c,ja);let u=ig(i,e,t,n,Ja,Qa,ja,Xd);if(u){let d=new O;Ni.getBarycoord(Xd,Ja,Qa,ja,d),s&&(u.uv=Ni.getInterpolatedAttribute(s,a,l,c,d,new xe)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,a,l,c,d,new xe)),o&&(u.normal=Ni.getInterpolatedAttribute(o,a,l,c,d,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new O,materialIndex:0};Ni.getNormal(Ja,Qa,ja,h.normal),u.face=h,u.barycoord=d}return u}var Rn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function g(v,m,p,b,x,_,T,S,w,E,M){let y=_/w,C=T/E,D=_/2,N=T/2,I=S/2,P=w+1,U=E+1,k=0,B=0,H=new O;for(let Q=0;Q<U;Q++){let re=Q*C-N;for(let pe=0;pe<P;pe++){let he=pe*y-D;H[v]=he*b,H[m]=re*x,H[p]=I,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[p]=S>0?1:-1,u.push(H.x,H.y,H.z),d.push(pe/w),d.push(1-Q/E),k+=1}}for(let Q=0;Q<E;Q++)for(let re=0;re<w;re++){let pe=h+re+P*Q,he=h+re+P*(Q+1),me=h+(re+1)+P*(Q+1),Ce=h+(re+1)+P*Q;l.push(pe,he,Ce),l.push(he,me,Ce),B+=6}a.addGroup(f,B,M),f+=B,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let s in n)e[s]=n[s]}return e}function sg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var hp={clone:Js,merge:fn},rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Go=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new O,Yd=new xe,$d=new xe,an=class extends Go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Yd,$d),t.subVectors($d,Yd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,wr=1,El=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Sr,wr,e,t);s.layers=this.layers,this.add(s);let r=new an(Sr,wr,e,t);r.layers=this.layers,this.add(r);let o=new an(Sr,wr,e,t);o.layers=this.layers,this.add(o);let a=new an(Sr,wr,e,t);a.layers=this.layers,this.add(a);let l=new an(Sr,wr,e,t);l.layers=this.layers,this.add(l);let c=new an(Sr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wo=class extends dn{constructor(e=[],t=Zs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Xi});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=On),new El(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ag={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qo=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bl,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new O,Xo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jn=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,Eo=new O,Er=new O,Ar=new O,Cr=new xe,Ao=new xe,up=new lt,il=new O,Co=new O,sl=new O,Zd=new xe,Lh=new xe,Kd=new xe,li=class extends Rt{constructor(e=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cl(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Xo(n,3,0,!1)),Tr.setAttribute("uv",new Xo(n,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),up.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;rl(il.set(-.5,-.5,0),Ar,o,Er,s,r),rl(Co.set(.5,-.5,0),Ar,o,Er,s,r),rl(sl.set(.5,.5,0),Ar,o,Er,s,r),Zd.set(0,0),Lh.set(1,0),Kd.set(1,1);let a=e.ray.intersectTriangle(il,Co,sl,!1,Eo);if(a===null&&(rl(Co.set(-.5,.5,0),Ar,o,Er,s,r),Lh.set(0,1),a=e.ray.intersectTriangle(il,sl,Co,!1,Eo),a===null))return;let l=e.ray.origin.distanceTo(Eo);l<e.near||l>e.far||t.push({distance:l,point:Eo.clone(),uv:Ni.getInterpolation(Eo,il,Co,sl,Zd,Lh,Kd,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function rl(i,e,t,n,s,r){Cr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ao.x=r*Cr.x-s*Cr.y,Ao.y=s*Cr.x+r*Cr.y):Ao.copy(Cr),i.copy(e),i.x+=Ao.x,i.y+=Ao.y,i.applyMatrix4(up)}var Jd=new O,Qd=new Mt,jd=new Mt,lg=new O,ef=new lt,ol=new O,Dh=new oi,tf=new lt,Uh=new Vs,Yo=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vh,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dh.copy(this.boundingSphere),Dh.applyMatrix4(s),e.ray.intersectsSphere(Dh)!==!1&&(tf.copy(s).invert(),Uh.copy(e.ray).applyMatrix4(tf),!(this.boundingBox!==null&&Uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Qd.fromBufferAttribute(s.attributes.skinIndex,e),jd.fromBufferAttribute(s.attributes.skinWeight,e),Jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=jd.getComponent(r);if(o!==0){let a=Qd.getComponent(r);ef.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(lg.copy(Jd).applyMatrix4(ef),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ki=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Cn,u=Cn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new lt,cg=new lt,$o=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:cg;nf.multiplyMatrices(a,t[r]),nf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ki(t,e,e,Gn,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Zo=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new lt,sf=new lt,al=[],rf=new ri,hg=new lt,Ro=new je,Io=new oi,Mn=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),rf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Io.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),sf.multiplyMatrices(n,Rr),Ro.matrixWorld=sf,Ro.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let l=al[o];l.instanceId=r,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,sc,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nh=new O,ug=new O,dg=new ct,vi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nh.subVectors(n,t).cross(ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dg.getNormalMatrix(e),s=this.coplanarPoint(Nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new oi,fg=new xe(.5,.5),ll=new O,zr=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],b=r[12],x=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,p-g,T-b).normalize(),s[1].setComponents(c+o,f+u,p+g,T+b).normalize(),s[2].setComponents(c+a,f+d,p+v,T+x).normalize(),s[3].setComponents(c-a,f-d,p-v,T-x).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,f-h,p-m,T-_).normalize();else if(s[4].setComponents(c-l,f-h,p-m,T-_).normalize(),t===si)s[5].setComponents(c+l,f+h,p+m,T+_).normalize();else if(t===ko)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=fg.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fs=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},of=new lt,Xh=new Vs,cl=new oi,hl=new O,Gs=class extends Rt{constructor(e=new St,t=new fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;of.copy(s).invert(),Xh.copy(e.ray).applyMatrix4(of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,v=f;g<v;g++){let m=c.getX(g);hl.fromBufferAttribute(d,m),af(hl,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,v=f;g<v;g++)hl.fromBufferAttribute(d,g),af(hl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function af(i,e,t,n,s,r,o){let a=Xh.distanceSqToPoint(i);if(a<t){let l=new O;Xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var kn=class extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ko=class extends dn{constructor(e,t,n=ms,s,r,o,a=Cn,l=Cn,c,u=Lr,d=1){if(u!==Lr&&u!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ci=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],m=n/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function b(){let _=new O,T=new O,S=0,w=(t-e)/n;for(let E=0;E<=r;E++){let M=[],y=E/r,C=y*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,I=N*l+a,P=Math.sin(I),U=Math.cos(I);T.x=C*P,T.y=-y*n+m,T.z=C*U,d.push(T.x,T.y,T.z),_.set(P,w,U).normalize(),h.push(_.x,_.y,_.z),f.push(N,1-y),M.push(g++)}v.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let y=v[M][E],C=v[M+1][E],D=v[M+1][E+1],N=v[M][E+1];(e>0||M!==0)&&(u.push(y,C,N),S+=3),(t>0||M!==r-1)&&(u.push(C,D,N),S+=3)}c.addGroup(p,S,0),p+=S}function x(_){let T=g,S=new xe,w=new O,E=0,M=_===!0?e:t,y=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*y,0),h.push(0,y,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let I=D/s*l+a,P=Math.cos(I),U=Math.sin(I);w.x=M*U,w.y=m*y,w.z=M*P,d.push(w.x,w.y,w.z),h.push(0,y,0),S.x=P*.5+.5,S.y=U*.5*y+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){let N=T+D,I=C+D;_===!0?u.push(I,I+1,N):u.push(I+1,I,N),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qo=class i extends en{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jo=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new O,_=new O,T=new O;for(let S=0;S<t.length;S+=3)f(t[S+0],x),f(t[S+1],_),f(t[S+2],T),l(x,_,T,b)}function l(b,x,_,T){let S=T+1,w=[];for(let E=0;E<=S;E++){w[E]=[];let M=b.clone().lerp(_,E/S),y=x.clone().lerp(_,E/S),C=S-E;for(let D=0;D<=C;D++)D===0&&E===S?w[E][D]=M:w[E][D]=M.clone().lerp(y,D/C)}for(let E=0;E<S;E++)for(let M=0;M<2*(S-E)-1;M++){let y=Math.floor(M/2);M%2===0?(h(w[E][y+1]),h(w[E+1][y]),h(w[E][y])):(h(w[E][y+1]),h(w[E+1][y+1]),h(w[E+1][y]))}}function c(b){let x=new O;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(b),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function u(){let b=new O;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let _=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;o.push(_,1-T)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){let x=o[b+0],_=o[b+2],T=o[b+4],S=Math.max(x,_,T),w=Math.min(x,_,T);S>.9&&w<.1&&(x<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function f(b,x){let _=b*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){let b=new O,x=new O,_=new O,T=new O,S=new xe,w=new xe,E=new xe;for(let M=0,y=0;M<r.length;M+=9,y+=6){b.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),S.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),E.set(o[y+4],o[y+5]),T.copy(b).add(x).add(_).divideScalar(3);let C=m(T);v(S,y+0,b,C),v(w,y+2,x,C),v(E,y+4,_,C)}}function v(b,x,_,T){T<0&&b.x===1&&(o[x]=b.x-1),_.x===0&&_.z===0&&(o[x]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new xe:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends Vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ul=new O,Fh=new vu,Oh=new vu,Bh=new vu,Il=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ul.subVectors(s[0],s[1]).add(s[0]),c=ul);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ul),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Fh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,v,m),Oh.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,v,m),Bh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Oh.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Bh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Fh.calc(l),Oh.calc(l),Bh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function pg(i,e){let t=1-i;return t*t*e}function mg(i,e){return 2*(1-i)*i*e}function gg(i,e){return i*i*e}function No(i,e,t,n){return pg(i,e)+mg(i,t)+gg(i,n)}function _g(i,e){let t=1-i;return t*t*t*e}function yg(i,e){let t=1-i;return 3*t*t*i*e}function vg(i,e){return 3*(1-i)*i*i*e}function xg(i,e){return i*i*i*e}function Fo(i,e,t,n,s){return _g(i,e)+yg(i,t)+vg(i,n)+xg(i,s)}var ea=class extends zn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(e,s.x,r.x,o.x,a.x),Fo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends zn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(e,s.x,r.x,o.x,a.x),Fo(e,s.y,r.y,o.y,a.y),Fo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends zn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends zn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends zn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(No(e,s.x,r.x,o.x),No(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends zn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(No(e,s.x,r.x,o.x),No(e,s.y,r.y,o.y),No(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(lf(a,l.x,c.x,u.x,d.x),lf(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Il,CubicBezierCurve:ea,CubicBezierCurve3:Pl,EllipseCurve:Vr,LineCurve:ta,LineCurve3:Ll,QuadraticBezierCurve:na,QuadraticBezierCurve3:Dl,SplineCurve:ia}),Ul=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yh[s.type]().fromJSON(s))}return this}},sa=class extends Ul{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ta(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new na(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ea(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Vr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hr=class extends sa{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new sa().fromJSON(s))}return this}};function Mg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Eg(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,d=-1/0;for(let h=t;h<s;h+=t){let f=i[h],g=i[h+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return ra(r,o,t,a,l,c,0),o}function dp(i,e,t,n,s){let r;if(s===Og(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=cf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=cf(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(aa(r),r=r.next),r}function Ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ra(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Pg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sg(i,n,s,r):bg(i)){e.push(l.i,i.i,c.i),aa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wg(Ws(i),e),ra(i,e,t,n,s,r,2)):o===2&&Tg(i,e,t,n,s,r):ra(Ws(i),e,t,n,s,r,1);break}}}function bg(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Lo(s,a,r,l,o,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),g=Math.min(u,d,h),v=Math.max(a,l,c),m=Math.max(u,d,h),p=$h(f,g,e,t,n),b=$h(v,m,e,t,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=b;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Lo(a,u,l,d,c,h,x.x,x.y)&&Ft(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Lo(a,u,l,d,c,h,_.x,_.y)&&Ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Lo(a,u,l,d,c,h,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Lo(a,u,l,d,c,h,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function wg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gr(n,s)&&pp(n,t,t.next,s)&&oa(n,s)&&oa(s,n)&&(e.push(n.i,t.i,s.i),aa(t),aa(t.next),t=i=s),t=t.next}while(t!==i);return Ws(t)}function Tg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ug(o,a)){let l=mp(o,a);o=Ws(o,o.next),l=Ws(l,l.next),ra(o,e,t,n,s,r,0),ra(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Eg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=dp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dg(c))}s.sort(Ag);for(let r=0;r<s.length;r++)t=Cg(s[r],t);return t}function Ag(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cg(i,e){let t=Rg(i,e);if(!t)return e;let n=mp(t,i);return Ws(n,n.next),Ws(t,t.next)}function Rg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);oa(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Ig(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Ig(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Pg(i,e,t,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lg(s)}function Lg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function $h(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Lo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&fp(i,e,t,n,s,r,o,a)}function Ug(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ng(i,e)&&(oa(i,e)&&oa(e,i)&&Fg(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Gr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function pp(i,e,t,n){let s=fl(Ft(i,e,t)),r=fl(Ft(i,e,n)),o=fl(Ft(t,n,i)),a=fl(Ft(t,n,e));return!!(s!==r&&o!==a||s===0&&dl(i,t,e)||r===0&&dl(i,n,e)||o===0&&dl(t,i,n)||a===0&&dl(t,e,n))}function dl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fl(i){return i>0?1:i<0?-1:0}function Ng(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function oa(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Fg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mp(i,e){let t=Zh(i.i,i.x,i.y),n=Zh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cf(i,e,t,n){let s=Zh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Og(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kh=class{static triangulate(e,t,n=2){return Mg(e,t,n)}},Os=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];hf(e),uf(n,e);let o=e.length;t.forEach(hf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,uf(n,t[l]);let a=Kh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function hf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var la=class i extends St{constructor(e=new Hr([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Bg,x,_=!1,T,S,w,E;p&&(x=p.getSpacedPoints(u),_=!0,h=!1,T=p.computeFrenetFrames(u,!1),S=new O,w=new O,E=new O),h||(m=0,f=0,g=0,v=0);let M=a.extractPoints(c),y=M.shape,C=M.holes;if(!Os.isClockWise(y)){y=y.reverse();for(let le=0,oe=C.length;le<oe;le++){let q=C[le];Os.isClockWise(q)&&(C[le]=q.reverse())}}function N(le){let q=10000000000000001e-36,K=le[0];for(let ne=1;ne<=le.length;ne++){let ue=ne%le.length,Se=le[ue],Ke=Se.x-K.x,Ne=Se.y-K.y,L=Ke*Ke+Ne*Ne,A=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(K.x),Math.abs(K.y)),X=q*A*A;if(L<=X){le.splice(ue,1),ne--;continue}K=Se}}N(y),C.forEach(N);let I=C.length,P=y;for(let le=0;le<I;le++){let oe=C[le];y=y.concat(oe)}function U(le,oe,q){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(oe,q)}let k=y.length;function B(le,oe,q){let K,ne,ue,Se=le.x-oe.x,Ke=le.y-oe.y,Ne=q.x-le.x,L=q.y-le.y,A=Se*Se+Ke*Ke,X=Se*L-Ke*Ne;if(Math.abs(X)>Number.EPSILON){let se=Math.sqrt(A),de=Math.sqrt(Ne*Ne+L*L),ae=oe.x-Ke/se,Ge=oe.y+Se/se,Me=q.x-L/de,Be=q.y+Ne/de,ke=((Me-ae)*L-(Be-Ge)*Ne)/(Se*L-Ke*Ne);K=ae+Se*ke-le.x,ne=Ge+Ke*ke-le.y;let ge=K*K+ne*ne;if(ge<=2)return new xe(K,ne);ue=Math.sqrt(ge/2)}else{let se=!1;Se>Number.EPSILON?Ne>Number.EPSILON&&(se=!0):Se<-Number.EPSILON?Ne<-Number.EPSILON&&(se=!0):Math.sign(Ke)===Math.sign(L)&&(se=!0),se?(K=-Ke,ne=Se,ue=Math.sqrt(A)):(K=Se,ne=Ke,ue=Math.sqrt(A/2))}return new xe(K/ue,ne/ue)}let H=[];for(let le=0,oe=P.length,q=oe-1,K=le+1;le<oe;le++,q++,K++)q===oe&&(q=0),K===oe&&(K=0),H[le]=B(P[le],P[q],P[K]);let Q=[],re,pe=H.concat();for(let le=0,oe=I;le<oe;le++){let q=C[le];re=[];for(let K=0,ne=q.length,ue=ne-1,Se=K+1;K<ne;K++,ue++,Se++)ue===ne&&(ue=0),Se===ne&&(Se=0),re[K]=B(q[K],q[ue],q[Se]);Q.push(re),pe=pe.concat(re)}let he;if(m===0)he=Os.triangulateShape(P,C);else{let le=[],oe=[];for(let q=0;q<m;q++){let K=q/m,ne=f*Math.cos(K*Math.PI/2),ue=g*Math.sin(K*Math.PI/2)+v;for(let Se=0,Ke=P.length;Se<Ke;Se++){let Ne=U(P[Se],H[Se],ue);De(Ne.x,Ne.y,-ne),K===0&&le.push(Ne)}for(let Se=0,Ke=I;Se<Ke;Se++){let Ne=C[Se];re=Q[Se];let L=[];for(let A=0,X=Ne.length;A<X;A++){let se=U(Ne[A],re[A],ue);De(se.x,se.y,-ne),K===0&&L.push(se)}K===0&&oe.push(L)}}he=Os.triangulateShape(le,oe)}let me=he.length,Ce=g+v;for(let le=0;le<k;le++){let oe=h?U(y[le],pe[le],Ce):y[le];_?(w.copy(T.normals[0]).multiplyScalar(oe.x),S.copy(T.binormals[0]).multiplyScalar(oe.y),E.copy(x[0]).add(w).add(S),De(E.x,E.y,E.z)):De(oe.x,oe.y,0)}for(let le=1;le<=u;le++)for(let oe=0;oe<k;oe++){let q=h?U(y[oe],pe[oe],Ce):y[oe];_?(w.copy(T.normals[le]).multiplyScalar(q.x),S.copy(T.binormals[le]).multiplyScalar(q.y),E.copy(x[le]).add(w).add(S),De(E.x,E.y,E.z)):De(q.x,q.y,d/u*le)}for(let le=m-1;le>=0;le--){let oe=le/m,q=f*Math.cos(oe*Math.PI/2),K=g*Math.sin(oe*Math.PI/2)+v;for(let ne=0,ue=P.length;ne<ue;ne++){let Se=U(P[ne],H[ne],K);De(Se.x,Se.y,d+q)}for(let ne=0,ue=C.length;ne<ue;ne++){let Se=C[ne];re=Q[ne];for(let Ke=0,Ne=Se.length;Ke<Ne;Ke++){let L=U(Se[Ke],re[Ke],K);_?De(L.x,L.y+x[u-1].y,x[u-1].x+q):De(L.x,L.y,d+q)}}}te(),ie();function te(){let le=s.length/3;if(h){let oe=0,q=k*oe;for(let K=0;K<me;K++){let ne=he[K];Z(ne[2]+q,ne[1]+q,ne[0]+q)}oe=u+m*2,q=k*oe;for(let K=0;K<me;K++){let ne=he[K];Z(ne[0]+q,ne[1]+q,ne[2]+q)}}else{for(let oe=0;oe<me;oe++){let q=he[oe];Z(q[2],q[1],q[0])}for(let oe=0;oe<me;oe++){let q=he[oe];Z(q[0]+k*u,q[1]+k*u,q[2]+k*u)}}n.addGroup(le,s.length/3-le,0)}function ie(){let le=s.length/3,oe=0;we(P,oe),oe+=P.length;for(let q=0,K=C.length;q<K;q++){let ne=C[q];we(ne,oe),oe+=ne.length}n.addGroup(le,s.length/3-le,1)}function we(le,oe){let q=le.length;for(;--q>=0;){let K=q,ne=q-1;ne<0&&(ne=le.length-1);for(let ue=0,Se=u+m*2;ue<Se;ue++){let Ke=k*ue,Ne=k*(ue+1),L=oe+K+Ke,A=oe+ne+Ke,X=oe+ne+Ne,se=oe+K+Ne;be(L,A,X,se)}}}function De(le,oe,q){l.push(le),l.push(oe),l.push(q)}function Z(le,oe,q){qe(le),qe(oe),qe(q);let K=s.length/3,ne=b.generateTopUV(n,s,K-3,K-2,K-1);F(ne[0]),F(ne[1]),F(ne[2])}function be(le,oe,q,K){qe(le),qe(oe),qe(K),qe(oe),qe(q),qe(K);let ne=s.length/3,ue=b.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);F(ue[0]),F(ue[1]),F(ue[3]),F(ue[1]),F(ue[2]),F(ue[3])}function qe(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function F(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yh[s.type]().fromJSON(s)),new i(n,e.options)}},Bg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,o),new xe(a,l),new xe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-d),new xe(h,1-g),new xe(v,1-p)]:[new xe(a,1-l),new xe(u,1-d),new xe(f,1-g),new xe(m,1-p)]}};function kg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ca=class i extends jo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Vn=class i extends jo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zi=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let b=p*h-o;for(let x=0;x<c;x++){let _=x*d-r;g.push(_,-b,0),v.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,_=b+c*(p+1),T=b+1+c*(p+1),S=b+1+c*p;f.push(x,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qs=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new O,g=new xe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let b=p+m,x=b,_=b+n+1,T=b+n+2,S=b+1;a.push(x,_,S),a.push(_,T,S)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var hi=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new O,d=new O,h=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hn=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Nl=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function df(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function gp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends Xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:r=e,a=2*t-n;break;case Wh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=e,l=2*n-t;break;case Wh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-h*m+2*h*v-h*g,b=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,x=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+b*o[c+T]+x*o[l+T]+_*o[d+T];return r}},Bl=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},kl=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pl(t,this.TimeBufferType),this.values=pl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pl(e.times,Array),values:pl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case Ml:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ml;var Vi=class extends In{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Oo;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var Ys=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ys.prototype.ValueTypeName="number";var zl=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hi=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends In{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Oo;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};$s.prototype.ValueTypeName="vector";var ua=class{constructor(e="",t=-1,n=[],s=Kf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Gg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(In.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Vg(l);l=df(l,1,u),c=df(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ys(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,f,g,v){if(f.length!==0){let m=[],p=[];gp(f,m,p,g),m.length!==0&&v.push(new d(h,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)f[h[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let b=0;b!==h[g].morphTargets.length;++b){let x=h[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}s.push(new Ys(".morphTargetInfluence["+v+"]",m,p))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n($s,f+".position",h,"pos",s),n(Hi,f+".quaternion",h,"rot",s),n($s,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ys;case"vector":case"vector2":case"vector3":case"vector4":return $s;case"color":return ha;case"quaternion":return Hi;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hg(i.type);if(i.times===void 0){let t=[],n=[];gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var gl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Vl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_p=new Vl,Wr=class{constructor(e){this.manager=e!==void 0?e:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=new WeakMap,Hl=class extends Wr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Ir.get(o);d===void 0&&(d=[],Ir.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Ur("img");function l(){u(),t&&t(this);let d=Ir.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),gl.remove(`image:${e}`);let h=Ir.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gl.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var da=class extends Wr{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new Hl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},qr=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fa=class extends qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kh=new lt,ff=new O,pf=new O,Gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mf=new lt,Po=new O,zh=new O,Jh=class extends Gl{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),n.position.copy(Po),zh.copy(n.position),zh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zh),n.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf,n.coordinateSystem,n.reversedDepth)}},Wi=class extends qr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pa=class extends Go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qh=class extends Gl{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xu="\\[\\]\\.:\\/",Wg=new RegExp("["+xu+"]","g"),Mu="[^"+xu+"]",qg="[^"+xu.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Yg=/(WCOD+)?/.source.replace("WCOD",qg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Kg=new RegExp("^"+Xg+Yg+$g+Zg+"$"),Jg=["material","materials","bones","map"],jh=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){let t=Kg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=jh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cb=new Float32Array(1);var gf=new lt,ma=class{constructor(e,t,n=0,s=1/0){this.ray=new Vs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(e,t=!0,n=[]){return eu(e,this,n,t),n.sort(_f),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)eu(e[s],this,n,t);return n.sort(_f),n}};function _f(i,e){return i.distance-e.distance}function eu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)eu(r[o],e,t,!0)}}var ga=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function bu(i,e,t,n){let s=Qg(n);switch(t){case hu:return i*e;case sc:return i*e/s.components*s.byteLength;case rc:return i*e/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case oc:return i*e*2/s.components*s.byteLength;case uu:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case ac:return i*e*4/s.components*s.byteLength;case xa:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(e,8)/2;case dc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qg(i){switch(i){case ui:case ou:return{byteLength:1,components:1};case Xr:case au:case Yr:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case ms:case tc:case Qn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e1(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var t1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n1=`#ifdef USE_ALPHAHASH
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
#endif`,i1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,l1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c1=`#ifdef USE_BATCHING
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
#endif`,h1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p1=`#ifdef USE_IRIDESCENCE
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
#endif`,m1=`#ifdef USE_BUMPMAP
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w1=`#define PI 3.141592653589793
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
} // validated`,T1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E1=`vec3 transformedNormal = objectNormal;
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
#endif`,A1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",L1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H1=`#ifdef USE_GRADIENTMAP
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
}`,G1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X1=`uniform bool receiveShadow;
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
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,$1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q1=`PhysicalMaterial material;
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
#endif`,j1=`struct PhysicalMaterial {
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
}`,e_=`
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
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
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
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
#endif`,__=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ty=`uniform sampler2D t2D;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#define LAMBERT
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
}`,_y=`#define LAMBERT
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
}`,yy=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,My=`#define NORMAL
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
}`,by=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,wy=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
}`,Ey=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Py=`uniform vec3 color;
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
}`,Ly=`uniform float rotation;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:t1,alphahash_pars_fragment:n1,alphamap_fragment:i1,alphamap_pars_fragment:s1,alphatest_fragment:r1,alphatest_pars_fragment:o1,aomap_fragment:a1,aomap_pars_fragment:l1,batching_pars_vertex:c1,batching_vertex:h1,begin_vertex:u1,beginnormal_vertex:d1,bsdfs:f1,iridescence_fragment:p1,bumpmap_pars_fragment:m1,clipping_planes_fragment:g1,clipping_planes_pars_fragment:_1,clipping_planes_pars_vertex:y1,clipping_planes_vertex:v1,color_fragment:x1,color_pars_fragment:M1,color_pars_vertex:b1,color_vertex:S1,common:w1,cube_uv_reflection_fragment:T1,defaultnormal_vertex:E1,displacementmap_pars_vertex:A1,displacementmap_vertex:C1,emissivemap_fragment:R1,emissivemap_pars_fragment:I1,colorspace_fragment:P1,colorspace_pars_fragment:L1,envmap_fragment:D1,envmap_common_pars_fragment:U1,envmap_pars_fragment:N1,envmap_pars_vertex:F1,envmap_physical_pars_fragment:Y1,envmap_vertex:O1,fog_vertex:B1,fog_pars_vertex:k1,fog_fragment:z1,fog_pars_fragment:V1,gradientmap_pars_fragment:H1,lightmap_pars_fragment:G1,lights_lambert_fragment:W1,lights_lambert_pars_fragment:q1,lights_pars_begin:X1,lights_toon_fragment:$1,lights_toon_pars_fragment:Z1,lights_phong_fragment:K1,lights_phong_pars_fragment:J1,lights_physical_fragment:Q1,lights_physical_pars_fragment:j1,lights_fragment_begin:e_,lights_fragment_maps:t_,lights_fragment_end:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:o_,map_fragment:a_,map_pars_fragment:l_,map_particle_fragment:c_,map_particle_pars_fragment:h_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:d_,morphinstance_vertex:f_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:__,normal_fragment_begin:y_,normal_fragment_maps:v_,normal_pars_fragment:x_,normal_pars_vertex:M_,normal_vertex:b_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:T_,clearcoat_pars_fragment:E_,iridescence_pars_fragment:A_,opaque_fragment:C_,packing:R_,premultiplied_alpha_fragment:I_,project_vertex:P_,dithering_fragment:L_,dithering_pars_fragment:D_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:O_,shadowmap_vertex:B_,shadowmask_pars_fragment:k_,skinbase_vertex:z_,skinning_pars_vertex:V_,skinning_vertex:H_,skinnormal_vertex:G_,specularmap_fragment:W_,specularmap_pars_fragment:q_,tonemapping_fragment:X_,tonemapping_pars_fragment:Y_,transmission_fragment:$_,transmission_pars_fragment:Z_,uv_pars_fragment:K_,uv_pars_vertex:J_,uv_vertex:Q_,worldpos_vertex:j_,background_vert:ey,background_frag:ty,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:oy,depth_frag:ay,distanceRGBA_vert:ly,distanceRGBA_frag:cy,equirect_vert:hy,equirect_frag:uy,linedashed_vert:dy,linedashed_frag:fy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:_y,meshmatcap_vert:yy,meshmatcap_frag:vy,meshnormal_vert:xy,meshnormal_frag:My,meshphong_vert:by,meshphong_frag:Sy,meshphysical_vert:wy,meshphysical_frag:Ty,meshtoon_vert:Ey,meshtoon_frag:Ay,points_vert:Cy,points_frag:Ry,shadow_vert:Iy,shadow_frag:Py,sprite_vert:Ly,sprite_frag:Dy},Ie={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Si={basic:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:fn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:fn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:fn([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:fn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:fn([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:fn([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:fn([Ie.common,Ie.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:fn([Ie.lights,Ie.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Si.physical={uniforms:fn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Fc={r:0,b:0,g:0},Qs=new Bn,Uy=new lt;function Ny(i,e,t,n,s,r,o){let a=new it(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1,T=g(x);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===ya)?(u===void 0&&(u=new je(new Rn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Js(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Qs.copy(_.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(Qs)),u.material.toneMapped=yt.getTransfer(T.colorSpace)!==At,(d!==T||h!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new je(new zi(2,2),new ai({name:"BackgroundMaterial",uniforms:Js(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=yt.getTransfer(T.colorSpace)!==At,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=T,h=T.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(Fc,yu(i)),n.buffers.color.setClear(Fc.r,Fc.g,Fc.b,_,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:m,dispose:b}}function Fy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(y,C,D,N,I){let P=!1,U=d(N,D,C);r!==U&&(r=U,c(r.object)),P=f(y,N,D,I),P&&g(y,N,D,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,_(y,C,D,N),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,C,D){let N=D.wireframe===!0,I=n[y.id];I===void 0&&(I={},n[y.id]=I);let P=I[C.id];P===void 0&&(P={},I[C.id]=P);let U=P[N];return U===void 0&&(U=h(l()),P[N]=U),U}function h(y){let C=[],D=[],N=[];for(let I=0;I<t;I++)C[I]=0,D[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,C,D,N){let I=r.attributes,P=C.attributes,U=0,k=D.getAttributes();for(let B in k)if(k[B].location>=0){let Q=I[B],re=P[B];if(re===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(re=y.instanceColor)),Q===void 0||Q.attribute!==re||re&&Q.data!==re.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function g(y,C,D,N){let I={},P=C.attributes,U=0,k=D.getAttributes();for(let B in k)if(k[B].location>=0){let Q=P[B];Q===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let re={};re.attribute=Q,Q&&Q.data&&(re.data=Q.data),I[B]=re,U++}r.attributes=I,r.attributesNum=U,r.index=N}function v(){let y=r.newAttributes;for(let C=0,D=y.length;C<D;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let D=r.newAttributes,N=r.enabledAttributes,I=r.attributeDivisors;D[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),I[y]!==C&&(i.vertexAttribDivisor(y,C),I[y]=C)}function b(){let y=r.newAttributes,C=r.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==y[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function x(y,C,D,N,I,P,U){U===!0?i.vertexAttribIPointer(y,C,D,I,P):i.vertexAttribPointer(y,C,D,N,I,P)}function _(y,C,D,N){v();let I=N.attributes,P=D.getAttributes(),U=C.defaultAttributeValues;for(let k in P){let B=P[k];if(B.location>=0){let H=I[k];if(H===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){let Q=H.normalized,re=H.itemSize,pe=e.get(H);if(pe===void 0)continue;let he=pe.buffer,me=pe.type,Ce=pe.bytesPerElement,te=me===i.INT||me===i.UNSIGNED_INT||H.gpuType===tc;if(H.isInterleavedBufferAttribute){let ie=H.data,we=ie.stride,De=H.offset;if(ie.isInstancedInterleavedBuffer){for(let Z=0;Z<B.locationSize;Z++)p(B.location+Z,ie.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Z=0;Z<B.locationSize;Z++)m(B.location+Z);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Z=0;Z<B.locationSize;Z++)x(B.location+Z,re/B.locationSize,me,Q,we*Ce,(De+re/B.locationSize*Z)*Ce,te)}else{if(H.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)p(B.location+ie,H.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ie=0;ie<B.locationSize;ie++)m(B.location+ie);i.bindBuffer(i.ARRAY_BUFFER,he);for(let ie=0;ie<B.locationSize;ie++)x(B.location+ie,re/B.locationSize,me,Q,re*Ce,re/B.locationSize*ie*Ce,te)}}else if(U!==void 0){let Q=U[k];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(B.location,Q);break;case 3:i.vertexAttrib3fv(B.location,Q);break;case 4:i.vertexAttrib4fv(B.location,Q);break;default:i.vertexAttrib1fv(B.location,Q)}}}}b()}function T(){E();for(let y in n){let C=n[y];for(let D in C){let N=C[D];for(let I in N)u(N[I].object),delete N[I];delete C[D]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let D in C){let N=C[D];for(let I in N)u(N[I].object),delete N[I];delete C[D]}delete n[y.id]}function w(y){for(let C in n){let D=n[C];if(D[y.id]===void 0)continue;let N=D[y.id];for(let I in N)u(N[I].object),delete N[I];delete D[y.id]}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Oy(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function By(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Gn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ui&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Qn&&!E)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function ky(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,x=b*4,_=p.clippingState||null;l.value=_,_=u(g,h,x,f);for(let T=0;T!==x;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(d[x]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function zy(i){let e=new WeakMap;function t(o,a){return a===Ql?o.mapping=Zs:a===jl&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ql||a===jl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Al(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Jr=4,yp=[.125,.215,.35,.446,.526,.582],tr=20,Su=new pa,vp=new it,wu=null,Tu=0,Eu=0,Au=!1,er=(1+Math.sqrt(5))/2,Kr=1/er,xp=[new O(-er,Kr,0),new O(er,Kr,0),new O(-Kr,0,er),new O(Kr,0,er),new O(0,er,-Kr),new O(0,er,Kr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Vy=new O,kc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Vy}=r;wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wu,Tu,Eu),this._renderer.xr.enabled=Au,e.scissorTest=!1,Oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:Yr,format:Gn,colorSpace:zs,depthBuffer:!1},s=Mp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hy(r)),this._blurMaterial=Gy(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Su)}_sceneToCubeUV(e,t,n,s,r){let l=new an(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(vp),d.toneMapping=Yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new _t({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new je(new Rn,v),p=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,p=!0):(v.color.copy(vp),p=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));let T=this._cubeSize;Oc(s,_*T,x>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Zs||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Oc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Su)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xp[(s-r-1)%xp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new je(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*tr-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):tr;m>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);let p=[],b=0;for(let w=0;w<tr;++w){let E=w/v,M=Math.exp(-E*E/2);p.push(M),w===0?b+=M:w<m&&(b+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;let _=this._sizeLods[s],T=3*_*(s>x-Jr?s-x+Jr:0),S=4*(this._cubeSize-_);Oc(t,T,S,3*_,2*_),l.setRenderTarget(t),l.render(d,Su)}};function Hy(i){let e=[],t=[],n=[],s=i,r=i-Jr+1+yp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Jr?l=yp[o-i+Jr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,E=S>2?0:-1,M=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];b.set(M,v*g*S),x.set(h,m*g*S);let y=[S,S,S,S,S,S];_.set(y,p*g*S)}let T=new St;T.setAttribute("position",new Dt(b,v)),T.setAttribute("uv",new Dt(x,m)),T.setAttribute("faceIndex",new Dt(_,p)),e.push(T),s>Jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mp(i,e,t){let n=new xi(i,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Gy(i,e,t){let n=new Float32Array(tr),s=new O(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function bp(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Sp(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ou(){return`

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
	`}function Wy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ql||l===jl,u=l===Zs||l===Ks;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new kc(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new kc(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xy(i,e,t,n){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,g=d.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let x=0,_=b.length;x<_;x+=3){let T=b[x+0],S=b[x+1],w=b[x+2];h.push(T,S,S,w,w,T)}}else if(g!==void 0){let b=g.array;v=g.version;for(let x=0,_=b.length/3-1;x<_;x+=3){let T=x+0,S=x+1,w=x+2;h.push(T,S,S,w,w,T)}}else return;let m=new(_u(h)?Ho:Vo)(h,1);m.version=v;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Yy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(h,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function $y(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zy(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*d),w=new zo(S,_,T,d);w.type=Qn,w.needsUpdate=!0;let E=x*4;for(let y=0;y<d;y++){let C=m[y],D=p[y],N=b[y],I=_*T*4*y;for(let P=0;P<C.count;P++){let U=P*E;f===!0&&(s.fromBufferAttribute(C,P),S[I+U+0]=s.x,S[I+U+1]=s.y,S[I+U+2]=s.z,S[I+U+3]=0),g===!0&&(s.fromBufferAttribute(D,P),S[I+U+4]=s.x,S[I+U+5]=s.y,S[I+U+6]=s.z,S[I+U+7]=0),v===!0&&(s.fromBufferAttribute(N,P),S[I+U+8]=s.x,S[I+U+9]=s.y,S[I+U+10]=s.z,S[I+U+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:w,size:new xe(_,T)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ky(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Hp=new dn,wp=new Ko(1,1),Gp=new zo,Wp=new Tl,qp=new Wo,Tp=[],Ep=[],Ap=new Float32Array(16),Cp=new Float32Array(9),Rp=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vc(i,e){let t=Ep[e];t===void 0&&(t=new Int32Array(e),Ep[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),Zt(t,n)}}function nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Cp.set(n),i.uniformMatrix3fv(this.addr,!1,Cp),Zt(t,n)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Ap.set(n),i.uniformMatrix4fv(this.addr,!1,Ap),Zt(t,n)}}function sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wp.compareFunction=pu,r=wp):r=Hp,t.setTexture2D(e||r,s)}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wp,s)}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qp,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gp,s)}function gv(i){switch(i){case 5126:return Jy;case 35664:return Qy;case 35665:return jy;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function _v(i,e){i.uniform1fv(this.addr,e)}function yv(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function vv(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function xv(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Mv(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bv(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sv(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wv(i,e){i.uniform1iv(this.addr,e)}function Tv(i,e){i.uniform2iv(this.addr,e)}function Ev(i,e){i.uniform3iv(this.addr,e)}function Av(i,e){i.uniform4iv(this.addr,e)}function Cv(i,e){i.uniform1uiv(this.addr,e)}function Rv(i,e){i.uniform2uiv(this.addr,e)}function Iv(i,e){i.uniform3uiv(this.addr,e)}function Pv(i,e){i.uniform4uiv(this.addr,e)}function Lv(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Hp,r[o])}function Dv(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wp,r[o])}function Uv(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qp,r[o])}function Nv(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gp,r[o])}function Fv(i){switch(i){case 5126:return _v;case 35664:return yv;case 35665:return vv;case 35666:return xv;case 35674:return Mv;case 35675:return bv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Ev;case 35669:case 35673:return Av;case 5125:return Cv;case 36294:return Rv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}var Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function Ip(i,e){i.seq.push(e),i.map[e.id]=e}function Ov(i,e,t){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),o=Cu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ip(t,c===void 0?new Ru(a,i,e):new Iu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Pu(a),Ip(t,d)),t=d}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ov(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Pp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bv=37297,kv=0;function zv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Lp=new ct;function Vv(i){yt._getMatrix(Lp,yt.workingColorSpace,i);let e=`mat3( ${Lp.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(e),a)}else return r}function Hv(i,e){let t=Vv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gv(i,e){let t;switch(e){case Vf:t="Linear";break;case Hf:t="Reinhard";break;case Gf:t="Cineon";break;case Wf:t="ACESFilmic";break;case Xf:t="AgX";break;case Yf:t="Neutral";break;case qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bc=new O;function Wv(){yt.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function Xv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ta(i){return i!==""}function Up(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace($v,Kv)}var Zv=new Map;function Kv(i,e){let t=dt[e];if(t===void 0){let n=Zv.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lu(t)}var Jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(i){return i.replace(Jv,Qv)}function Qv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function jv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_a?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zs:case Ks:e="ENVMAP_TYPE_CUBE";break;case ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(e="ENVMAP_MODE_REFRACTION"),e}function nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case zf:e="ENVMAP_BLENDING_ADD";break}return e}function ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jv(t),c=ex(t),u=tx(t),d=nx(t),h=ix(t),f=qv(t),g=Xv(r),v=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(m=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Hv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Lu(o),o=Up(o,t),o=Np(o,t),a=Lu(a),a=Up(a,t),a=Np(a,t),o=Fp(o),a=Fp(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+o,_=b+p+a,T=Pp(s,s.VERTEX_SHADER,x),S=Pp(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(S)||"",P=D.trim(),U=N.trim(),k=I.trim(),B=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,S);else{let Q=Dp(s,T,"vertex"),re=Dp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+Q+`
`+re)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||k==="")&&(H=!1);H&&(C.diagnostics={runnable:B,programLog:P,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(T),s.deleteShader(S),E=new Qr(s,v),M=Yv(s,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Bv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}var rx=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uu(e),t.set(e,n)),n}},Uu=class{constructor(e){this.id=rx++,this.code=e,this.usedTimes=0}};function ox(i,e,t,n,s,r,o){let a=new Or,l=new Du,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,C,D,N){let I=D.fog,P=N.geometry,U=M.isMeshStandardMaterial?D.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),B=k&&k.mapping===ya?k.image.height:null,H=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,re=Q!==void 0?Q.length:0,pe=0;P.morphAttributes.position!==void 0&&(pe=1),P.morphAttributes.normal!==void 0&&(pe=2),P.morphAttributes.color!==void 0&&(pe=3);let he,me,Ce,te;if(H){let xt=Si[H];he=xt.vertexShader,me=xt.fragmentShader}else he=M.vertexShader,me=M.fragmentShader,l.update(M),Ce=l.getVertexShaderID(M),te=l.getFragmentShaderID(M);let ie=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,Z=N.isBatchedMesh===!0,be=!!M.map,qe=!!M.matcap,F=!!k,le=!!M.aoMap,oe=!!M.lightMap,q=!!M.bumpMap,K=!!M.normalMap,ne=!!M.displacementMap,ue=!!M.emissiveMap,Se=!!M.metalnessMap,Ke=!!M.roughnessMap,Ne=M.anisotropy>0,L=M.clearcoat>0,A=M.dispersion>0,X=M.iridescence>0,se=M.sheen>0,de=M.transmission>0,ae=Ne&&!!M.anisotropyMap,Ge=L&&!!M.clearcoatMap,Me=L&&!!M.clearcoatNormalMap,Be=L&&!!M.clearcoatRoughnessMap,ke=X&&!!M.iridescenceMap,ge=X&&!!M.iridescenceThicknessMap,Le=se&&!!M.sheenColorMap,Qe=se&&!!M.sheenRoughnessMap,We=!!M.specularMap,Ae=!!M.specularColorMap,at=!!M.specularIntensityMap,z=de&&!!M.transmissionMap,ve=de&&!!M.thicknessMap,Te=!!M.gradientMap,Fe=!!M.alphaMap,_e=M.alphaTest>0,ce=!!M.alphaHash,ze=!!M.extensions,rt=Yi;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Ct={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:he,fragmentShader:me,defines:M.defines,customVertexShaderID:Ce,customFragmentShaderID:te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Z,batchingColor:Z&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:zs,alphaToCoverage:!!M.alphaToCoverage,map:be,matcap:qe,envMap:F,envMapMode:F&&k.mapping,envMapCubeUVHeight:B,aoMap:le,lightMap:oe,bumpMap:q,normalMap:K,displacementMap:h&&ne,emissiveMap:ue,normalMapObjectSpace:K&&M.normalMapType===jf,normalMapTangentSpace:K&&M.normalMapType===fu,metalnessMap:Se,roughnessMap:Ke,anisotropy:Ne,anisotropyMap:ae,clearcoat:L,clearcoatMap:Ge,clearcoatNormalMap:Me,clearcoatRoughnessMap:Be,dispersion:A,iridescence:X,iridescenceMap:ke,iridescenceThicknessMap:ge,sheen:se,sheenColorMap:Le,sheenRoughnessMap:Qe,specularMap:We,specularColorMap:Ae,specularIntensityMap:at,transmission:de,transmissionMap:z,thicknessMap:ve,gradientMap:Te,opaque:M.transparent===!1&&M.blending===Bs&&M.alphaToCoverage===!1,alphaMap:Fe,alphaTest:_e,alphaHash:ce,combine:M.combine,mapUv:be&&v(M.map.channel),aoMapUv:le&&v(M.aoMap.channel),lightMapUv:oe&&v(M.lightMap.channel),bumpMapUv:q&&v(M.bumpMap.channel),normalMapUv:K&&v(M.normalMap.channel),displacementMapUv:ne&&v(M.displacementMap.channel),emissiveMapUv:ue&&v(M.emissiveMap.channel),metalnessMapUv:Se&&v(M.metalnessMap.channel),roughnessMapUv:Ke&&v(M.roughnessMap.channel),anisotropyMapUv:ae&&v(M.anisotropyMap.channel),clearcoatMapUv:Ge&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Me&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&v(M.sheenRoughnessMap.channel),specularMapUv:We&&v(M.specularMap.channel),specularColorMapUv:Ae&&v(M.specularColorMap.channel),specularIntensityMapUv:at&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:ve&&v(M.thicknessMap.channel),alphaMapUv:Fe&&v(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(K||Ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(be||Fe),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:N.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:pe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:be&&M.map.isVideoTexture===!0&&yt.getTransfer(M.map.colorSpace)===At,decodeVideoTextureEmissive:ue&&M.emissiveMap.isVideoTexture===!0&&yt.getTransfer(M.emissiveMap.colorSpace)===At,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ht,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)y.push(C),y.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(y,M),x(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=g[M.type],C;if(y){let D=Si[y];C=hp.clone(D.uniforms)}else C=M.uniforms;return C}function T(M,y){let C;for(let D=0,N=u.length;D<N;D++){let I=u[D];if(I.cacheKey===y){C=I,++C.usedTimes;break}}return C===void 0&&(C=new sx(i,y,M,r),u.push(C)),C}function S(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function w(M){l.remove(M)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:E}}function ax(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,h,f,g,v,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),e++,p}function a(d,h,f,g,v,m){let p=o(d,h,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,h,f,g,v,m){let p=o(d,h,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||lx),n.length>1&&n.sort(h||Bp),s.length>1&&s.sort(h||Bp)}function u(){for(let d=e,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new kp,i.set(n,[o])):s>=r.length?(o=new kp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new it};break;case"SpotLight":t={position:new O,direction:new O,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new hx,t=ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new lt,o=new lt;function a(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,x=0,_=0,T=0,S=0,w=0;c.sort(fx);for(let M=0,y=c.length;M<y;M++){let C=c[M],D=C.color,N=C.intensity,I=C.distance,P=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*N,d+=D.g*N,h+=D.b*N;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],N);w++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,B=t.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=U,f++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(D).multiplyScalar(N),U.distance=I,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[v]=U;let k=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,k.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=k.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=P,_++}v++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(D).multiplyScalar(N),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let k=C.shadow,B=t.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=U,g++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(N),U.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==x||E.numSpotShadows!==_||E.numSpotMaps!==T||E.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,E.directionalLength=f,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=x,E.numSpotShadows=_,E.numSpotMaps=T,E.numLightProbes=w,n.version=dx++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function zp(i){let e=new px(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function mx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zp(i),e.set(s,[a])):r>=o.length?(a=new zp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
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
}`;function yx(i,e,t){let n=new zr,s=new xe,r=new xe,o=new Mt,a=new Nl({depthPacking:Qf}),l=new Fl,c={},u=t.maxTextureSize,d={[Oi]:Yt,[Yt]:Oi,[Ht]:Ht},h=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:gx,fragmentShader:_x}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let p=this.type;this.render=function(S,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Xi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==bi&&this.type===bi,I=p===bi&&this.type!==bi;for(let P=0,U=S.length;P<U;P++){let k=S[P],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let H=B.getFrameExtents();if(s.multiply(H),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,B.mapSize.y=r.y)),B.map===null||N===!0||I===!0){let re=this.type!==bi?{minFilter:Cn,magFilter:Cn}:{};B.map!==null&&B.map.dispose(),B.map=new xi(s.x,s.y,re),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Q=B.getViewportCount();for(let re=0;re<Q;re++){let pe=B.getViewport(re);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),D.viewport(o),B.updateMatrices(k,re),n=B.getFrustum(),_(w,E,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===bi&&b(B,E),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,C)};function b(S,w){let E=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xi(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,E,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,E,f,v,null)}function x(S,w,E,M){let y=null,C=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)y=C;else if(y=E.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let D=y.uuid,N=w.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let P=I[N];P===void 0&&(P=y.clone(),I[N]=P,w.addEventListener("dispose",T)),y=P}if(y.visible=w.visible,y.wireframe=w.wireframe,M===bi?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=E}return y}function _(S,w,E,M,y){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===bi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let N=e.update(S),I=S.material;if(Array.isArray(I)){let P=N.groups;for(let U=0,k=P.length;U<k;U++){let B=P[U],H=I[B.materialIndex];if(H&&H.visible){let Q=x(S,H,M,y);S.onBeforeShadow(i,S,w,E,N,Q,B),i.renderBufferDirect(E,null,N,Q,S,B),S.onAfterShadow(i,S,w,E,N,Q,B)}}}else if(I.visible){let P=x(S,I,M,y);S.onBeforeShadow(i,S,w,E,N,P,null),i.renderBufferDirect(E,null,N,P,S,null),S.onAfterShadow(i,S,w,E,N,P,null)}}let D=S.children;for(let N=0,I=D.length;N<I;N++)_(D[N],w,E,M,y)}function T(S){S.target.removeEventListener("dispose",T);for(let E in c){let M=c[E],y=S.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var vx={[ql]:Xl,[Yl]:Kl,[$l]:Jl,[ks]:Zl,[Xl]:ql,[Kl]:Yl,[Jl]:$l,[Zl]:ks};function xx(i,e){function t(){let z=!1,ve=new Mt,Te=null,Fe=new Mt(0,0,0,0);return{setMask:function(_e){Te!==_e&&!z&&(i.colorMask(_e,_e,_e,_e),Te=_e)},setLocked:function(_e){z=_e},setClear:function(_e,ce,ze,rt,Ct){Ct===!0&&(_e*=rt,ce*=rt,ze*=rt),ve.set(_e,ce,ze,rt),Fe.equals(ve)===!1&&(i.clearColor(_e,ce,ze,rt),Fe.copy(ve))},reset:function(){z=!1,Te=null,Fe.set(-1,0,0,0)}}}function n(){let z=!1,ve=!1,Te=null,Fe=null,_e=null;return{setReversed:function(ce){if(ve!==ce){let ze=e.get("EXT_clip_control");ce?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ve=ce;let rt=_e;_e=null,this.setClear(rt)}},getReversed:function(){return ve},setTest:function(ce){ce?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ce){Te!==ce&&!z&&(i.depthMask(ce),Te=ce)},setFunc:function(ce){if(ve&&(ce=vx[ce]),Fe!==ce){switch(ce){case ql:i.depthFunc(i.NEVER);break;case Xl:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case Kl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ce}},setLocked:function(ce){z=ce},setClear:function(ce){_e!==ce&&(ve&&(ce=1-ce),i.clearDepth(ce),_e=ce)},reset:function(){z=!1,Te=null,Fe=null,_e=null,ve=!1}}}function s(){let z=!1,ve=null,Te=null,Fe=null,_e=null,ce=null,ze=null,rt=null,Ct=null;return{setTest:function(xt){z||(xt?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(xt){ve!==xt&&!z&&(i.stencilMask(xt),ve=xt)},setFunc:function(xt,J,rn){(Te!==xt||Fe!==J||_e!==rn)&&(i.stencilFunc(xt,J,rn),Te=xt,Fe=J,_e=rn)},setOp:function(xt,J,rn){(ce!==xt||ze!==J||rt!==rn)&&(i.stencilOp(xt,J,rn),ce=xt,ze=J,rt=rn)},setLocked:function(xt){z=xt},setClear:function(xt){Ct!==xt&&(i.clearStencil(xt),Ct=xt)},reset:function(){z=!1,ve=null,Te=null,Fe=null,_e=null,ce=null,ze=null,rt=null,Ct=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,x=null,_=null,T=null,S=null,w=new it(0,0,0),E=0,M=!1,y=null,C=null,D=null,N=null,I=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=k>=2);let H=null,Q={},re=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),he=new Mt().fromArray(re),me=new Mt().fromArray(pe);function Ce(z,ve,Te,Fe){let _e=new Uint8Array(4),ce=i.createTexture();i.bindTexture(z,ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<Te;ze++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ve+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ce}let te={};te[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(ks),q(!1),K(tu),ie(i.CULL_FACE),le(Xi);function ie(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function we(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function De(z,ve){return d[z]!==ve?(i.bindFramebuffer(z,ve),d[z]=ve,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ve),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Z(z,ve){let Te=f,Fe=!1;if(z){Te=h.get(ve),Te===void 0&&(Te=[],h.set(ve,Te));let _e=z.textures;if(Te.length!==_e.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,ze=_e.length;ce<ze;ce++)Te[ce]=i.COLOR_ATTACHMENT0+ce;Te.length=_e.length,Fe=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Te)}function be(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let qe={[ds]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};qe[wf]=i.MIN,qe[Tf]=i.MAX;let F={[Ef]:i.ZERO,[Af]:i.ONE,[Cf]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function le(z,ve,Te,Fe,_e,ce,ze,rt,Ct,xt){if(z===Xi){v===!0&&(we(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),z!==Mf){if(z!==m||xt!==M){if((p!==ds||_!==ds)&&(i.blendEquation(i.FUNC_ADD),p=ds,_=ds),xt)switch(z){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,x=null,T=null,S=null,w.set(0,0,0),E=0,m=z,M=xt}return}_e=_e||ve,ce=ce||Te,ze=ze||Fe,(ve!==p||_e!==_)&&(i.blendEquationSeparate(qe[ve],qe[_e]),p=ve,_=_e),(Te!==b||Fe!==x||ce!==T||ze!==S)&&(i.blendFuncSeparate(F[Te],F[Fe],F[ce],F[ze]),b=Te,x=Fe,T=ce,S=ze),(rt.equals(w)===!1||Ct!==E)&&(i.blendColor(rt.r,rt.g,rt.b,Ct),w.copy(rt),E=Ct),m=z,M=!1}function oe(z,ve){z.side===Ht?we(i.CULL_FACE):ie(i.CULL_FACE);let Te=z.side===Yt;ve&&(Te=!Te),q(Te),z.blending===Bs&&z.transparent===!1?le(Xi):le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Fe=z.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ue(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function K(z){z!==yf?(ie(i.CULL_FACE),z!==C&&(z===tu?i.cullFace(i.BACK):z===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),C=z}function ne(z){z!==D&&(U&&i.lineWidth(z),D=z)}function ue(z,ve,Te){z?(ie(i.POLYGON_OFFSET_FILL),(N!==ve||I!==Te)&&(i.polygonOffset(ve,Te),N=ve,I=Te)):we(i.POLYGON_OFFSET_FILL)}function Se(z){z?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Ke(z){z===void 0&&(z=i.TEXTURE0+P-1),H!==z&&(i.activeTexture(z),H=z)}function Ne(z,ve,Te){Te===void 0&&(H===null?Te=i.TEXTURE0+P-1:Te=H);let Fe=Q[Te];Fe===void 0&&(Fe={type:void 0,texture:void 0},Q[Te]=Fe),(Fe.type!==z||Fe.texture!==ve)&&(H!==Te&&(i.activeTexture(Te),H=Te),i.bindTexture(z,ve||te[z]),Fe.type=z,Fe.texture=ve)}function L(){let z=Q[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(z){he.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),he.copy(z))}function Qe(z){me.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),me.copy(z))}function We(z,ve){let Te=c.get(ve);Te===void 0&&(Te=new WeakMap,c.set(ve,Te));let Fe=Te.get(z);Fe===void 0&&(Fe=i.getUniformBlockIndex(ve,z.name),Te.set(z,Fe))}function Ae(z,ve){let Fe=c.get(ve).get(z);l.get(ve)!==Fe&&(i.uniformBlockBinding(ve,Fe,z.__bindingPointIndex),l.set(ve,Fe))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},H=null,Q={},d={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,x=null,_=null,T=null,S=null,w=new it(0,0,0),E=0,M=!1,y=null,C=null,D=null,N=null,I=null,he.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:we,bindFramebuffer:De,drawBuffers:Z,useProgram:be,setBlending:le,setMaterial:oe,setFlipSided:q,setCullFace:K,setLineWidth:ne,setPolygonOffset:ue,setScissorTest:Se,activeTexture:Ke,bindTexture:Ne,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:X,texImage2D:ke,texImage3D:ge,updateUBOMapping:We,uniformBlockBinding:Ae,texStorage2D:Me,texStorage3D:Be,texSubImage2D:se,texSubImage3D:de,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ge,scissor:Le,viewport:Qe,reset:at}}function Mx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return f?new OffscreenCanvas(L,A):Ur("canvas")}function v(L,A,X){let se=1,de=Ne(L);if((de.width>X||de.height>X)&&(se=X/Math.max(de.width,de.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ae=Math.floor(se*de.width),Ge=Math.floor(se*de.height);d===void 0&&(d=g(ae,Ge));let Me=A?g(ae,Ge):d;return Me.width=ae,Me.height=Ge,Me.getContext("2d").drawImage(L,0,0,ae,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ae+"x"+Ge+")."),Me}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,A,X,se,de=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ae=A;if(A===i.RED&&(X===i.FLOAT&&(ae=i.R32F),X===i.HALF_FLOAT&&(ae=i.R16F),X===i.UNSIGNED_BYTE&&(ae=i.R8)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.R8UI),X===i.UNSIGNED_SHORT&&(ae=i.R16UI),X===i.UNSIGNED_INT&&(ae=i.R32UI),X===i.BYTE&&(ae=i.R8I),X===i.SHORT&&(ae=i.R16I),X===i.INT&&(ae=i.R32I)),A===i.RG&&(X===i.FLOAT&&(ae=i.RG32F),X===i.HALF_FLOAT&&(ae=i.RG16F),X===i.UNSIGNED_BYTE&&(ae=i.RG8)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RG8UI),X===i.UNSIGNED_SHORT&&(ae=i.RG16UI),X===i.UNSIGNED_INT&&(ae=i.RG32UI),X===i.BYTE&&(ae=i.RG8I),X===i.SHORT&&(ae=i.RG16I),X===i.INT&&(ae=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),X===i.UNSIGNED_INT&&(ae=i.RGB32UI),X===i.BYTE&&(ae=i.RGB8I),X===i.SHORT&&(ae=i.RGB16I),X===i.INT&&(ae=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),X===i.UNSIGNED_INT&&(ae=i.RGBA32UI),X===i.BYTE&&(ae=i.RGBA8I),X===i.SHORT&&(ae=i.RGBA16I),X===i.INT&&(ae=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),A===i.RGBA){let Ge=de?Bo:yt.getTransfer(se);X===i.FLOAT&&(ae=i.RGBA32F),X===i.HALF_FLOAT&&(ae=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ae=Ge===At?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(L,A){let X;return L?A===null||A===ms||A===$r?X=i.DEPTH24_STENCIL8:A===Qn?X=i.DEPTH32F_STENCIL8:A===Xr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ms||A===$r?X=i.DEPTH_COMPONENT24:A===Qn?X=i.DEPTH_COMPONENT32F:A===Xr&&(X=i.DEPTH_COMPONENT16),X}function T(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Cn&&L.minFilter!==On?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function S(L){let A=L.target;A.removeEventListener("dispose",S),E(A),A.isVideoTexture&&u.delete(A)}function w(L){let A=L.target;A.removeEventListener("dispose",w),y(A)}function E(L){let A=n.get(L);if(A.__webglInit===void 0)return;let X=L.source,se=h.get(X);if(se){let de=se[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&M(L),Object.keys(se).length===0&&h.delete(X)}n.remove(L)}function M(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let X=L.source,se=h.get(X);delete se[A.__cacheKey],o.memory.textures--}function y(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(A.__webglFramebuffer[se]))for(let de=0;de<A.__webglFramebuffer[se].length;de++)i.deleteFramebuffer(A.__webglFramebuffer[se][de]);else i.deleteFramebuffer(A.__webglFramebuffer[se]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[se])}else{if(Array.isArray(A.__webglFramebuffer))for(let se=0;se<A.__webglFramebuffer.length;se++)i.deleteFramebuffer(A.__webglFramebuffer[se]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let se=0;se<A.__webglColorRenderbuffer.length;se++)A.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[se]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=L.textures;for(let se=0,de=X.length;se<de;se++){let ae=n.get(X[se]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(X[se])}n.remove(L)}let C=0;function D(){C=0}function N(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function I(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function P(L,A){let X=n.get(L);if(L.isVideoTexture&&Se(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let se=L.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(X,L,A);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function U(L,A){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){te(X,L,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function k(L,A){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){te(X,L,A);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function B(L,A){let X=n.get(L);if(L.version>0&&X.__version!==L.version){ie(X,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let H={[vl]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},Q={[Cn]:i.NEAREST,[Zf]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},re={[ep]:i.NEVER,[op]:i.ALWAYS,[tp]:i.LESS,[pu]:i.LEQUAL,[np]:i.EQUAL,[rp]:i.GEQUAL,[ip]:i.GREATER,[sp]:i.NOTEQUAL};function pe(L,A){if(A.type===Qn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===On||A.magFilter===ec||A.magFilter===va||A.magFilter===ps||A.minFilter===On||A.minFilter===ec||A.minFilter===va||A.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,H[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,H[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,H[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Q[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Q[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,re[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Cn||A.minFilter!==va&&A.minFilter!==ps||A.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function he(L,A){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",S));let se=A.source,de=h.get(se);de===void 0&&(de={},h.set(se,de));let ae=I(A);if(ae!==L.__cacheKey){de[ae]===void 0&&(de[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),de[ae].usedTimes++;let Ge=de[L.__cacheKey];Ge!==void 0&&(de[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&M(A)),L.__cacheKey=ae,L.__webglTexture=de[ae].texture}return X}function me(L,A,X){return Math.floor(Math.floor(L/X)/A)}function Ce(L,A,X,se){let ae=L.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,se,A.data);else{ae.sort((ge,Le)=>ge.start-Le.start);let Ge=0;for(let ge=1;ge<ae.length;ge++){let Le=ae[Ge],Qe=ae[ge],We=Le.start+Le.count,Ae=me(Qe.start,A.width,4),at=me(Le.start,A.width,4);Qe.start<=We+1&&Ae===at&&me(Qe.start+Qe.count-1,A.width,4)===Ae?Le.count=Math.max(Le.count,Qe.start+Qe.count-Le.start):(++Ge,ae[Ge]=Qe)}ae.length=Ge+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ge=0,Le=ae.length;ge<Le;ge++){let Qe=ae[ge],We=Math.floor(Qe.start/4),Ae=Math.ceil(Qe.count/4),at=We%A.width,z=Math.floor(We/A.width),ve=Ae,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,at,z,ve,Te,X,se,A.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function te(L,A,X){let se=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(se=i.TEXTURE_3D);let de=he(L,A),ae=A.source;t.bindTexture(se,L.__webglTexture,i.TEXTURE0+X);let Ge=n.get(ae);if(ae.version!==Ge.__version||de===!0){t.activeTexture(i.TEXTURE0+X);let Me=yt.getPrimaries(yt.workingColorSpace),Be=A.colorSpace===$i?null:yt.getPrimaries(A.colorSpace),ke=A.colorSpace===$i||Me===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ge=v(A.image,!1,s.maxTextureSize);ge=Ke(A,ge);let Le=r.convert(A.format,A.colorSpace),Qe=r.convert(A.type),We=x(A.internalFormat,Le,Qe,A.colorSpace,A.isVideoTexture);pe(se,A);let Ae,at=A.mipmaps,z=A.isVideoTexture!==!0,ve=Ge.__version===void 0||de===!0,Te=ae.dataReady,Fe=T(A,ge);if(A.isDepthTexture)We=_(A.format===Zr,A.type),ve&&(z?t.texStorage2D(i.TEXTURE_2D,1,We,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,We,ge.width,ge.height,0,Le,Qe,null));else if(A.isDataTexture)if(at.length>0){z&&ve&&t.texStorage2D(i.TEXTURE_2D,Fe,We,at[0].width,at[0].height);for(let _e=0,ce=at.length;_e<ce;_e++)Ae=at[_e],z?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Le,Qe,Ae.data):t.texImage2D(i.TEXTURE_2D,_e,We,Ae.width,Ae.height,0,Le,Qe,Ae.data);A.generateMipmaps=!1}else z?(ve&&t.texStorage2D(i.TEXTURE_2D,Fe,We,ge.width,ge.height),Te&&Ce(A,ge,Le,Qe)):t.texImage2D(i.TEXTURE_2D,0,We,ge.width,ge.height,0,Le,Qe,ge.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,We,at[0].width,at[0].height,ge.depth);for(let _e=0,ce=at.length;_e<ce;_e++)if(Ae=at[_e],A.format!==Gn)if(Le!==null)if(z){if(Te)if(A.layerUpdates.size>0){let ze=bu(Ae.width,Ae.height,A.format,A.type);for(let rt of A.layerUpdates){let Ct=Ae.data.subarray(rt*ze/Ae.data.BYTES_PER_ELEMENT,(rt+1)*ze/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,rt,Ae.width,Ae.height,1,Le,Ct)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ae.width,Ae.height,ge.depth,Le,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,We,Ae.width,Ae.height,ge.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ae.width,Ae.height,ge.depth,Le,Qe,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,We,Ae.width,Ae.height,ge.depth,0,Le,Qe,Ae.data)}else{z&&ve&&t.texStorage2D(i.TEXTURE_2D,Fe,We,at[0].width,at[0].height);for(let _e=0,ce=at.length;_e<ce;_e++)Ae=at[_e],A.format!==Gn?Le!==null?z?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Le,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,We,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Le,Qe,Ae.data):t.texImage2D(i.TEXTURE_2D,_e,We,Ae.width,Ae.height,0,Le,Qe,Ae.data)}else if(A.isDataArrayTexture)if(z){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,We,ge.width,ge.height,ge.depth),Te)if(A.layerUpdates.size>0){let _e=bu(ge.width,ge.height,A.format,A.type);for(let ce of A.layerUpdates){let ze=ge.data.subarray(ce*_e/ge.data.BYTES_PER_ELEMENT,(ce+1)*_e/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,ge.width,ge.height,1,Le,Qe,ze)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Le,Qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,ge.width,ge.height,ge.depth,0,Le,Qe,ge.data);else if(A.isData3DTexture)z?(ve&&t.texStorage3D(i.TEXTURE_3D,Fe,We,ge.width,ge.height,ge.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Le,Qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,We,ge.width,ge.height,ge.depth,0,Le,Qe,ge.data);else if(A.isFramebufferTexture){if(ve)if(z)t.texStorage2D(i.TEXTURE_2D,Fe,We,ge.width,ge.height);else{let _e=ge.width,ce=ge.height;for(let ze=0;ze<Fe;ze++)t.texImage2D(i.TEXTURE_2D,ze,We,_e,ce,0,Le,Qe,null),_e>>=1,ce>>=1}}else if(at.length>0){if(z&&ve){let _e=Ne(at[0]);t.texStorage2D(i.TEXTURE_2D,Fe,We,_e.width,_e.height)}for(let _e=0,ce=at.length;_e<ce;_e++)Ae=at[_e],z?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Le,Qe,Ae):t.texImage2D(i.TEXTURE_2D,_e,We,Le,Qe,Ae);A.generateMipmaps=!1}else if(z){if(ve){let _e=Ne(ge);t.texStorage2D(i.TEXTURE_2D,Fe,We,_e.width,_e.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,We,Le,Qe,ge);m(A)&&p(se),Ge.__version=ae.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ie(L,A,X){if(A.image.length!==6)return;let se=he(L,A),de=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let ae=n.get(de);if(de.version!==ae.__version||se===!0){t.activeTexture(i.TEXTURE0+X);let Ge=yt.getPrimaries(yt.workingColorSpace),Me=A.colorSpace===$i?null:yt.getPrimaries(A.colorSpace),Be=A.colorSpace===$i||Ge===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ke=A.isCompressedTexture||A.image[0].isCompressedTexture,ge=A.image[0]&&A.image[0].isDataTexture,Le=[];for(let ce=0;ce<6;ce++)!ke&&!ge?Le[ce]=v(A.image[ce],!0,s.maxCubemapSize):Le[ce]=ge?A.image[ce].image:A.image[ce],Le[ce]=Ke(A,Le[ce]);let Qe=Le[0],We=r.convert(A.format,A.colorSpace),Ae=r.convert(A.type),at=x(A.internalFormat,We,Ae,A.colorSpace),z=A.isVideoTexture!==!0,ve=ae.__version===void 0||se===!0,Te=de.dataReady,Fe=T(A,Qe);pe(i.TEXTURE_CUBE_MAP,A);let _e;if(ke){z&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,at,Qe.width,Qe.height);for(let ce=0;ce<6;ce++){_e=Le[ce].mipmaps;for(let ze=0;ze<_e.length;ze++){let rt=_e[ze];A.format!==Gn?We!==null?z?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,rt.width,rt.height,We,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,at,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,rt.width,rt.height,We,Ae,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,at,rt.width,rt.height,0,We,Ae,rt.data)}}}else{if(_e=A.mipmaps,z&&ve){_e.length>0&&Fe++;let ce=Ne(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,at,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(ge){z?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Le[ce].width,Le[ce].height,We,Ae,Le[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,at,Le[ce].width,Le[ce].height,0,We,Ae,Le[ce].data);for(let ze=0;ze<_e.length;ze++){let Ct=_e[ze].image[ce].image;z?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,Ct.width,Ct.height,We,Ae,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,at,Ct.width,Ct.height,0,We,Ae,Ct.data)}}else{z?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,We,Ae,Le[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,at,We,Ae,Le[ce]);for(let ze=0;ze<_e.length;ze++){let rt=_e[ze];z?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,We,Ae,rt.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,at,We,Ae,rt.image[ce])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),ae.__version=de.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function we(L,A,X,se,de,ae){let Ge=r.convert(X.format,X.colorSpace),Me=r.convert(X.type),Be=x(X.internalFormat,Ge,Me,X.colorSpace),ke=n.get(A),ge=n.get(X);if(ge.__renderTarget=A,!ke.__hasExternalTextures){let Le=Math.max(1,A.width>>ae),Qe=Math.max(1,A.height>>ae);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ae,Be,Le,Qe,A.depth,0,Ge,Me,null):t.texImage2D(de,ae,Be,Le,Qe,0,Ge,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,de,ge.__webglTexture,0,ne(A)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,de,ge.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(L,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let se=A.depthTexture,de=se&&se.isDepthTexture?se.type:null,ae=_(A.stencilBuffer,de),Ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=ne(A);ue(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,ae,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,L)}else{let se=A.textures;for(let de=0;de<se.length;de++){let ae=se[de],Ge=r.convert(ae.format,ae.colorSpace),Me=r.convert(ae.type),Be=x(ae.internalFormat,Ge,Me,ae.colorSpace),ke=ne(A);X&&ue(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Be,A.width,A.height):ue(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Be,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Be,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(A.depthTexture);se.__renderTarget=A,(!se.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let de=se.__webglTexture,ae=ne(A);if(A.depthTexture.format===Lr)ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(A.depthTexture.format===Zr)ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function be(L){let A=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let se=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),se){let de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,se.removeEventListener("dispose",de)};se.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=se}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let se=L.texture.mipmaps;se&&se.length>0?Z(A.__webglFramebuffer[0],L):Z(A.__webglFramebuffer,L)}else if(X){A.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[se]),A.__webglDepthbuffer[se]===void 0)A.__webglDepthbuffer[se]=i.createRenderbuffer(),De(A.__webglDepthbuffer[se],L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ae)}}else{let se=L.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),De(A.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(L,A,X){let se=n.get(L);A!==void 0&&we(se.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&be(L)}function F(L){let A=L.texture,X=n.get(L),se=n.get(A);L.addEventListener("dispose",w);let de=L.textures,ae=L.isWebGLCubeRenderTarget===!0,Ge=de.length>1;if(Ge||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=A.version,o.memory.textures++),ae){X.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[Me]=[];for(let Be=0;Be<A.mipmaps.length;Be++)X.__webglFramebuffer[Me][Be]=i.createFramebuffer()}else X.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Me=0;Me<A.mipmaps.length;Me++)X.__webglFramebuffer[Me]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let Me=0,Be=de.length;Me<Be;Me++){let ke=n.get(de[Me]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ue(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Me=0;Me<de.length;Me++){let Be=de[Me];X.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Me]);let ke=r.convert(Be.format,Be.colorSpace),ge=r.convert(Be.type),Le=x(Be.internalFormat,ke,ge,Be.colorSpace,L.isXRRenderTarget===!0),Qe=ne(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Le,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,X.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),De(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),pe(i.TEXTURE_CUBE_MAP,A);for(let Me=0;Me<6;Me++)if(A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)we(X.__webglFramebuffer[Me][Be],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Be);else we(X.__webglFramebuffer[Me],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Me=0,Be=de.length;Me<Be;Me++){let ke=de[Me],ge=n.get(ke),Le=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,ge.__webglTexture),pe(Le,ke),we(X.__webglFramebuffer,L,ke,i.COLOR_ATTACHMENT0+Me,Le,0),m(ke)&&p(Le)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Me=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,se.__webglTexture),pe(Me,A),A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)we(X.__webglFramebuffer[Be],L,A,i.COLOR_ATTACHMENT0,Me,Be);else we(X.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,Me,0);m(A)&&p(Me),t.unbindTexture()}L.depthBuffer&&be(L)}function le(L){let A=L.textures;for(let X=0,se=A.length;X<se;X++){let de=A[X];if(m(de)){let ae=b(L),Ge=n.get(de).__webglTexture;t.bindTexture(ae,Ge),p(ae),t.unbindTexture()}}}let oe=[],q=[];function K(L){if(L.samples>0){if(ue(L)===!1){let A=L.textures,X=L.width,se=L.height,de=i.COLOR_BUFFER_BIT,ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(L),Me=A.length>1;if(Me)for(let ke=0;ke<A.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let Be=L.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let ke=0;ke<A.length;ke++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[ke]);let ge=n.get(A[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,X,se,0,0,X,se,de,i.NEAREST),l===!0&&(oe.length=0,q.length=0,oe.push(i.COLOR_ATTACHMENT0+ke),L.depthBuffer&&L.resolveDepthBuffer===!1&&(oe.push(ae),q.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let ke=0;ke<A.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[ke]);let ge=n.get(A[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ne(L){return Math.min(s.maxSamples,L.samples)}function ue(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Se(L){let A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Ke(L,A){let X=L.colorSpace,se=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==zs&&X!==$i&&(yt.getTransfer(X)===At?(se!==Gn||de!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=qe,this.setupRenderTarget=F,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ue}function bx(i,e){function t(n,s=$i){let r,o=yt.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Gn)return i.RGBA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Zr)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===xa||n===Ma||n===ba||n===Sa)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mc||n===gc||n===_c||n===yc||n===vc||n===xc||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Ic||n===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===Uc||n===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:Sx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends Bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Nu,p={},b=t.getContextAttributes(),x=null,_=null,T=[],S=[],w=new xe,E=null,M=new an;M.viewport=new Mt;let y=new an;y.viewport=new Mt;let C=[M,y],D=new Wl,N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ie=T[te];return ie===void 0&&(ie=new Br,T[te]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(te){let ie=T[te];return ie===void 0&&(ie=new Br,T[te]=ie),ie.getGripSpace()},this.getHand=function(te){let ie=T[te];return ie===void 0&&(ie=new Br,T[te]=ie),ie.getHandSpace()};function P(te){let ie=S.indexOf(te.inputSource);if(ie===-1)return;let we=T[ie];we!==void 0&&(we.update(te.inputSource,te.frame,c||o),we.dispatchEvent({type:te.type,data:te.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let te=0;te<T.length;te++){let ie=S[te];ie!==null&&(S[te]=null,T[te].disconnect(ie))}N=null,I=null,m.reset();for(let te in p)delete p[te];e.setRenderTarget(x),f=null,h=null,d=null,s=null,_=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,De=null,Z=null;b.depth&&(Z=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?Zr:Lr,De=b.stencil?$r:ms);let be={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(be),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new xi(h.textureWidth,h.textureHeight,{format:Gn,type:ui,depthTexture:new Ko(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new xi(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(te){for(let ie=0;ie<te.removed.length;ie++){let we=te.removed[ie],De=S.indexOf(we);De>=0&&(S[De]=null,T[De].disconnect(we))}for(let ie=0;ie<te.added.length;ie++){let we=te.added[ie],De=S.indexOf(we);if(De===-1){for(let be=0;be<T.length;be++)if(be>=S.length){S.push(we),De=be;break}else if(S[be]===null){S[be]=we,De=be;break}if(De===-1)break}let Z=T[De];Z&&Z.connect(we)}}let B=new O,H=new O;function Q(te,ie,we){B.setFromMatrixPosition(ie.matrixWorld),H.setFromMatrixPosition(we.matrixWorld);let De=B.distanceTo(H),Z=ie.projectionMatrix.elements,be=we.projectionMatrix.elements,qe=Z[14]/(Z[10]-1),F=Z[14]/(Z[10]+1),le=(Z[9]+1)/Z[5],oe=(Z[9]-1)/Z[5],q=(Z[8]-1)/Z[0],K=(be[8]+1)/be[0],ne=qe*q,ue=qe*K,Se=De/(-q+K),Ke=Se*-q;if(ie.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ke),te.translateZ(Se),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Z[10]===-1)te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ne=qe+Se,L=F+Se,A=ne-Ke,X=ue+(De-Ke),se=le*F/L*Ne,de=oe*F/L*Ne;te.projectionMatrix.makePerspective(A,X,se,de,Ne,L),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function re(te,ie){ie===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ie.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ie=te.near,we=te.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(we=m.depthFar)),D.near=y.near=M.near=ie,D.far=y.far=M.far=we,(N!==D.near||I!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,I=D.far),D.layers.mask=te.layers.mask|6,M.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let De=te.parent,Z=D.cameras;re(D,De);for(let be=0;be<Z.length;be++)re(Z[be],De);Z.length===2?Q(D,M,y):D.projectionMatrix.copy(M.projectionMatrix),pe(te,D,De)};function pe(te,ie,we){we===null?te.matrix.copy(ie.matrixWorld):(te.matrix.copy(we.matrixWorld),te.matrix.invert(),te.matrix.multiply(ie.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Dr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(te){return p[te]};let he=null;function me(te,ie){if(u=ie.getViewerPose(c||o),g=ie,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let De=!1;we.length!==D.cameras.length&&(D.cameras.length=0,De=!0);for(let F=0;F<we.length;F++){let le=we[F],oe=null;if(f!==null)oe=f.getViewport(le);else{let K=d.getViewSubImage(h,le);oe=K.viewport,F===0&&(e.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(_))}let q=C[F];q===void 0&&(q=new an,q.layers.enable(F),q.viewport=new Mt,C[F]=q),q.matrix.fromArray(le.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(le.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(oe.x,oe.y,oe.width,oe.height),F===0&&(D.matrix.copy(q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),De===!0&&D.cameras.push(q)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let F=d.getDepthInformation(we[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(Z&&Z.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let F=0;F<we.length;F++){let le=we[F].camera;if(le){let oe=p[le];oe||(oe=new Jo,p[le]=oe);let q=d.getCameraImage(le);oe.sourceTexture=q}}}}for(let we=0;we<T.length;we++){let De=S[we],Z=T[we];De!==null&&Z!==void 0&&Z.update(De,ie,c||o)}he&&he(te,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Ce=new Vp;Ce.setAnimationLoop(me),this.setAnimationLoop=function(te){he=te},this.dispose=function(){}}},js=new Bn,Tx=new lt;function Ex(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,_=b.envMapRotation;x&&(m.envMap.value=x,js.copy(_),js.x*=-1,js.y*=-1,js.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(js)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ax(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let _=x.program;n.uniformBlockBinding(b,_)}function c(b,x){let _=s[b.id];_===void 0&&(g(b),_=u(b),s[b.id]=_,b.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(b,T);let S=e.render.frame;r[b.id]!==S&&(h(b),r[b.id]=S)}function u(b){let x=d();b.__bindingPointIndex=x;let _=i.createBuffer(),T=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let x=s[b.id],_=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,w=_.length;S<w;S++){let E=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,y=E.length;M<y;M++){let C=E[M];if(f(C,S,M,T)===!0){let D=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],I=0;for(let P=0;P<N.length;P++){let U=N[P],k=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+I,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,I),I+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,x,_,T){let S=b.value,w=x+"_"+_;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let E=T[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return T[w]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(b){let x=b.uniforms,_=0,T=16;for(let w=0,E=x.length;w<E;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,C=M.length;y<C;y++){let D=M[y],N=Array.isArray(D.value)?D.value:[D.value];for(let I=0,P=N.length;I<P;I++){let U=N[I],k=v(U),B=_%T,H=B%k.boundary,Q=B+H;_+=H,Q!==0&&T-Q<k.storage&&(_+=T-Q),D.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=k.storage}}}let S=_%T;return S>0&&(_+=T-S),b.__size=_,b.__cache={},this}function v(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var zc=class{constructor(e={}){let{canvas:t=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Lt;let S=0,w=0,E=null,M=-1,y=null,C=new Mt,D=new Mt,N=null,I=new it(0),P=0,U=t.width,k=t.height,B=1,H=null,Q=null,re=new Mt(0,0,U,k),pe=new Mt(0,0,U,k),he=!1,me=new zr,Ce=!1,te=!1,ie=new lt,we=new O,De=new Mt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function qe(){return E===null?B:1}let F=n;function le(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){let G="webgl2";if(F=le(G,R),F===null)throw le(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let oe,q,K,ne,ue,Se,Ke,Ne,L,A,X,se,de,ae,Ge,Me,Be,ke,ge,Le,Qe,We,Ae,at;function z(){oe=new qy(F),oe.init(),We=new bx(F,oe),q=new By(F,oe,e,We),K=new xx(F,oe),q.reversedDepthBuffer&&h&&K.buffers.depth.setReversed(!0),ne=new $y(F),ue=new ax,Se=new Mx(F,oe,K,ue,q,We,ne),Ke=new zy(_),Ne=new Wy(_),L=new e1(F),Ae=new Fy(F,L),A=new Xy(F,L,ne,Ae),X=new Ky(F,A,L,ne),ge=new Zy(F,q,Se),Me=new ky(ue),se=new ox(_,Ke,Ne,oe,q,Ae,Me),de=new Ex(_,ue),ae=new cx,Ge=new mx(oe),ke=new Ny(_,Ke,Ne,K,X,f,l),Be=new yx(_,X,q),at=new Ax(F,ne,q,K),Le=new Oy(F,oe,ne),Qe=new Yy(F,oe,ne),ne.programs=se.programs,_.capabilities=q,_.extensions=oe,_.properties=ue,_.renderLists=ae,_.shadowMap=Be,_.state=K,_.info=ne}z();let ve=new Fu(_,F);this.xr=ve,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(U,k,!1))},this.getSize=function(R){return R.set(U,k)},this.setSize=function(R,G,j=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,k=G,t.width=Math.floor(R*B),t.height=Math.floor(G*B),j===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(U*B,k*B).floor()},this.setDrawingBufferSize=function(R,G,j){U=R,k=G,B=j,t.width=Math.floor(R*j),t.height=Math.floor(G*j),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(re)},this.setViewport=function(R,G,j,ee){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,G,j,ee),K.viewport(C.copy(re).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(pe)},this.setScissor=function(R,G,j,ee){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,G,j,ee),K.scissor(D.copy(pe).multiplyScalar(B).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){K.setScissorTest(he=R)},this.setOpaqueSort=function(R){H=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,j=!0){let ee=0;if(R){let W=!1;if(E!==null){let ye=E.texture.format;W=ye===ac||ye===oc||ye===rc}if(W){let ye=E.texture.type,Pe=ye===ui||ye===ms||ye===Xr||ye===$r||ye===nc||ye===ic,Oe=ke.getClearColor(),Ue=ke.getClearAlpha(),Je=Oe.r,et=Oe.g,$e=Oe.b;Pe?(g[0]=Je,g[1]=et,g[2]=$e,g[3]=Ue,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Je,v[1]=et,v[2]=$e,v[3]=Ue,F.clearBufferiv(F.COLOR,0,v))}else ee|=F.COLOR_BUFFER_BIT}G&&(ee|=F.DEPTH_BUFFER_BIT),j&&(ee|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ke.dispose(),ae.dispose(),Ge.dispose(),ue.dispose(),Ke.dispose(),Ne.dispose(),X.dispose(),Ae.dispose(),at.dispose(),se.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",rn),ve.removeEventListener("sessionend",En),Xn.stop()};function Te(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=ne.autoReset,G=Be.enabled,j=Be.autoUpdate,ee=Be.needsUpdate,W=Be.type;z(),ne.autoReset=R,Be.enabled=G,Be.autoUpdate=j,Be.needsUpdate=ee,Be.type=W}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let G=R.target;G.removeEventListener("dispose",ce),ze(G)}function ze(R){rt(R),ue.remove(R)}function rt(R){let G=ue.get(R).programs;G!==void 0&&(G.forEach(function(j){se.releaseProgram(j)}),R.isShaderMaterial&&se.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,ee,W,ye){G===null&&(G=Z);let Pe=W.isMesh&&W.matrixWorld.determinant()<0,Oe=Ye(R,G,j,ee,W);K.setMaterial(ee,Pe);let Ue=j.index,Je=1;if(ee.wireframe===!0){if(Ue=A.getWireframeAttribute(j),Ue===void 0)return;Je=2}let et=j.drawRange,$e=j.attributes.position,ft=et.start*Je,ot=(et.start+et.count)*Je;ye!==null&&(ft=Math.max(ft,ye.start*Je),ot=Math.min(ot,(ye.start+ye.count)*Je)),Ue!==null?(ft=Math.max(ft,0),ot=Math.min(ot,Ue.count)):$e!=null&&(ft=Math.max(ft,0),ot=Math.min(ot,$e.count));let V=ot-ft;if(V<0||V===1/0)return;Ae.setup(W,ee,Oe,j,Ue);let $,Y=Le;if(Ue!==null&&($=L.get(Ue),Y=Qe,Y.setIndex($)),W.isMesh)ee.wireframe===!0?(K.setLineWidth(ee.wireframeLinewidth*qe()),Y.setMode(F.LINES)):Y.setMode(F.TRIANGLES);else if(W.isLine){let fe=ee.linewidth;fe===void 0&&(fe=1),K.setLineWidth(fe*qe()),W.isLineSegments?Y.setMode(F.LINES):W.isLineLoop?Y.setMode(F.LINE_LOOP):Y.setMode(F.LINE_STRIP)}else W.isPoints?Y.setMode(F.POINTS):W.isSprite&&Y.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Y.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Y.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let fe=W._multiDrawStarts,Re=W._multiDrawCounts,Ve=W._multiDrawCount,Vt=Ue?L.get(Ue).bytesPerElement:1,jn=ue.get(ee).currentProgram.getUniforms();for(let Un=0;Un<Ve;Un++)jn.setValue(F,"_gl_DrawID",Un),Y.render(fe[Un]/Vt,Re[Un])}else if(W.isInstancedMesh)Y.renderInstances(ft,V,W.count);else if(j.isInstancedBufferGeometry){let fe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Re=Math.min(j.instanceCount,fe);Y.renderInstances(ft,V,Re)}else Y.render(ft,V)};function Ct(R,G,j){R.transparent===!0&&R.side===Ht&&R.forceSinglePass===!1?(R.side=Yt,R.needsUpdate=!0,on(R,G,j),R.side=Oi,R.needsUpdate=!0,on(R,G,j),R.side=Ht):on(R,G,j)}this.compile=function(R,G,j=null){j===null&&(j=R),p=Ge.get(j),p.init(G),x.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==j&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let ee=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let Oe=ye[Pe];Ct(Oe,j,W),ee.add(Oe)}else Ct(ye,j,W),ee.add(ye)}),p=x.pop(),ee},this.compileAsync=function(R,G,j=null){let ee=this.compile(R,G,j);return new Promise(W=>{function ye(){if(ee.forEach(function(Pe){ue.get(Pe).currentProgram.isReady()&&ee.delete(Pe)}),ee.size===0){W(R);return}setTimeout(ye,10)}oe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let xt=null;function J(R){xt&&xt(R)}function rn(){Xn.stop()}function En(){Xn.start()}let Xn=new Vp;Xn.setAnimationLoop(J),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(R){xt=R,ve.setAnimationLoop(R),R===null?Xn.stop():Xn.start()},ve.addEventListener("sessionstart",rn),ve.addEventListener("sessionend",En),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(G),G=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,G,E),p=Ge.get(R,x.length),p.init(G),x.push(p),ie.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),me.setFromProjectionMatrix(ie,si,G.reversedDepth),te=this.localClippingEnabled,Ce=Me.init(this.clippingPlanes,te),m=ae.get(R,b.length),m.init(),b.push(m),ve.enabled===!0&&ve.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&Ee(ye,G,-1/0,_.sortObjects)}Ee(R,G,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(H,Q),be=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,be&&ke.addToRenderList(m,R),this.info.render.frame++,Ce===!0&&Me.beginShadows();let j=p.state.shadowsArray;Be.render(j,R,G),Ce===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){let ye=G.cameras;if(W.length>0)for(let Pe=0,Oe=ye.length;Pe<Oe;Pe++){let Ue=ye[Pe];zt(ee,W,R,Ue)}be&&ke.render(R);for(let Pe=0,Oe=ye.length;Pe<Oe;Pe++){let Ue=ye[Pe];ss(m,R,Ue,Ue.viewport)}}else W.length>0&&zt(ee,W,R,G),be&&ke.render(R),ss(m,R,G);E!==null&&w===0&&(Se.updateMultisampleRenderTarget(E),Se.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,G),Ae.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],Ce===!0&&Me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ee(R,G,j,ee){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||me.intersectsSprite(R)){ee&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);let Pe=X.update(R),Oe=R.material;Oe.visible&&m.push(R,Pe,Oe,j,De.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||me.intersectsObject(R))){let Pe=X.update(R),Oe=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),De.copy(Pe.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(Oe)){let Ue=Pe.groups;for(let Je=0,et=Ue.length;Je<et;Je++){let $e=Ue[Je],ft=Oe[$e.materialIndex];ft&&ft.visible&&m.push(R,Pe,ft,j,De.z,$e)}}else Oe.visible&&m.push(R,Pe,Oe,j,De.z,null)}}let ye=R.children;for(let Pe=0,Oe=ye.length;Pe<Oe;Pe++)Ee(ye[Pe],G,j,ee)}function ss(R,G,j,ee){let W=R.opaque,ye=R.transmissive,Pe=R.transparent;p.setupLightsView(j),Ce===!0&&Me.setGlobalState(_.clippingPlanes,j),ee&&K.viewport(C.copy(ee)),W.length>0&&yn(W,G,j),ye.length>0&&yn(ye,G,j),Pe.length>0&&yn(Pe,G,j),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function zt(R,G,j,ee){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new xi(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Yr:ui,minFilter:ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ee.id],Pe=ee.viewport||C;ye.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);let Oe=_.getRenderTarget(),Ue=_.getActiveCubeFace(),Je=_.getActiveMipmapLevel();_.setRenderTarget(ye),_.getClearColor(I),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),be&&ke.render(j);let et=_.toneMapping;_.toneMapping=Yi;let $e=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Ce===!0&&Me.setGlobalState(_.clippingPlanes,ee),yn(R,j,ee),Se.updateMultisampleRenderTarget(ye),Se.updateRenderTargetMipmap(ye),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let ot=0,V=G.length;ot<V;ot++){let $=G[ot],Y=$.object,fe=$.geometry,Re=$.material,Ve=$.group;if(Re.side===Ht&&Y.layers.test(ee.layers)){let Vt=Re.side;Re.side=Yt,Re.needsUpdate=!0,Oa(Y,j,ee,fe,Re,Ve),Re.side=Vt,Re.needsUpdate=!0,ft=!0}}ft===!0&&(Se.updateMultisampleRenderTarget(ye),Se.updateRenderTargetMipmap(ye))}_.setRenderTarget(Oe,Ue,Je),_.setClearColor(I,P),$e!==void 0&&(ee.viewport=$e),_.toneMapping=et}function yn(R,G,j){let ee=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ye=R.length;W<ye;W++){let Pe=R[W],Oe=Pe.object,Ue=Pe.geometry,Je=Pe.group,et=Pe.material;et.allowOverride===!0&&ee!==null&&(et=ee),Oe.layers.test(j.layers)&&Oa(Oe,G,j,Ue,et,Je)}}function Oa(R,G,j,ee,W,ye){R.onBeforeRender(_,G,j,ee,W,ye),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(_,G,j,ee,R,ye),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=Yt,W.needsUpdate=!0,_.renderBufferDirect(j,G,ee,W,R,ye),W.side=Oi,W.needsUpdate=!0,_.renderBufferDirect(j,G,ee,W,R,ye),W.side=Ht):_.renderBufferDirect(j,G,ee,W,R,ye),R.onAfterRender(_,G,j,ee,W,ye)}function on(R,G,j){G.isScene!==!0&&(G=Z);let ee=ue.get(R),W=p.state.lights,ye=p.state.shadowsArray,Pe=W.state.version,Oe=se.getParameters(R,W.state,ye,G,j),Ue=se.getProgramCacheKey(Oe),Je=ee.programs;ee.environment=R.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(R.isMeshStandardMaterial?Ne:Ke).get(R.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",ce),Je=new Map,ee.programs=Je);let et=Je.get(Ue);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Pe)return xo(R,Oe),et}else Oe.uniforms=se.getUniforms(R),R.onBeforeCompile(Oe,_),et=se.acquireProgram(Oe,Ue),Je.set(Ue,et),ee.uniforms=Oe.uniforms;let $e=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($e.clippingPlanes=Me.uniform),xo(R,Oe),ee.needsLights=Ba(R),ee.lightsStateVersion=Pe,ee.needsLights&&($e.ambientLightColor.value=W.state.ambient,$e.lightProbe.value=W.state.probe,$e.directionalLights.value=W.state.directional,$e.directionalLightShadows.value=W.state.directionalShadow,$e.spotLights.value=W.state.spot,$e.spotLightShadows.value=W.state.spotShadow,$e.rectAreaLights.value=W.state.rectArea,$e.ltc_1.value=W.state.rectAreaLTC1,$e.ltc_2.value=W.state.rectAreaLTC2,$e.pointLights.value=W.state.point,$e.pointLightShadows.value=W.state.pointShadow,$e.hemisphereLights.value=W.state.hemi,$e.directionalShadowMap.value=W.state.directionalShadowMap,$e.directionalShadowMatrix.value=W.state.directionalShadowMatrix,$e.spotShadowMap.value=W.state.spotShadowMap,$e.spotLightMatrix.value=W.state.spotLightMatrix,$e.spotLightMap.value=W.state.spotLightMap,$e.pointShadowMap.value=W.state.pointShadowMap,$e.pointShadowMatrix.value=W.state.pointShadowMatrix),ee.currentProgram=et,ee.uniformsList=null,et}function vo(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Qr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function xo(R,G){let j=ue.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Ye(R,G,j,ee,W){G.isScene!==!0&&(G=Z),Se.resetTextureUnits();let ye=G.fog,Pe=ee.isMeshStandardMaterial?G.environment:null,Oe=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:zs,Ue=(ee.isMeshStandardMaterial?Ne:Ke).get(ee.envMap||Pe),Je=ee.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,et=!!j.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),$e=!!j.morphAttributes.position,ft=!!j.morphAttributes.normal,ot=!!j.morphAttributes.color,V=Yi;ee.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(V=_.toneMapping);let $=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Y=$!==void 0?$.length:0,fe=ue.get(ee),Re=p.state.lights;if(Ce===!0&&(te===!0||R!==y)){let vn=R===y&&ee.id===M;Me.setState(ee,R,vn)}let Ve=!1;ee.version===fe.__version?(fe.needsLights&&fe.lightsStateVersion!==Re.state.version||fe.outputColorSpace!==Oe||W.isBatchedMesh&&fe.batching===!1||!W.isBatchedMesh&&fe.batching===!0||W.isBatchedMesh&&fe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&fe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&fe.instancing===!1||!W.isInstancedMesh&&fe.instancing===!0||W.isSkinnedMesh&&fe.skinning===!1||!W.isSkinnedMesh&&fe.skinning===!0||W.isInstancedMesh&&fe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&fe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&fe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&fe.instancingMorph===!1&&W.morphTexture!==null||fe.envMap!==Ue||ee.fog===!0&&fe.fog!==ye||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==Me.numPlanes||fe.numIntersection!==Me.numIntersection)||fe.vertexAlphas!==Je||fe.vertexTangents!==et||fe.morphTargets!==$e||fe.morphNormals!==ft||fe.morphColors!==ot||fe.toneMapping!==V||fe.morphTargetsCount!==Y)&&(Ve=!0):(Ve=!0,fe.__version=ee.version);let Vt=fe.currentProgram;Ve===!0&&(Vt=on(ee,G,W));let jn=!1,Un=!1,Mo=!1,Nt=Vt.getUniforms(),Yn=fe.uniforms;if(K.useProgram(Vt.program)&&(jn=!0,Un=!0,Mo=!0),ee.id!==M&&(M=ee.id,Un=!0),jn||y!==R){K.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Nt.setValue(F,"projectionMatrix",R.projectionMatrix),Nt.setValue(F,"viewMatrix",R.matrixWorldInverse);let An=Nt.map.cameraPosition;An!==void 0&&An.setValue(F,we.setFromMatrixPosition(R.matrixWorld)),q.logarithmicDepthBuffer&&Nt.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Nt.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Un=!0,Mo=!0)}if(W.isSkinnedMesh){Nt.setOptional(F,W,"bindMatrix"),Nt.setOptional(F,W,"bindMatrixInverse");let vn=W.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Nt.setValue(F,"boneTexture",vn.boneTexture,Se))}W.isBatchedMesh&&(Nt.setOptional(F,W,"batchingTexture"),Nt.setValue(F,"batchingTexture",W._matricesTexture,Se),Nt.setOptional(F,W,"batchingIdTexture"),Nt.setValue(F,"batchingIdTexture",W._indirectTexture,Se),Nt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Nt.setValue(F,"batchingColorTexture",W._colorsTexture,Se));let $n=j.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ge.update(W,j,Vt),(Un||fe.receiveShadow!==W.receiveShadow)&&(fe.receiveShadow=W.receiveShadow,Nt.setValue(F,"receiveShadow",W.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Yn.envMap.value=Ue,Yn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(Yn.envMapIntensity.value=G.environmentIntensity),Un&&(Nt.setValue(F,"toneMappingExposure",_.toneMappingExposure),fe.needsLights&&ah(Yn,Mo),ye&&ee.fog===!0&&de.refreshFogUniforms(Yn,ye),de.refreshMaterialUniforms(Yn,ee,B,k,p.state.transmissionRenderTarget[R.id]),Qr.upload(F,vo(fe),Yn,Se)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Qr.upload(F,vo(fe),Yn,Se),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Nt.setValue(F,"center",W.center),Nt.setValue(F,"modelViewMatrix",W.modelViewMatrix),Nt.setValue(F,"normalMatrix",W.normalMatrix),Nt.setValue(F,"modelMatrix",W.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let vn=ee.uniformsGroups;for(let An=0,hh=vn.length;An<hh;An++){let Ps=vn[An];at.update(Ps,Vt),at.bind(Ps,Vt)}}return Vt}function ah(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Ba(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,G,j){let ee=ue.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=G,ue.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:j,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let j=ue.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};let lh=F.createFramebuffer();this.setRenderTarget=function(R,G=0,j=0){E=R,S=G,w=j;let ee=!0,W=null,ye=!1,Pe=!1;if(R){let Ue=ue.get(R);if(Ue.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(F.FRAMEBUFFER,null),ee=!1;else if(Ue.__webglFramebuffer===void 0)Se.setupRenderTarget(R);else if(Ue.__hasExternalTextures)Se.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $e=R.depthTexture;if(Ue.__boundDepthTexture!==$e){if($e!==null&&ue.has($e)&&(R.width!==$e.image.width||R.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(R)}}let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Pe=!0);let et=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[G])?W=et[G][j]:W=et[G],ye=!0):R.samples>0&&Se.useMultisampledRTT(R)===!1?W=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?W=et[j]:W=et,C.copy(R.viewport),D.copy(R.scissor),N=R.scissorTest}else C.copy(re).multiplyScalar(B).floor(),D.copy(pe).multiplyScalar(B).floor(),N=he;if(j!==0&&(W=lh),K.bindFramebuffer(F.FRAMEBUFFER,W)&&ee&&K.drawBuffers(R,W),K.viewport(C),K.scissor(D),K.setScissorTest(N),ye){let Ue=ue.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ue.__webglTexture,j)}else if(Pe){let Ue=G;for(let Je=0;Je<R.textures.length;Je++){let et=ue.get(R.textures[Je]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Je,et.__webglTexture,j,Ue)}}else if(R!==null&&j!==0){let Ue=ue.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ue.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(R,G,j,ee,W,ye,Pe,Oe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){K.bindFramebuffer(F.FRAMEBUFFER,Ue);try{let Je=R.textures[Oe],et=Je.format,$e=Je.type;if(!q.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-ee&&j>=0&&j<=R.height-W&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Oe),F.readPixels(G,j,ee,W,We.convert(et),We.convert($e),ye))}finally{let Je=E!==null?ue.get(E).__webglFramebuffer:null;K.bindFramebuffer(F.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,ee,W,ye,Pe,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(G>=0&&G<=R.width-ee&&j>=0&&j<=R.height-W){K.bindFramebuffer(F.FRAMEBUFFER,Ue);let Je=R.textures[Oe],et=Je.format,$e=Je.type;if(!q.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Oe),F.readPixels(G,j,ee,W,We.convert(et),We.convert($e),0);let ot=E!==null?ue.get(E).__webglFramebuffer:null;K.bindFramebuffer(F.FRAMEBUFFER,ot);let V=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lp(F,V,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.deleteBuffer(ft),F.deleteSync(V),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,j=0){let ee=Math.pow(2,-j),W=Math.floor(R.image.width*ee),ye=Math.floor(R.image.height*ee),Pe=G!==null?G.x:0,Oe=G!==null?G.y:0;Se.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Pe,Oe,W,ye),K.unbindTexture()};let ka=F.createFramebuffer(),ch=F.createFramebuffer();this.copyTextureToTexture=function(R,G,j=null,ee=null,W=0,ye=null){ye===null&&(W!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=W,W=0):ye=0);let Pe,Oe,Ue,Je,et,$e,ft,ot,V,$=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(j!==null)Pe=j.max.x-j.min.x,Oe=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,Je=j.min.x,et=j.min.y,$e=j.isBox3?j.min.z:0;else{let $n=Math.pow(2,-W);Pe=Math.floor($.width*$n),Oe=Math.floor($.height*$n),R.isDataArrayTexture?Ue=$.depth:R.isData3DTexture?Ue=Math.floor($.depth*$n):Ue=1,Je=0,et=0,$e=0}ee!==null?(ft=ee.x,ot=ee.y,V=ee.z):(ft=0,ot=0,V=0);let Y=We.convert(G.format),fe=We.convert(G.type),Re;G.isData3DTexture?(Se.setTexture3D(G,0),Re=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Se.setTexture2DArray(G,0),Re=F.TEXTURE_2D_ARRAY):(Se.setTexture2D(G,0),Re=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Ve=F.getParameter(F.UNPACK_ROW_LENGTH),Vt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),jn=F.getParameter(F.UNPACK_SKIP_PIXELS),Un=F.getParameter(F.UNPACK_SKIP_ROWS),Mo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,$.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,$.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Je),F.pixelStorei(F.UNPACK_SKIP_ROWS,et),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$e);let Nt=R.isDataArrayTexture||R.isData3DTexture,Yn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let $n=ue.get(R),vn=ue.get(G),An=ue.get($n.__renderTarget),hh=ue.get(vn.__renderTarget);K.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),K.bindFramebuffer(F.DRAW_FRAMEBUFFER,hh.__webglFramebuffer);for(let Ps=0;Ps<Ue;Ps++)Nt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,W,$e+Ps),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(G).__webglTexture,ye,V+Ps)),F.blitFramebuffer(Je,et,Pe,Oe,ft,ot,Pe,Oe,F.DEPTH_BUFFER_BIT,F.NEAREST);K.bindFramebuffer(F.READ_FRAMEBUFFER,null),K.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||ue.has(R)){let $n=ue.get(R),vn=ue.get(G);K.bindFramebuffer(F.READ_FRAMEBUFFER,ka),K.bindFramebuffer(F.DRAW_FRAMEBUFFER,ch);for(let An=0;An<Ue;An++)Nt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$n.__webglTexture,W,$e+An):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$n.__webglTexture,W),Yn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,ye,V+An):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,ye),W!==0?F.blitFramebuffer(Je,et,Pe,Oe,ft,ot,Pe,Oe,F.COLOR_BUFFER_BIT,F.NEAREST):Yn?F.copyTexSubImage3D(Re,ye,ft,ot,V+An,Je,et,Pe,Oe):F.copyTexSubImage2D(Re,ye,ft,ot,Je,et,Pe,Oe);K.bindFramebuffer(F.READ_FRAMEBUFFER,null),K.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Re,ye,ft,ot,V,Pe,Oe,Ue,Y,fe,$.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,ye,ft,ot,V,Pe,Oe,Ue,Y,$.data):F.texSubImage3D(Re,ye,ft,ot,V,Pe,Oe,Ue,Y,fe,$):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,ft,ot,Pe,Oe,Y,fe,$.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,ft,ot,$.width,$.height,Y,$.data):F.texSubImage2D(F.TEXTURE_2D,ye,ft,ot,Pe,Oe,Y,fe,$);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ve),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Vt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,jn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Un),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Mo),ye===0&&G.generateMipmaps&&F.generateMipmap(Re),K.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&Se.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Se.setTextureCube(R,0):R.isData3DTexture?Se.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Se.setTexture2DArray(R,0):Se.setTexture2D(R,0),K.unbindTexture()},this.resetState=function(){S=0,w=0,E=null,K.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Xp=new zi(.98,.98),Yp={chosen:["#ffcb58","#fff1a7"],move:["#11dbba","#92fff2"],take:["#ff485d","#ffe0c7"],origin:["#8ca6ff","#bcd4ff"],land:["#6ca7ff","#c1e9ff"],hover:["#e3f6ff","#ffffff"],check:["#ff404e","#ffcfb5"]};function Cx(i){let[e,t]=Yp[i],n=document.createElement("canvas");n.width=n.height=192;let s=n.getContext("2d");s.translate(96,96),s.lineJoin=s.lineCap="round";let r=(d,h)=>{s.strokeStyle=d,s.lineWidth=h,s.stroke()},o=(d,h)=>{r("#061433d9",h+6),r(d,h)},a=d=>{s.beginPath(),s.arc(0,0,d,0,2*Math.PI)},l=i==="origin"||i==="land",c=i==="hover";if(s.fillStyle=e+(c?"1b":i==="origin"?"52":l?"90":i==="move"?"63":"9e"),s.fillRect(-96,-96,192,192),i==="move")a(29),s.fillStyle="#04293b",s.fill(),r(t,5),a(18),s.fillStyle=t,s.fill();else if(l||c)s.beginPath(),s.roundRect(-89,-89,178,178,10),i==="origin"&&s.setLineDash([14,13]),o(t,c?4:8);else{for(let d=0;d<4;d++)s.beginPath(),s.moveTo(-88,-48),s.lineTo(-88,-88),s.lineTo(-48,-88),o(t,9),i!=="chosen"&&(s.beginPath(),s.moveTo(-23,-87),s.lineTo(0,-63),s.lineTo(23,-87),s.closePath(),s.fillStyle=e,s.fill(),r("#fff7d6",4)),s.rotate(Math.PI/2);i==="chosen"&&(a(75),o("#ffe59b",5))}let u=new kn(n);return u.colorSpace=Lt,new _t({map:u,transparent:!0,depthWrite:!1,fog:!1})}function $p(i,e){let t=new mt;i.add(t);let n=Object.fromEntries(Object.keys(Yp).map(l=>[l,Cx(l)])),s=[],r=new Map;function o(l,c,u){if(!r.has(l)){let h=document.createElement("canvas");h.width=h.height=64;let f=h.getContext("2d");f.font="bold 52px Segoe UI",f.textAlign="center",f.textBaseline="middle",f.fillStyle="#ffdf9f",f.fillText(l,32,29);let g=new kn(h);g.colorSpace=Lt,r.set(l,new Jn({map:g,depthWrite:!1,transparent:!0,fog:!1}))}let d=new li(r.get(l));d.position.set(c,-.023,u),d.scale.setScalar(.244),t.add(d)}for(let l=0;l<8;l++)for(let c of[-1,1])o("ABCDEFGH"[l],l-3.5,c*4.135),o(String(l+1),c*4.135,3.5-l);let a=new je(Xp,n.hover);return a.rotation.x=-Math.PI/2,a.visible=!1,a.renderOrder=4,t.add(a),{layer:t,hover(l){a.visible=!!l,l&&(a.position.copy(e[l].position).y=.018)},mark(l,c,u,d){let h=new Map;u&&(h.set(u.from,"origin"),h.set(u.to,"land"));for(let g of c)h.set(g.to,g.captured?"take":"move");l&&h.set(l,"chosen"),d&&h.set(d,"check");let f=0;for(let[g,v]of h){if(!s[f]){let p=new je(Xp,n[v]);p.rotation.x=-Math.PI/2,p.renderOrder=1,t.add(p),s.push(p)}let m=s[f++];m.visible=!0,m.material=n[v],m.position.copy(e[g].position).y=.007}for(;f<s.length;)s[f++].visible=!1;a.visible=!1}}}Xe();Xe();var Bu=new Map,ku=new Hn({vertexColors:!0,roughness:.54,metalness:.24,flatShading:!0});function Zi(i,e){if(!Bu.has(e)){let t=[],n=[],s=new O;for(let o of i.children){if(!o.isMesh)continue;o.updateMatrix();let{index:a,attributes:{position:l}}=o.geometry;for(let c=0;c<(a||l).count;c++){s.fromBufferAttribute(l,a?a.getX(c):c).applyMatrix4(o.matrix),t.push(s.x,s.y,s.z);let u=o.material.color;n.push(u.r,u.g,u.b)}}let r=new St;r.setAttribute("position",new gt(t,3)),r.setAttribute("color",new gt(n,3)),r.computeVertexNormals(),Bu.set(e,r)}i.remove(...i.children.filter(t=>t.isMesh)),i.add(new je(Bu.get(e),ku))}function Rx(){let i=document.createElement("canvas");i.width=i.height=1536;let e=i.getContext("2d");e.translate(768,768);let t="#746044",n=e.createRadialGradient(0,0,180,0,0,755);for(let[a,l]of[[0,"#050c20"],[.34,"#081023"],[.47,"#152741"],[.65,"#18243c"],[.94,"#0d172a"],[1,"#070e1d"]])n.addColorStop(a,l);e.fillStyle=n,e.fillRect(-768,-768,1536,1536);function s(a,l,c){e.strokeStyle=l,e.lineWidth=c,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke()}for(let a=0;a<8;a++){let l=322+a*54,c=a%2?48:64;s(l,"#060f20",4),s(l+3,"#40516b",1.25),e.save(),a%2&&e.rotate(.034);for(let u=0;u<c;u++)e.rotate(Math.PI*2/c),e.fillStyle="#0a1227",e.fillRect(l,0,54,3),e.fillStyle="#3d4d63",e.fillRect(l,3,54,1);e.restore()}for(let a of[378,466,475,521,530,645,656])s(a,"#060c1c",8),s(a,t,2),s(a+3,"#374759",1);for(let a=0;a<64;a++){e.rotate(Math.PI/32);let l=a%8===0;if(e.strokeStyle=l?"#a9875c":"#5f5343",e.lineWidth=2,e.beginPath(),e.moveTo(l?436:478,0),e.lineTo(498,19),e.lineTo(l?569:518,0),e.lineTo(498,-19),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(485,0),e.lineTo(498,6),e.lineTo(511,0),e.lineTo(498,-6),e.closePath(),e.fillStyle=l?"#cfb37b":a%4?"#486282":"#76acbf",e.fill(),a%4===0){let c=e.createRadialGradient(680,0,0,680,0,105);c.addColorStop(0,"#ed914b77"),c.addColorStop(.42,"#ff81283a"),c.addColorStop(1,"#ff9e4a00"),e.fillStyle=c,e.fillRect(565,-110,220,220)}}let r=new kn(i);r.colorSpace=Lt,r.anisotropy=2;let o=new je(new ci(10.55,96),new _t({map:r,fog:!1}));return o.rotation.x=-Math.PI/2,o.position.y=-1.46,o}function Zp(i,e){let r=new mt,o=new mt;i.add(r,o,Rx());for(let a=0;a<32;a++){let h=function(f,g,v,m,p,b,x,_=0){let T=e(f===16759892?o:r,f,c*g+u*_,v,u*g-c*_,m,p,b,x);return T.rotation.y=l,T},l=(a+1)*Math.PI/16,c=Math.sin(l),u=Math.cos(l),d=a%4===0?1.46:.24;h(2109e3,10,-3.18,2.12,5,.74),h(1055540,10,-.69,2.14,.19,.88),h(10451015,9.55,-.77,2.02,.046,.065);for(let f=-2;f<=2;f++)h(2109e3,10,-.51,.23,.32,.67,void 0,f*.4);if(a%2){h(1055540,9.46,-.63,.62,1.53,.53,1);for(let f of[-.24,-1.2])h(10451015,9.46,f,.69,.075,.69,1);h(1055540,9.46,.025,.46,.42,.46,1),h(10451015,9.46,.24,.39,.12,.39,1),h(16759892,9.46,.48,.19,.42,.19,.1);continue}h(2109e3,10,d-4,1.58,8,1.58,1);for(let f of[0,-.28,-2.1])h(1055540,10,d+f,1.83,.15,1.83,1);h(10451015,10,d-.15,1.78,.05,1.78,1),h(1055540,10,d+.96,2,1.92,2,.095);for(let f of[.12,.67,1.34,1.94]){let g=2.13-.97*f;h(10451015,10,d+f,g,.052,g,1)}for(let f of[-1,1])h(10451015,9.49,d-1.13,.055,1.47,.055,void 0,.57*f);h(10451015,10,d+2.1,.065,.85,.065),h(u>0?2714524:7422849,10,d+2.34,.67,.28,.04,void 0,.34);for(let f of[-.29,0,.29])for(let g of[-.94,-2.83])h(1055540,9.26,d+g,.2,.66,.12,void 0,f),h(16759892,9.18,d+g,.087,.42,.05,void 0,f),h(10451015,9.16,d+g-.25,.15,.032,.05,void 0,f)}Zi(r,"castle"),Zi(o,"lights"),o.children[0].material=new _t({color:16762477}),i.fog=new Hs(3229283,.026),ku.fog=!1,r.children[0].material=ku.clone(),r.children[0].material.fog=!0}function Hc(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new kn(n);return s.colorSpace=Lt,s.anisotropy=4,s}var zu=4431;function di(){return zu=zu*16807%2147483647,zu/2147483647}function Ix(i,e,t){let n=i.createLinearGradient(0,0,0,t);for(let[r,o]of[[0,"#05091d"],[.33,"#122546"],[.49,"#597ca4"],[.55,"#ffb691"],[.73,"#263756"],[1,"#0c1324"]])n.addColorStop(r,o);i.fillStyle=n,i.fillRect(0,0,e,t);for(let r=0;r<3500;r++)i.fillStyle="rgba(208,233,255,"+di()+")",i.fillRect(di()*e,di()*t*.47,di()*2,1);for(let r=0;r<4;r++){i.fillStyle=["#536883","#374e6d","#1b324e","#11233d"][r],i.beginPath(),i.moveTo(0,t);for(let o=0;o<=e;o+=2){let a=o*Math.PI*2/e;i.lineTo(o,485+36*r+37*Math.cos(a*16+r)+19*Math.sin(a*37+r*7)+9*Math.sin(a*92)+di()*6)}i.lineTo(e,t),i.fill()}let s=i.createLinearGradient(0,440,0,650);s.addColorStop(0,"#9cc7ff00"),s.addColorStop(.57,"#91b8dd77"),s.addColorStop(1,"#101a32"),i.fillStyle=s,i.fillRect(0,440,e,t)}function Px(i,e){let t=i.createRadialGradient(e/2,e/2,60,e/2,e/2,e*.48);t.addColorStop(0,"#505976"),t.addColorStop(.39,"#303951"),t.addColorStop(1,"#111426"),i.fillStyle=t,i.fillRect(0,0,e,e),i.translate(e/2,e/2);let n=(s,r,o)=>{i.lineWidth=o,i.strokeStyle=r,i.beginPath(),i.arc(0,0,s,0,Math.PI*2),i.stroke()};for(let s=0;s<9;s++){let r=143+116*s;n(r,"#080a19",4),n(r+2,"#8294b0",1),i.save();let o=10+s*6;for(let a=0;a<o;a++)i.rotate(2*Math.PI/o),i.fillStyle="#05091b",i.fillRect(r,0,116,2),i.fillStyle="#8392a3",i.fillRect(r,2,116,.7);i.restore()}for(let s of[101,143,378,390,465,476,739,870])n(s,"#141426",11),n(s,"#bd925e",4),n(s-2,"#e3ce9c",1);for(let s=0;s<72;s++)i.rotate(Math.PI/36),i.strokeStyle="#c4985d",i.lineWidth=2,i.beginPath(),i.moveTo(397,0),i.lineTo(427,15),i.lineTo(458,0),i.lineTo(427,-15),i.closePath(),i.stroke(),i.fillStyle=s%3?"#907b67":"#bbe7fd",i.fillRect(415,-2,24,4),s%9===0&&(i.beginPath(),i.moveTo(27,0),i.lineTo(127,20),i.lineTo(315,0),i.lineTo(127,-20),i.closePath(),i.stroke());for(let s=0;s<27e3;s++)i.fillStyle=di()>.47?"#d9daf61c":"#04051627",i.fillRect((di()-.5)*e,(di()-.5)*e,1+di()*5,di()*3)}function Kp(i){let e=Hc(256,256,(t,n)=>{let s=t.createLinearGradient(0,0,n,n);for(let[r,o]of[[0,"#eff5ff"],[.38,"#ffffff"],[1,"#e6e9f1"]])s.addColorStop(r,o);t.fillStyle=s,t.fillRect(0,0,n,n),t.lineWidth=1;for(let r=0;r<52;r++){t.strokeStyle=r%3?"#54617d0a":"#ffffff55",t.beginPath();for(let o=0;o<=n;o+=2){let a=27*Math.sin(.015*o+r*.027)+6*Math.sin(.043*o+r*.06)+o*.43-131+r*8;t.lineTo(o,a+di()*2)}t.stroke()}t.lineWidth=3,t.strokeStyle="#35415a66",t.strokeRect(1,1,n-2,n-2),t.lineWidth=1,t.strokeStyle="#ffffffee",t.strokeRect(4,4,n-8,n-8)});for(let t of new Set(Object.values(i).map(n=>n.base)))t.map=e,t.metalness=.27,t.roughness=.33}function Lx(){let i=new mt,e=new je(new ci(7.3,80),new Hn({map:Hc(1536,1536,Px),metalness:.26,roughness:.45}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0;let t=new je(new en(15,15,22,96,1,!0),new _t({side:Yt,map:Hc(4096,1024,Ix),fog:!1}));t.position.y=1.65,i.add(e,t);let n=new mt,s=new mt,r=2503761,o=11304266,a=1317940,l=new en(1,1,1,10),c=new Rn,u=new Qo(1,1,8),d=Hc(96,96,v=>{let m=v.createRadialGradient(48,48,1,48,48,48);m.addColorStop(0,"#ffecb3"),m.addColorStop(.14,"#ffb338aa"),m.addColorStop(.48,"#ff550035"),m.addColorStop(1,"#ff620000"),v.fillStyle=m,v.fillRect(0,0,96,96)}),h=new Jn({map:d,blending:bn,depthWrite:!1}),f=[];for(let v=0;v<20;v++){let x=function(T,S,w,E,M,y,C,D=0,N=n){let I=new je(T,{color:new it(C)});return I.position.set(p*S+b*D,w,b*S-p*D),I.scale.set(E,M,y),I.rotation.y=m,N.add(I),I},m=v*Math.PI/10,p=Math.sin(m),b=Math.cos(m);x(c,6.6,-.13,2.18,.52,.37,r),x(c,6.6,.15,2.18,.074,.45,o),x(l,6.6,1.97,.18,4,.18,r);for(let T of[.22,.56,2.82,3.42])x(l,6.6,T,.29,.24,.29,a),x(l,6.6,T+.13,.3,.038,.3,o);for(let T of[-1,1])x(c,6.59,3,.19,1.8,.28,a,T*.54).rotation.z=-T*.72,x(c,6.43,3.03,.035,1.8,.03,o,T*.54).rotation.z=-T*.72;if(x(c,6.6,4,2.15,.69,.41,r),x(c,6.4,3.61,2.14,.031,.048,o),v%2===0){let T=v%4===0?1525096:4792664;x(c,6.33,2.59,.67,1.87,.03,T);for(let S of[-1,1])x(c,6.3,2.59,.019,1.85,.032,o,S*.272);x(c,6.33,1.658,.472,.472,.03,T).rotation.z=.785,x(c,6.3,1.68,.37,.37,.026,o).rotation.z=.785,x(c,6.278,1.68,.323,.323,.026,T).rotation.z=.785,x(c,6.25,2.21,.36,.054,.036,o);for(let S of[-1,1])x(c,6.25,2.34,.056,.28,.034,o,.145*S).rotation.z=-.41*S;x(c,6.25,2.38,.158,.158,.034,15253369).rotation.z=.785}x(l,5.95,.37,.13,.74,.13,a),x(l,5.95,.72,.223,.08,.223,o);for(let T=-1;T<=1;T++)x(u,5.95,.904,.075,.32-.085*Math.abs(T),.085,16768653,T*.075,s);let _=new li(h);_.position.set(p*5.87,.94,b*5.87),f.push(_),i.add(_)}Zi(n,"duel-colonnade"),Zi(s,"duel-fire"),s.children[0].material=new _t({color:16768664}),i.add(n,s);let g=new mt;return g.add(n,s,...f,t,e),i.add(g),{group:i,lamps:f,scenery:g}}function Jp(i,e,t){let n,s=new qi(16766644,1.65);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-2.8,right:2.8,top:2.8,bottom:-2.8,near:.5,far:13}),s.shadow.normalBias=.009,s.shadow.bias=-32e-5,s.shadow.radius=2,e.shadowMap.type=_a;let r=i.fog,o=new Hs(4219282,.105),a=i.children.find(d=>d.isHemisphereLight),l=i.children.filter(d=>d.isDirectionalLight);function c(){n||(n=Lx(),n.active=n.group.visible=!1,n.group.add(s,s.target),s.position.set(-2,4.5,2.7),i.add(n.group))}function u(d,h,f,g,v){if(d&&!n&&c(),!n)return;if(n.active!==!!d){n.active=n.group.visible=!!d,e.shadowMap.enabled=!!d&&v!=="low";for(let b of t)b.visible=!d;i.fog=d?o:r,a.intensity=d?1.02:1.7;for(let b of l)b.intensity=d?.85:2.4}if(!d)return;let m=Math.hypot(g.position.x-d.x,g.position.z-d.z),p=Math.max(1,1.18/g.aspect,m/5.24);n.scenery.scale.set(p,1,p),n.group.position.copy(d),n.group.position.y=0,n.group.rotation.y=f,n.lamps.forEach((b,x)=>{b.visible=v!=="low"||x%2===0,b.scale.setScalar(1.37+.09*Math.sin(.013*h+x*6.7))})}return u.prepare=c,u}Xe();var wi={p:"Pawn",n:"Knight",r:"Rook",b:"Bishop",q:"Queen",k:"King"},Ki=i=>i==="w"?"White":"Black",Dx={p:'<path d="M14 34c.3-7 5-7 5-12-3-2-4.5-5-4.5-8.3a8.5 8.5 0 1 1 17 0c0 3.3-1.5 6.3-4.5 8.3 0 5 4.7 5 5 12Z"/><path d="M11 35q12-3 24 0l2 6H9Z"/><path class="cut" d="M18 23h10"/>',r:'<path d="M9 6h6v6h5V6h6v6h5V6h6v12l-5 4 1 11 4 3v5H9v-5l4-3 1-11-5-4Z"/><path class="cut" d="M10 18h26M14 22h18M13 33h20M10 37h26"/>',n:'<path d="M11 36c1-8 12-9 12-19-2 4-6 4-7 7l-5 3-5-5 7-10 6-3 1-6 6 5c10 2 14 13 10 28Z"/><path d="M10 35h26l2 6H8Z"/><path class="cut" d="M26 11c6 5 8 12 6 20M9 23l1-1"/><circle class="eye" cx="17" cy="15" r="1.9"/>',b:'<circle cx="23" cy="6" r="3"/><path d="M23 8q-19 13-8 21l-2 4h20l-2-4q11-8-8-21Z"/><path class="cut" d="M16 28h14M28 13l-6 9"/><path d="M14 33q-1 4-8 4l1 4q11 1 16-3 5 4 16 3l1-4q-7 0-8-4Z"/>',q:'<path d="m6 15 9 8-1-12 6 9 3-13 3 13 6-9-1 12 9-8-6 16 2 4 2 6H8l2-6 2-4Z"/><path class="cut" d="M11 29q12-4 24 0M12 33q11-3 22 0M10 37q13-3 26 0"/>'+[[6,14],[14,10],[23,6],[32,10],[40,14]].map(([i,e])=>'<circle cx="'+i+'" cy="'+e+'" r="2.5"/>').join(""),k:'<path d="M21 3h4v4h4v3h-4v6h-4v-6h-4V7h4Z"/><path d="M12 30C-2 16 13 9 20 20q-1-5 3-7 4 2 3 7 7-11 15 0 1 5-7 10l1 5 2 6H9l2-6Z"/><path class="cut" d="M20 20l3 6 3-6M12 30q11-4 22 0M11 35q12-4 24 0"/>'},eo=i=>'<svg class="man '+i[0]+'" viewBox="0 0 46 46" aria-hidden="true">'+Dx[i[1]]+"</svg>",Ux={flag:'<path d="M5 21V4m0 1c6-5 8 4 15-1v10c-7 5-9-4-15 1"/>',draw:'<path d="M4 8h16M4 16h16"/>',flip:'<path d="M4 10a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6"/>',expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',contract:'<path d="M10 4v6H4m16 0h-6V4m0 16v-6h6M4 14h6v6"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M3 6h.5M3 12h.5M3 18h.5"/>',home:'<path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10"/>',board:'<path d="M3 3h18v18H3Z"/><path fill="currentColor" stroke="none" d="M3 3h9v9H3zm9 9h9v9h-9Z"/>'},nr=i=>'<svg class="lineIcon" aria-hidden="true" viewBox="0 0 24 24">'+Ux[i]+"</svg>",Qp="abcdefgh",Vu=i=>Qp[i%8]+(8-Math.floor(i/8)),Hu=i=>(8-Number(i[1]))*8+Qp.indexOf(i[0]),Nx=matchMedia("(prefers-reduced-motion: reduce)");function jp(i,{choose:e,canMove:t,hover:n,redraw:s,modal:r}){let o=document.querySelector("#turn"),a=document.createElement("div");a.id="classicBoard",a.setAttribute("role","group"),a.setAttribute("aria-label","Classic chessboard. Use arrows to navigate and Enter to select.");let l,c=!1,u=!1,d="",h="e2",f,g={};for(let I=0;I<64;I++){let P=Vu(I),U=document.createElement("button");U.dataset.sq=P,U.className="cell "+((I+Math.floor(I/8))%2?"slate":"ivory"),U.tabIndex=P===h?0:-1,g[P]=U,a.append(U)}function v(I){g[h].tabIndex=-1,h=I,g[I].tabIndex=0}let m=null,p=!1,b="";a.onpointerdown=I=>{if(!I.isPrimary||I.button!==0)return;p=!1;let P=I.target.dataset.sq;!P||!t()||l.game.get(P)?.color!==l.game.turn()||(m={sq:P,x:I.clientX,y:I.clientY,id:I.pointerId,btn:g[P]},m.btn.setPointerCapture(I.pointerId))};function x(I){return document.elementFromPoint(I.clientX,I.clientY)?.dataset.sq||""}a.onpointermove=I=>{if(!m||m.id!==I.pointerId||!t())return;let P=I.clientX-m.x,U=I.clientY-m.y;if(!p&&Math.hypot(P,U)<6)return;p||(p=!0,v(m.sq),l.selected!==m.sq&&e(m.sq),m.btn.classList.add("dragging"));let k=m.btn.firstElementChild;k&&(k.style.transform="translate("+P+"px,"+U+"px)"),n(x(I))};function _(I){if(!m||m.id!==I.pointerId)return;let{btn:P}=m;if(m=null,P.classList.remove("dragging"),P.firstElementChild&&(P.firstElementChild.style.transform=""),!p||(n(""),I.type!=="pointerup"||!t()))return;let U=x(I);U&&l.options.some(k=>k.to===U)&&(b=U,e(U),b="")}a.onpointerup=a.onpointercancel=a.onlostpointercapture=_,a.onclick=I=>{if(p&&I.detail){p=!1;return}let P=I.target.closest("[data-sq]")?.dataset.sq;!P||!t()||(v(P),e(P))},a.onkeydown=I=>{let P=I.target.dataset.sq;if(!P||!l)return;if(I.key==="Escape"&&l.selected&&t()){e(l.selected);return}let U={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[I.key];if(!U)return;I.preventDefault();let k=Hu(P),B=k+(c?-U:U);B<0||B>63||Math.abs(U)===1&&k>>3!==B>>3||(v(Vu(B)),g[h].focus())};let T=I=>{I.pointerType!=="touch"&&I.target.dataset.sq&&n(I.target.dataset.sq)};a.onpointerover=T,a.onfocusin=I=>{I.target.matches(":focus-visible")&&T(I)},a.onfocusout=a.onpointerleave=()=>n("");function S(I){d&&g[d]?.classList.remove("linked"),d=I,d&&g[d]?.classList.add("linked"),w()}function w(){if(!l)return;let{game:I,selected:P,options:U,result:k,mode:B}=l,H=i.querySelector("#boardHint");if(!H)return;let Q=d||P,re=Q&&I.get(Q),pe=new Set(U.map(me=>me.to)),he="Play on either board";k?he=I.isCheckmate()?"Checkmate":k.replace("Frost","White").replace("Eclipse","Black"):B==="pc"&&I.turn()==="b"?he="Computer thinking\u2026":pe.has(d)?he=(U.find(me=>me.to===d).captured?"Capture":"Move to")+" "+d.toUpperCase()+(re?" \xB7 "+wi[re.type]:""):re?he=Ki(re.color)+" "+wi[re.type]+" \xB7 "+Q.toUpperCase():P&&I.get(P)?he=wi[I.get(P).type]+" \xB7 "+P.toUpperCase():l.checked?he="Check \xB7 Protect your king":l.previous&&(he="Last move   "+l.previous.from.toUpperCase()+" \u2192 "+l.previous.to.toUpperCase()),H.classList.toggle("inspecting",!!(re||P||l.checked)),H.textContent!==he&&(H.textContent=he)}function E(I){l=I;let{game:P,previous:U,selected:k,options:B,checked:H}=I,Q=new Map(B.map(re=>[re.to,re]));for(let[re,pe]of Object.entries(g)){let he=P.get(re),me=he?he.color+he.type:"",Ce=Q.get(re),te=H===re?"check":k===re?"chosen":Ce?Ce.captured?"take":"go":re===U?.to||re===U?.from?"last":"";pe.dataset.mark!==te&&(pe.dataset.mark=te);let ie=re.toUpperCase()+(he?" \xB7 "+Ki(he.color)+" "+wi[he.type]:"")+(Ce?Ce.captured?" \xB7 Capture":" \xB7 Legal move":"")+(H===re?" \xB7 Check":"");pe.title!==ie&&(pe.title=ie,pe.setAttribute("aria-label",ie)),pe.ariaPressed!==String(k===re)&&pe.setAttribute("aria-pressed",String(k===re)),pe.dataset.code!==me&&(pe.dataset.code=me,pe.innerHTML=me?eo(me):"")}if(U&&f!==U&&U.to!==b&&!Nx.matches){let re=(pe,he)=>{let me=(Hu(pe)%8-Hu(he)%8)*(c?-100:100),Ce=(Number(he[1])-Number(pe[1]))*(c?-100:100),te=g[he].firstElementChild;te&&te.animate([{transform:"translate("+me+"%,"+Ce+"%)"},{transform:"translate(0,0)"}],{duration:225,easing:"cubic-bezier(.16,.6,.32,1)"})};re(U.from,U.to),U.isKingsideCastle()&&re("h"+U.to[1],"f"+U.to[1]),U.isQueensideCastle()&&re("a"+U.to[1],"d"+U.to[1])}f=U,w()}function M(){for(let I=0;I<64;I++){let P=Vu(c?63-I:I),U=g[P];U.style.order=I,U.dataset.rank=I%8===0?P[1]:"",U.dataset.file=I>=56?P[0]:""}i.classList.toggle("black-near",c)}function y(){document.body.classList.toggle("classic-main",u);let I=i.querySelector("#swapBoard"),P=u?"Return to 3D board":"Expand classic board";I.title=P,I.setAttribute("aria-label",P),I.setAttribute("aria-pressed",String(u)),I.innerHTML=nr(u?"contract":"expand")+(u?"3D view":""),s()}function C(){let I=l.game.history(),P="";for(let k=0;k<I.length;k+=2)P+="<div><span>"+(1+k/2)+".</span><strong>"+I[k]+"</strong><strong>"+(I[k+1]||"\u2026")+"</strong></div>";r.innerHTML='<div class="rail"><h2>Move list</h2><button>Close</button></div><div class="moves">'+(P||"<p>Choose a piece on either board, then choose a marked square.</p>")+'</div><div class="key"><span>Selected</span><span>Move</span><span>Capture</span><span>Last move</span></div>',r.querySelector("button").onclick=()=>r.close(),r.showModal();let U=r.querySelector(".moves");U.scrollTop=U.scrollHeight}function D(I){let{game:P,mode:U,level:k,result:B,history:H}=I,Q=P.turn(),re=B.replace("Frost","White").replace("Eclipse","Black")||Ki(Q)+(P.inCheck()?" in check":" to move"),pe=U==="pc"?"Bot \xB7 "+k:"Two players";o.dataset.team=I.winner||Q,o.innerHTML=eo((I.winner||Q)+"k")+"<div><small>"+pe+"</small><h1>"+re+"</h1></div>",i.querySelector("#classicDock")||(i.innerHTML='<div class="boardTools"><h2>'+nr("board")+'Classic board</h2><button id="flipBoard" aria-label="Flip classic board" title="Flip classic board">'+nr("flip")+'</button><button id="swapBoard"></button></div><div id="classicDock"><div id="teamB" class="player"></div><div id="teamW" class="player"></div></div><output id="boardHint" aria-live="polite"></output><div class="matchActions"><button id="moveLog" aria-label="Moves" title="Moves">'+nr("list")+'<em>Moves</em></button><button id="drawOffer">'+nr("draw")+'<em>Draw</em></button><button id="resign">'+nr("flag")+'Resign</button><button id="showResult" class="primary" hidden>Result</button><button data-mode="" aria-label="Main menu" title="Main menu">'+nr("home")+'</button></div><div id="outcome" role="status"></div>',i.querySelector("#classicDock").append(a),i.querySelector("#flipBoard").onclick=()=>{c=!c,M()},i.querySelector("#swapBoard").onclick=()=>{u=!u,y()},i.querySelector("#moveLog").onclick=C,M(),y());let he={w:[],b:[]};for(let me of H)me.captured&&he[me.color].push(me.captured);for(let me of["b","w"]){let Ce=i.querySelector(me==="b"?"#teamB":"#teamW");Ce.classList.toggle("active",me===Q&&!B),Ce.innerHTML='<div class="teamDot"></div>'+Ki(me)+'<span class="faction">'+(me==="w"?"Frost":"Eclipse")+'</span><div class="pieces" aria-label="Captured '+(he[me].map(te=>wi[te]).join(", ")||"none")+'">'+he[me].map(te=>eo((me==="w"?"b":"w")+te)).join("")+'</div><strong id="time'+me+'">\u221E</strong>'}i.querySelector("#outcome").replaceChildren(),E(I)}function N(I){m&&_({pointerId:m.id}),l=null,f=null,u=!1,c=I==="b",S(""),v(c?"e7":"e2"),document.body.classList.remove("classic-main"),M(),i.querySelector("#classicDock")&&y()}return{mount:D,update:E,inspect:S,reset:N,get large(){return u}}}Xe();var Fx={win:'<path d="M-31-14-15-4 0-25 15-4 31-14 22 14H-22Z M-22 18H22V23H-22Z"/><path fill="#5d381c" d="M0-10 5 0 0 10-5 0Z"/>',loss:'<path d="M-31-14-15-4-3-21-8-1-3 3-11 14H-22ZM3-21 15-4 31-14 22 14H-4L4 2-1-3ZM-22 18H-10L-14 23H-22ZM-4 18H22V23H-8Z"/>',draw:'<path d="M-22-12H22V-5H-22ZM-22 5H22V12H-22Z"/>',resign:'<path d="M-17-23H-13V25H-17ZM-10-18C2-27 11-9 24-20V5C10 16 1-2-10 6Z"/>'};function Ox(i){let e='<path fill="none" stroke="currentColor" stroke-width="1.4" d="M-16 47Q-68 34-57-16"/>'+Array.from({length:6},(t,n)=>'<path transform="rotate('+-n*14+' -6 -2)" d="M-57-12Q-67-16-61-30Q-54-21-57-12M-56-7Q-56-19-45-22Q-46-12-56-7"/>').join("");return`<svg class="crest" viewBox="-120 -62 240 124" aria-hidden="true">
 <defs><linearGradient id="enamel" x2="0" y2="1"><stop stop-color="#fffced"/><stop offset=".6" stop-color="currentColor"/><stop offset="1" stop-color="var(--shade)"/></linearGradient></defs>
 <g fill="url(#enamel)">${e}<g transform="scale(-1 1)">${e}</g>
 <path d="M0-58 4-51 0-44-4-51ZM-89-3l3 6 6 3-6 2-3 7-2-7-7-2 7-3ZM89-3l3 6 6 3-6 2-3 7-2-7-7-2 7-3Z"/>
 <circle r="40" stroke="currentColor" stroke-opacity=".65" fill="#0c162a"/><circle r="36" stroke="currentColor" stroke-opacity=".3" fill="none"/>
 ${Fx[i]}</g></svg>`}function em(i,{resign:e,draw:t,again:n,menu:s}){let r=document.createElement("dialog");r.id="verdict",r.setAttribute("aria-labelledby","verdictTitle");let o=document.createElement("div");o.id="matchToast",o.setAttribute("role","status"),document.body.append(r,o);let a,l="",c=!1,u,d=x=>i.querySelector("#"+x);function h(x){clearTimeout(a),o.textContent=x,a=setTimeout(()=>o.textContent="",3200)}function f(){r.close(),l="",c=!1,u=null,o.textContent=""}function g(x,_){r.dataset.tone=x,r.innerHTML=Ox(x)+_,r.open||r.showModal()}function v(x){if(!u||u.result)return;let{controller:_,side:T,mode:S}=u,w=Ki(T),E=x==="resign",M=!E&&_?.offer&&_.offer!==T,y=!_&&S==="local",C=E?"Resign as "+w+"?":M?"Draw offered":y?"Agree to a draw?":"Offer a draw?",D=E?y?w+" resigns. "+Ki(T==="w"?"b":"w")+" wins.":"You will lose this game by resignation.":M?"Your opponent offers a draw. Playing a move declines it.":y?"Confirm only if both players agree to end the game.":"The game continues unless your opponent accepts.";g(E?"resign":"draw",`<h2 id="verdictTitle">${C}</h2><p>${D}</p>
   <div class="verdictButtons"><button id="cancelAction" autofocus>${M?"Decline":"Keep playing"}</button><button class="decide" id="confirmAction">${E?"Resign":M||y?"Accept draw":"Offer draw"}</button></div>`),r.querySelector("#cancelAction").onclick=()=>{r.close(),M&&t("decline")},r.querySelector("#confirmAction").onclick=()=>{r.close(),E?e(T):t(M?"accept":"offer")}}function m(){let{winner:x,reason:_,result:T,side:S,mode:w,controller:E,moves:M}=u,y=!E&&w==="local",C=x?y||x===S?"win":"loss":"draw",D=x?y?Ki(x)+" wins":C==="win"?"Victory":"Defeat":T,N=k=>y?Ki(k):S===k?"You":E?"Opponent":"Computer",I=T==="Draw",P=k=>I?"\xBD":x===k?"1":"0",U=x||I?`<div class="scoreLine">
    <div>${eo("wk")}${N("w")}</div><b>${P("w")} <i>\u2013</i> ${P("b")}</b><div>${eo("bk")}${N("b")}</div>
   </div>`:"";g(C,`<small>Game over</small><h2 id="verdictTitle">${D}</h2>
    <p>${_} \xB7 ${Math.ceil(M/2)} ${M>0&&M<=2?"move":"moves"}</p>${U}
    <div class="verdictButtons"><button id="reviewBoard">View board</button><button class="decide" id="again">Rematch</button></div>
    <button id="resultMenu">Main menu</button>`),c=!0,r.querySelector("#again").onclick=n,r.querySelector("#resultMenu").onclick=s,r.querySelector("#reviewBoard").onclick=()=>r.close(),p()}function p(){let x=r.querySelector("#again");if(!x)return;let _=u.controller?.rematchLabel||"Rematch";x.textContent=_,x.disabled=_==="Waiting\u2026"}function b(x){let{controller:_,result:T,animating:S,side:w}=x,E=_?.offer||"",M=!!E&&E!==w,y=!!_&&!_.ready;u=x;let C=d("drawOffer"),D=d("resign"),N=d("showResult");C.hidden=D.hidden=!!T,N.hidden=!T,N.disabled=S,N.textContent=_?.rematchLabel==="Accept rematch"?"Rematch?":"Result",i.querySelector(".matchActions [data-mode]").hidden=!!_&&!T,D.disabled=y,C.disabled=y||!!E&&!M,C.classList.toggle("incoming",M),C.querySelector("em").textContent=M?"Reply":E?"Sent":"Draw",C.title=M?"Respond to draw offer":E?"Draw offer sent":"Offer a draw",D.onclick=()=>v("resign"),C.onclick=()=>v("draw"),N.onclick=m,T?c?p():(r.close(),S||m()):E!==l&&!S&&(M&&!document.querySelector("dialog[open]")&&v("draw"),l&&r.dataset.tone==="draw"&&r.close(),l=E)}return{reset:f,sync:b,notify:h}}Xe();var Ji=document.querySelector("dialog");function tm(){Ji.innerHTML=`<form><small>GAME SETTINGS</small><h2>Time per player</h2>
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
 <hr><button>Save settings</button> <button type="button">Cancel</button></form>`;let i=Ji.querySelector("#minutes"),e=Ji.querySelector("#speed");i.value=localStorage.minutes||"0",e.value=localStorage.speed==="0"?"0":["2100","3200"].includes(localStorage.speed)?"3200":"6400";let t=["playback","quality","effects"].map(n=>Ji.querySelector("#"+n));for(let n of t)n.value=localStorage[n.id]||{playback:"1",quality:"auto",effects:"full"}[n.id];Ji.querySelector("form").onsubmit=n=>{n.preventDefault(),localStorage.minutes=i.value,localStorage.speed=e.value;for(let s of t)localStorage[s.id]=s.value;Ji.close()},Ji.querySelector("[type=button]").onclick=()=>Ji.close(),Ji.showModal()}var to,Gu;function Wu(i,e=0){let t=Number(localStorage.minutes||0)*6e4;to=i||{w:t,b:t},Gu=performance.now()+e}function nm(i=0){Gu=performance.now()+i}function Ea(i,e,t=!1){if(!to||!to.w&&!to.b)return!1;let n=performance.now();for(let s of["w","b"]){let r=Math.max(0,to[s]-(e&&i===s?Math.max(0,n-Gu):0));t&&(to[s]=r);let o=document.getElementById("time"+s),a=Math.ceil(r/1e3);if(o){let l=Math.floor(a/60)+":"+String(a%60).padStart(2,"0");o.textContent!==l&&(o.textContent=l),o.classList.toggle("urgent",a<=20)}if(r===0&&i===s)return!0}return!1}function im(){let i=document.createElement("div");i.className="confetti",document.body.append(i);for(let e=0;e<54;e++){let t=document.createElement("div");i.append(t),t.animate([{transform:"translate(0,0)"},{transform:"translate("+(Math.random()-.5)*110+"vw,-"+(10+Math.random()*38)+"vh) rotate(280deg)",offset:.36},{transform:"translate("+(Math.random()-.5)*120+"vw,65vh) rotate(700deg)",opacity:0}],{duration:1600+Math.random()*900,fill:"forwards"})}setTimeout(()=>i.remove(),2600)}Xe();Xe();var gs=[["Recruit","Beginner",1,0,30,490,.65,"Learning the moves"],["Squire","Novice",1,0,35,280,.42,"Chases easy captures"],["Warrior","Easy",1,0,40,145,.25,"Attacks before defending"],["Ranger","Casual",2,0,80,125,.17,"Spots simple threats"],["Knight","Normal",2,0,110,65,.09,"Balances attack and defense"],["Sentinel","Tricky",2,1,170,48,.05,"Looks for counterattacks"],["Archmage","Hard",3,1,280,34,.025,"Sets up tactical traps"],["Marshal","Advanced",3,2,400,23,.01,"Calculates exchanges"],["Warlord","Expert",4,2,600,15,0,"Punishes loose pieces"],["High Regent","Elite",4,3,850,9,0,"Plans forcing sequences"],["Dragon King","Master",5,3,1200,4,0,"Seeks longer combinations"],["Eclipse Emperor","Legendary",6,4,1750,0,0,"Deepest search and sharpest tactics"]].map(([i,e,t,n,s,r,o,a])=>({name:i,level:e,depth:t,extension:n,ms:s,noise:r,oversight:o,style:a}));var no=document.querySelector("dialog"),Aa=()=>gs.findIndex(i=>i.level===io.level),so=()=>gs[Aa()].name,io={level:gs.some(i=>i.level===localStorage.level)?localStorage.level:"Normal"};function sm(){let i=JSON.parse(localStorage.defeatedBots||"[]"),e=Aa();return`
 <div class="rail"><h1>Play chess</h1><button id="armory" data-mode="forge">\u265C Armory</button></div>
 <div class="botPicker">
 <label for="botLevel">Computer level <strong>${e+1} / ${gs.length}</strong></label>
 <select id="botLevel" aria-label="Bot difficulty">${gs.map(({name:t,level:n},s)=>'<option value="'+n+'" '+(n===io.level?"selected":"")+">"+(s+1)+" \xB7 "+n+" \u2014 "+t+(i.includes(n)?" \u2713":"")+"</option>").join("")}</select>
 <div class="strength" aria-hidden="true">${gs.map((t,n)=>'<b class="'+(n<=e?"lit":"")+'"></b>').join("")}</div>
 <span>${gs[e].style}</span></div>
 <button class="primary" data-mode="pc"><i>\u265E</i><div>Play vs computer<span>${so()} \xB7 You play White</span></div></button>
 <button data-mode="local"><i>\u265F</i><div>Two players<span>Share this device</span></div></button>
 <button id="history">Match history</button><button id="settings">\u2699 Game settings</button>`}var rm=()=>JSON.parse(localStorage.records||"[]");function om(i,e,t,n,s){e==="pc"&&t.startsWith("Frost wins")&&(localStorage.defeatedBots=JSON.stringify([...new Set([...JSON.parse(localStorage.defeatedBots||"[]"),io.level])]));let r={played:Date.now(),opponent:n||(e==="pc"?"Bot \xB7 "+so()+" / "+io.level:"Two players"),outcome:t,reason:s,moves:i.history().join(" ")};localStorage.records=JSON.stringify([r,...rm()].slice(0,30))}function am(){no.innerHTML="<small>RECENT GAMES</small><h1>Match history</h1><button>Close</button>",no.querySelector("button").onclick=()=>no.close();let i=rm().sort((e,t)=>t.played-e.played).slice(0,30);for(let e of i){let t=document.createElement("details");t.innerHTML="<summary><strong></strong><span></span></summary><p></p>",t.querySelector("strong").textContent=e.outcome+" \xB7 "+e.opponent,t.querySelector("span").textContent=(e.reason?e.reason+" \xB7 ":"")+new Date(e.played).toLocaleString(),t.querySelector("p").textContent=e.moves||"No moves played",no.append(t)}i.length||no.insertAdjacentHTML("beforeend","<p>Finish a game to see its result and moves here.</p>"),no.showModal()}Xe();Xe();var Ca=O,qu=Ut.clamp;function Xu(i,e,t){let n=new Ca(i.s,0,0);i.shoulder.quaternion.setFromUnitVectors(n,e.normalize()),i.elbow.quaternion.setFromUnitVectors(n,t.normalize().applyQuaternion(i.shoulder.quaternion.clone().invert()))}function _s(i,e){let t=e.s>0?i.arm:i.shield;t.position.copy(e.hand.position).applyQuaternion(e.elbow.quaternion).add(e.elbow.position),t.position.applyQuaternion(e.shoulder.quaternion).add(e.shoulder.position),t.position.applyQuaternion(i.spine.quaternion).add(i.spine.position)}function vt(i,e,t,n){let s=i.spine.quaternion.clone().invert(),r=t.clone().sub(i.spine.position).applyQuaternion(s).sub(e.shoulder.position),o=e.elbow.position.length(),a=e.hand.position.length(),l=qu(r.length(),Math.abs(o-a)+.001,o+a-1e-4),c=r.normalize(),u=new Ca(e.s*.8,-1,-.22);u.addScaledVector(c,-u.dot(c)).normalize();let d=(l*l+o*o-a*a)/(2*l),h=c.clone().multiplyScalar(d).addScaledVector(u,Math.sqrt(Math.max(0,o*o-d*d))),f=c.multiplyScalar(l).sub(h),g=e.shoulder.quaternion.clone(),v=e.elbow.quaternion.clone();Xu(e,h,f),e.shoulder.quaternion.slerp(g,1-n),e.elbow.quaternion.slerp(v,1-n),_s(i,e)}function ys(i,e,t,n,s=0,r=0){let o=Math.max(.052,.34-t-n),a=qu(Math.hypot(o,e),.041,.34),l=Math.acos(qu((a*a-.15**2-.19**2)/.057,-1,1)),c=-Math.atan2(e,o)-Math.atan2(.19*Math.sin(l),.15+.19*Math.cos(l));i.thigh.rotation.set(c,0,s,"ZXY"),i.knee.rotation.x=l,i.ankle.rotation.set(r-c-l,0,-s)}function Qi(i,e=0,t=0,n=0,s=0){let{arm:r,weapon:o}=i,a=o==="Hammer",l=o==="Lance",c=o==="Staff"||o==="Scepter",u=o==="Greatsword",d=(a||u)&&i.guard==="None",h=d?.081:c?.267:.239,f=a?.598:c?.56:u?.57:.551,g=a?.036:c?.046:u?.052:.107,v=new Ca(h+.016*e,f+t*.048+s*.08,.123+(d?.056:0)-g*e);if(vt(i,i.sides[1],v,1),r.rotation.set((a?.19:l?.75:c?.08:u?.17:.31)-n*(a?.59:.3)+s*.58,a?-.51:l?.38:-.17,(d?-.73:c?-.24:-.37)+.09*e,"YXZ"),d){let m=r.position.clone().add(new Ca(0,a?.141:.094,0).applyQuaternion(r.quaternion));vt(i,i.sides[0],m,1)}else vt(i,i.sides[0],new Ca(-.221,.544+.036*t,(i.guard==="None"?.077:.167)+e*g),1);i.shield.rotation.set(-.12-n*.28,-.32,.074*e)}Xe();var Yu=new Map,lm=new Hn({vertexColors:!0,metalness:.44,roughness:.29,fog:!1});lm.onBeforeCompile=i=>{i.vertexShader=`attribute float enamel; varying float lightVein;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lightVein=enamel;`),i.fragmentShader=`varying float lightVein;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 r=reflect(-normalize(vViewPosition),normal);
 float shine=smoothstep(.87,.996,abs(dot(r,normalize(vec3(.46,.79,.44)))));
 float strip=pow(max(0.,1.-abs(r.y+.28)),19.);
 float metal=smoothstep(.024,.23,max(diffuseColor.r,diffuseColor.b));
 outgoingLight+=metal*(.08+shine*.59+strip*.27)*mix(diffuseColor.rgb,vec3(.76,.87,1.),.27);
 outgoingLight+=lightVein*(1.28*diffuseColor.rgb+vec3(.035));
 #include <opaque_fragment>`)};var $u={Sword:.442,Greatsword:.604,Hammer:.437,Lance:.746,Staff:.567,Scepter:.518};function Gc(i,e,t,n){if(e==="None")return;let s=e+n+t;Yu.has(s)||Yu.set(s,Bx(e,t,n));let r=new je(Yu.get(s),lm);return r.castShadow=!0,i.add(r),r}function Bx(i,e,t){let n=e?14019583:12694492,s=e?7967926:8549015,r=e?2504278:3219519,o=1053474,a=e?14198117:13009240,l=e?1655419:5249653,c=[],u=[],d=[];function h(T,S,w,E){let M=new it(E);for(let y of[T,S,w])c.push(...y.map(C=>C*.001)),u.push(M.r,M.g,M.b),d.push(E===t?1:0)}function f(T,S,w,E,M){h(T,S,w,M),h(T,w,E,M)}function g(T,S=12,w="y",E=0,M=0,y=0){let C=([D,N],I)=>{let P=(I+.5)*Math.PI*2/S,U=N*Math.cos(P),k=N*Math.sin(P);return w==="y"?[E+U,M+D,y+k]:[E+U,M-k,y+D]};for(let D=1;D<T.length;D++)for(let N=0;N<S;N++){let I=T[D-1],P=T[D];f(C(I,N),C(P,N),C(P,N+1),C(I,N+1),P[2])}}function v(T,S,w,E,M=2,y=n){let C=T.map(([I,P])=>new xe(I,P)),D=new la(new Hr(C),{depth:w,bevelEnabled:!!M,bevelSize:M,bevelThickness:M,bevelSegments:1}),N=D.attributes.position;for(let I=0;I<N.count;I+=3){let P=[0,1,2].map(U=>[N.getX(I+U),N.getY(I+U),S+N.getZ(I+U)]);h(...P,I<D.groups[0].count?E:y)}D.dispose()}function m(T,S,w,E,M,y,C=t){let D=[T,S+M,w],N=[T+E,S,w],I=[T,S-M,w],P=[T-E,S,w],U=[T,S,w+y];h(P,I,U,C),h(I,N,U,C),h(N,D,U,C),h(D,P,U,C)}function p(T,S,w,E){m(T,S,w,30*E,42*E,10*E,a),m(T,S,w+6*E,22*E,33*E,12*E,o),m(T,S,w+11*E,16*E,26*E,15*E)}function b(T){return[...T,...T.slice(1,-1).reverse().map(([S,w])=>[-S,w])]}function x(T,S,w,E,M=6){for(let y=0;y<M;y++){let C=y*2*Math.PI/M,D=(N,I)=>[T+N*Math.cos(C)-I*Math.sin(C),S+N*Math.sin(C)+I*Math.cos(C),w];f(D(0,0),D(.58*E,-.052*E),D(E,0),D(.58*E,.052*E),t);for(let N of[-1,1])h(D(.44*E,0),D(.68*E,.17*E*N),D(.58*E,0),t)}}if(i==="Grip"){for(let T=0;T<4;T++){let S=T*17-26,w=33-Math.abs(T-1.7)*2;g([[S-8,15],[S-8,w-3,o],[S-5,w,r],[S+4,w,r],[S+7,w-2,s],[S+8,14,o]],10),v([[-13,S-5],[8,S-6],[15,S],[8,S+5],[-13,S+5]],w-2,2,r,1,s)}v([[-18,24],[-9,35],[15,21],[27,7],[19,-2]],25,8,r,2,s)}else if(i==="Kite"||i==="Round"){if(i==="Kite"){let T=b([[0,192],[84,146],[161,128],[145,-24],[96,-118],[0,-212]]);for(let[S,w,E,M]of[[1,26,r,6],[.96,44,n,3],[.87,56,a,2],[.83,61,l,3],[.72,66,r,2]])v(T.map(([y,C])=>[S*y,S*C]),w,7,E,M,s);for(let S of[-1,1]){v([[S*124,94],[S*84,-40],[S*20,-131],[S*65,-32]],75,3,s,2,n);for(let[w,E]of[[130,103],[119,-22],[82,-90],[55,125]])m(w*S,E,58,5,6,5,a)}}else g([[28,0],[28,148,r],[38,162,s],[49,166,n],[60,153,a],[59,141,o],[65,135,n],[65,125,s],[71,108,l],[72,0,r]],32,"z");x(0,18,80,95,e?6:8),p(0,18,82,.86)}else{let T=i==="Hammer",S=i==="Lance",w=i==="Greatsword",E=T?-198:S?-286:i==="Staff"?-359:w?-159:-109;g([[E-30,0],[E-12,21,s],[E,23,n],[E+6,16,a],[87,14,o],[91,19,s],[95,0,n]]);for(let M=E+9;M<80;M+=16)g([[M,15],[M+4,17,r],[M+9,17,4534852],[M+12,15,r]],10);for(let M of[E+9,-62,60,76])g([[M,15],[M+2,19,a],[M+7,19,s],[M+9,15,n]]);if(p(0,E-9,20,.39),T){g([[78,21],[95,25,n],[103,15,a],[257,18,r],[276,25,s],[283,25,a],[293,21,o],[313,36,n],[345,39,r],[471,32,s],[488,21,a],[515,0,n]]);for(let y=0;y<7;y++)g([[115+y*19,17],[119+y*19,19,s],[121+y*19,16,a]]);let M=[[0,85],[57,85,r],[66,94,a],[78,94,n],[84,81,s],[106,76,o],[112,81,t],[118,81,r],[139,102,s],[151,104,n],[164,94,s],[164,78,o],[174,76,n],[174,0,s]];g(M,8,"z",0,416),g(M.map(([y,C,D])=>[-y,C,D]).reverse().map(([y,C],D)=>[y,C,M[M.length-D]?.[2]]),8,"z",0,416);for(let y=0;y<8;y++){let C=y*Math.PI/4,D=(N,I)=>[N*Math.cos(C)-I*Math.sin(C),416+N*Math.sin(C)+I*Math.cos(C),175];f(D(9,0),D(33,-7),D(67,0),D(33,7),y%2?a:n)}m(0,416,176,19,23,5);for(let y of[-1,1]){let C=(N,I,P)=>[y*P,416+I,N],D=[[0,90],[64,0],[0,-90],[-64,0]];for(let N=0;N<4;N++){let I=D[N],P=D[(N+1)%4];for(let[U,k,B,H]of[[1,.8,76,n],[.8,.68,82,a],[.68,.43,88,l],[.43,0,94,t]]){let Q=C(I[0]*U,I[1]*U,B),re=C(P[0]*U,P[1]*U,B),pe=C(P[0]*k,P[1]*k,B+6),he=C(I[0]*k,I[1]*k,B+6);f(...y>0?[Q,re,pe,he]:[re,Q,he,pe],H)}}}}else if(i==="Staff"||i==="Scepter"){let M=i==="Staff",y=M?464:431;g([[80,16],[104,23,n],[122,14,a],[y-157,11,r],[y-145,20,s],[y-130,22,a],[y-108,18,l],[y-85,38,n],[y-73,36,a],[y-29,0,r]]);for(let C of[-1,1]){let D=M?[[0,-88],[46,-61],[79,-2],[79,46],[51,96],[74,81],[109,21],[98,-48],[48,-102]]:[[0,-98],[29,-57],[54,7],[89,44],[83,-28],[48,-89]];v(D.map(([N,I])=>[C*N,y+I]),-10,20,r,5,n),v(D.map(([N,I])=>[C*N*.94,y+I*.91]),16,2,a,1),m(C*79,y-19,20,11,27,8)}if(!M)for(let C=-2;C<=2;C++){let D=C*21;v([[D-8,y+35],[D*1.48,y+110-Math.abs(C)*14],[D+9,y+35]],-5,10,a,2,n)}g([[-64,0],[-22,37,t],[12,32,l],[67,0,t]],6,"y",0,y),p(0,y-91,36,.68)}else{S&&g([[76,21],[110,28,a],[137,16,s],[417,10,r],[444,19,n],[459,17,a],[474,23,s],[495,0,n]]);let M=S?470:93,y=$u[i]*1e3-M,C=w?43:S?34:31,D=S?[[0,-23],[40,-4],[65,63],[26,38],[0,49]]:[[0,-26],[50,-6],[104,17],[127,52],[85,36],[45,19],[0,36]],N=w?1:.78;v(b(D).map(([U,k])=>[U*N,M+k*N]),-14,28,r,4,n);for(let U of[-1,1])m(U*(S?35:72)*N,M+(S?24:14)*N,19,8,9,6,a);let I=S?[[0,.34],[.32,1.21],[.44,.85],[1,0]]:[[0,1.08],[.14,1.22],[.22,.88],[.74,.72],[1,0]],P=[[-1,0],[-.68,9],[-.28,14],[-.13,11],[.13,11],[.28,14],[.68,9],[1,0]];for(let U of[-1,1])for(let k=1;k<I.length;k++)for(let B=1;B<P.length;B++){let H=(Q,re)=>{let[pe,he]=I[Q],[me,Ce]=P[re];return[U*me*C*he,M+pe*y,U*Ce*Math.min(1,he*1.35)]};f(H(k-1,B-1),H(k-1,B),H(k,B),H(k,B-1),[n,s,r,t,l,s,n][B-1])}p(0,M+8,19,w?1.23:.92);for(let U=0;U<3;U++)m(0,M+55+24*U,16,7,9,3,U===1?a:t)}}let _=new St;for(let[T,S,w]of[["position",c,3],["color",u,3],["enamel",d,1]])_.setAttribute(T,new gt(S,w));return _.computeVertexNormals(),_}Xe();var ir={p:"Pawn",n:"Knight",b:"Bishop",r:"Rook",q:"Queen",k:"King"},kx={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B",k:"\u265A"},zx={p:"Sword",n:"Sword",b:"Staff",r:"Hammer",q:"Scepter",k:"Greatsword"},cm={Frost:"#2bcaff",Eclipse:"#af57ff",Jade:"#1ee5a6",Amethyst:"#b181ff",Sun:"#ffbf44",Rose:"#ff68ac"},hm=i=>({dye:i[0]==="w"?"Frost":"Eclipse",weapon:zx[i[1]],crest:"Original",shield:i[1]==="p"?"Kite":i[1]==="r"?"Round":"None",size:100,name:""}),Sn=JSON.parse(localStorage.crownModels||'{"items":[],"active":{}}'),Wc=i=>Sn.items.find(e=>e.id===Sn.active[i]&&e.key===i)||hm(i),um=i=>cm[i.dye],Bt="wr",tn;function dm(i,e,t){function n(){e(Bt,tn)}function s(){let r=(u,d,h)=>"<label>"+d+'<select id="'+u+'">'+h.map(f=>"<option"+(tn[u]===f?" selected":"")+">"+f+"</option>").join("")+"</select></label>";i.innerHTML=`<div class="rail"><small>ARMORY</small><button data-mode="">\u2190 Menu</button></div>
 <div class="levels">${["Frost","Eclipse"].map((u,d)=>'<button data-team="'+"wb"[d]+'" aria-pressed="'+("wb"[d]===Bt[0])+'">'+u+"</button>").join("")}</div>
 <div class="classes">${Object.keys(ir).map(u=>'<button data-piece="'+u+'" aria-label="'+ir[u]+'" title="'+ir[u]+'" aria-pressed="'+(Bt[1]===u)+'">'+kx[u]+"</button>").join("")}</div>
 <div class="rail"><h1>${ir[Bt[1]]}</h1><button id="march">\u25B6 Walk</button></div>
 <div class="swatches">${Object.entries(cm).map(([u,d])=>'<button aria-label="'+u+' armor" title="'+u+'" data-dye="'+u+'" style="--dye:'+d+'" aria-pressed="'+(tn.dye===u)+'"></button>').join("")}</div>
 <div class="fields">${r("weapon","Weapon",["Sword","Greatsword","Lance","Hammer","Staff","Scepter"])}${r("crest","Helmet",["Original","Wings","Horns","Halo"])}${r("shield","Guard",["None","Kite","Round"])}
 <label>Build<input id="size" type="range" min="85" max="115" value="${tn.size}"></label></div>
 <input id="design" aria-label="Design name" maxlength="24" placeholder="Name your design">
 <div class="rail actions"><button class="primary" id="save">Save & equip</button><button id="restore">Default</button></div>
 <div class="rail"><select id="saved" aria-label="Saved designs"><option value="">My designs (${Sn.items.length})</option></select><button id="remove">Delete</button></div>
 <span id="notice" role="status">Saved on this device. Choose a design to edit it.</span>`;let o=u=>i.querySelector("#"+u),a=o("saved");for(let u of Sn.items)a.add(new Option(ir[u.key[1]]+" \xB7 "+u.name+(Sn.active[u.key]===u.id?" \u2713":""),u.id));a.value=tn.id||"",o("remove").disabled=!tn.id,o("design").value=tn.name,o("design").oninput=u=>tn.name=u.target.value;function l(u,d=Wc(u)){Bt=u,tn={...d},s(),n()}a.onchange=()=>{let u=Sn.items.find(d=>d.id===a.value);u?l(u.key,u):l(Bt,hm(Bt))},i.querySelectorAll("[data-team]").forEach(u=>u.onclick=()=>l(u.dataset.team+Bt[1])),i.querySelectorAll("[data-piece]").forEach(u=>u.onclick=()=>l(Bt[0]+u.dataset.piece)),i.querySelectorAll("[data-dye]").forEach(u=>u.onclick=()=>{tn.dye=u.dataset.dye,s(),n()});for(let u of["weapon","shield","crest","size"])o(u).oninput=d=>{tn[u]=u==="size"?Number(d.target.value):d.target.value,n()};o("march").onclick=t;let c=()=>localStorage.crownModels=JSON.stringify(Sn);o("save").onclick=()=>{let u=tn.name.trim()||tn.dye+" "+ir[Bt[1]],d=Sn.items.find(g=>g.key===Bt&&g.name===u),h=d?.id||Date.now().toString(36),f={...tn,name:u,id:h,key:Bt};d?Object.assign(d,f):Sn.items.push(f),Sn.active[Bt]=h,c(),l(Bt,f),o("notice").textContent="Equipped for "+(Bt[0]==="w"?"Frost":"Eclipse")+" \xB7 "+ir[Bt[1]]+". Rename to save a copy."},o("restore").onclick=()=>{delete Sn.active[Bt],c(),l(Bt)},o("remove").onclick=()=>{if(tn.id){if(o("remove").textContent==="Delete"){o("remove").textContent="Confirm";return}Sn.items=Sn.items.filter(u=>u.id!==tn.id),Sn.active[Bt]===tn.id&&delete Sn.active[Bt],c(),l(Bt)}}}tn={...Wc(Bt)},s(),n()}var ro={};async function pm(){await Promise.all(["w","b"].flatMap(i=>[..."prnbqk"].map(async e=>{let t=i+e,[n,s]=await Promise.all([fetch("./assets/"+t+".bin").then(c=>{if(!c.ok)throw Error(t);return c.arrayBuffer()}),new da().loadAsync("./assets/"+t+".webp")]),r=new DataView(n).getUint32(0,!0),o=new Int16Array(n,4,r*8),a=new St,l=0;for(let[c,u]of[["position",3],["normal",3],["uv",2]]){let d=new Float32Array(u*r);for(let h=0;h<r;h++)for(let f=0;f<u;f++)d[u*h+f]=o[h*8+l+f]/28e3;a.setAttribute(c,new Dt(d,u)),l+=u}a.setIndex(new Dt(new Uint16Array(n,4+r*16),1)),s.anisotropy=4,s.colorSpace=Lt,ro[t]={geo:a,map:s}})))}async function mm(){let i=await fetch("./assets/board.bin");if(!i.ok)return;let e=await i.arrayBuffer(),t=new DataView(e),n=0;for(let s of"wb")for(let r of"prnbqk"){let o=t.getUint32(n,!0);n+=4,ro[s+r].indices=new Dt(new Uint16Array(e,n,o),1),n+=o*2}}function gm(i,e){let t=ro[i.key];if(e&&t.indices&&!t.proxy){t.proxy=new St;for(let[n,s]of Object.entries(t.geo.attributes))t.proxy.setAttribute(n,s);t.proxy.setIndex(t.indices)}i.mesh.geometry=e&&t.proxy?t.proxy:t.geo}var Vx={wp:[.725,.397],wr:[.7,.469],wn:[.693,.427],wb:[.69,.422],wq:[.713,.431],wk:[.683,.425],bp:[.717,.441],br:[.697,.478],bn:[.688,.42],bb:[.696,.433],bq:[.714,.427],bk:[.7,.412]},nn=Ut.smoothstep;function Hx(i,e){let[t,n]=Vx[i],s=ro[i].geo,r=[];function o(d,h,f,g){let v=new kr;return d.add(v),v.position.set(h,f,g),r.push(v),v}let a=o(e,0,0,0),l=[-1,1].map(d=>{let h=o(a,.097*d,.425,0),f=o(h,.009*d,-.15,0),g=o(a,d*.142,t,0),v=o(g,d*(n*.65-.142),0,0),m=o(v,d*n*.245,0,0);return{thigh:h,knee:f,shoulder:g,elbow:v,hand:m,s:d}}),c=o(a,0,.45,0),u=o(c,0,.333,0);for(let d of l)c.add(d.shoulder),d.shoulder.position.y-=.45,d.ankle=o(d.knee,0,-.19,0);if(!s.attributes.skinIndex){let d=s.attributes.position;for(let g of[-1,1]){let v=new O,m=0;for(let p=0;p<d.count;p++)d.getX(p)*g>n*.89&&(v.add(new O().fromBufferAttribute(d,p)),m++);if(m){v.divideScalar(m);for(let p=0;p<d.count;p++){let b=d.getX(p)*g,x=nn(b,n*.46,n*.897);x!==0&&(d.setY(p,d.getY(p)-(v.y-t)*x),d.setZ(p,d.getZ(p)-v.z*x))}}}let h=new Uint16Array(d.count*4),f=new Float32Array(h.length);for(let g=0;g<d.count;g++){let v=d.getX(g),m=d.getZ(g),p=Math.abs(v),b=d.getY(g),x=v<0?1:6,_=g*4;if(b<.47){let S=(1-.84*Math.max(nn(Math.abs(m),.06,.095)*nn(b,.26,.32)*(1-nn(p,.048,.086)),nn(-m,.062,.105)*nn(b,.13,.21)))*nn(p,0,.048),w=(1-nn(b,.31,.46))*S,E=1-nn(b,.24,.31);h[_+1]=x,h[_+2]=x+1,f[_]=1-w,f[_+1]=w*(1-E),f[_+2]=w*E;let M=1-nn(b,.063,.13);h[_+3]=v<0?13:14,f[_+3]=f[_+2]*M,f[_+2]*=1-M}else{let T=nn(p,.123,.211)*(1-nn(Math.abs(b-t),.064,.132)),S=nn(p,n*.6,n*.697),w=nn(p,n*.795,n*.87);if(h[_+1]=x+2,h[_+2]=x+3,h[_+3]=x+4,f[_]=1-T,f[_+1]=T*(1-S),f[_+2]=T*S*(1-w),f[_+3]=T*w,h[_]=11,b>.765&&p<.138){let E=nn(b,.765,.824)*(1-nn(p,.1,.138));h[_+3]=12,f[_+3]=f[_]*E,f[_]-=f[_+3]}b<.55&&(h[_+3]=0,f[_+3]=f[_]*(1-nn(b,.47,.55)),f[_]-=f[_+3])}}s.setAttribute("skinIndex",new Dt(h,4)),s.setAttribute("skinWeight",new Dt(f,4))}return e.updateMatrixWorld(!0),{sides:l,spine:c,head:u,skeleton:new $o(r)}}var Zu=new Map;function Ku(i,e,t=!1){let n=i+e+(t?"_fall":"");if(Zu.has(n))return Zu.get(n);let s=new Hn({map:ro[i].map,side:Ht,roughness:.48,metalness:.16,fog:!1});return s.userData.burn={value:0},s.userData.power={value:1},s.onBeforeCompile=r=>{r.uniforms.burn=s.userData.burn,r.uniforms.power=s.userData.power,r.vertexShader=`varying vec3 restPoint;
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
 }`)},Zu.set(n,s),s}var Gx=new Vn,Wx=new en(1,1,1,10),qx=new en(0,1,1,8),_m=new Uint8Array(4096*4);for(let i=0;i<4096;i++){let e=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5);_m.set([255,255,255,Math.round(255*(1-nn(e,9,32)))],i*4)}var Qu=new ki(_m,64,64);Qu.magFilter=On;Qu.needsUpdate=!0;var Xx=new ci(1.29,32),Yx=new _t({map:Qu,color:198425,transparent:!0,opacity:.66,depthWrite:!1}),$x=[14848255,7793407].map(i=>new _t({color:i})),fm=new hi(1,.052,6,32),Ju=new Map;function Zx(i,e,t){if(!Ju.has(e)){let s=function(r,o,a,l,c,u,d,h,f=0){let g=new je(r,{color:new it(o)});return g.position.set(a,l,c),g.scale.set(u,d,h),g.rotation.z=f,n.add(g),g},n=new mt;t(s),n.children.length&&Zi(n,"equipment"+e),Ju.set(e,n)}i.add(Ju.get(e).clone())}function ym(i,e){let t=i[1],n=um(e),s=i[0]==="w",r=new mt,o=new mt;r.add(o);let{sides:a,spine:l,head:c,skeleton:u}=Hx(i,o),d=new Yo(ro[i].geo,Ku(i,n));r.dissolve=_=>{_>0&&d.material.userData.burn.value===0&&(d.material=Ku(i,n,!0)),d.material.userData.burn.value=_},d.castShadow=!0,d.frustumCulled=!1,d.bind(u,new lt),o.add(d);let h=new mt,f=new mt,g=new mt;o.add(h,f,g);let v={p:.95,r:1.29,n:1.19,b:1.29,q:1.37,k:1.46}[t];o.scale.set(v*e.size/100,v,v),Object.assign(r,{t,key:i,dye:n,body:o,arm:h,shield:f,base:g,sides:a,mesh:d,spine:l,head:c,guard:e.shield,legs:a.map(_=>_.thigh),weapon:e.weapon});let m=s?14872063:11577036,p=s?5267847:4470102,b=new je(Xx,Yx);b.rotation.x=-Math.PI/2,b.position.y=.009,b.scale.set(.35,.32,1),r.add(b),r.shadow=b;let x=new je(fm,$x[Number(s)]);return x.rotation.x=Math.PI/2,x.position.y=.014,x.scale.setScalar(.296/v),g.add(x),Zx(c,n+e.crest+i[0],_=>{for(let T of[-1,1]){if(e.crest==="Wings")for(let S=0;S<4;S++)_(Gx,S%2?m:n,T*(.098+S*.018),.906+S*.018,-.02,.023,.105,.034,-T*(.3+S*.21));e.crest==="Horns"&&(_(Wx,p,T*.118,.908,0,.036,.116,.036,-T*1.12),_(qx,m,T*.171,.99,0,.038,.155,.037,-T*.19))}e.crest==="Halo"&&(_(fm,n,0,1.054,0,.155,.155,.155).rotation.x=1.37)}),c.children[0].position.y=-.783,Gc(h,e.weapon,s,n),r.glove=Gc(h,"Grip",s,n),a[1].hand.scale.x=.19,Gc(f,e.shield,s,n),t==="r"&&f.scale.set(1.46,1.75,1),r.power=_=>{d.material=Ku(i,n,!0),d.material.userData.power.value=_,r.spent||(r.spent=h.children[0].material.clone(),h.children[0].material=r.spent),r.spent.color.setScalar(.065+.935*_)},r.tip=$u[e.weapon],Qi(r),r}Xe();var $c=uh(qc());Xe();Xe();var Jx=new O(0,1,0),xs=Ut.smoothstep,Qx=matchMedia("(prefers-reduced-motion: reduce)");function vm(i,e){for(let t of e){let n=t.last?.07:.044,s=(i-t.at)/n;if(Math.abs(s)<1)return i-n*s*(1-s*s)**2*(t.last?.88:.55)}return i}var jx={level:[.33,1,.39,-.19,.1],siege:[.12,1.04,.49,-.35,.06],vault:[-.22,1.13,.56,-.22,.02],low:[-.31,1.08,.31,-.25,.05],speed:[.29,1.05,-.62,.39,.085],hero:[-.26,1.09,.7,-.37,.06],spell:[.4,1.14,.79,-.48,.08],sky:[.69,1.19,-1.04,.56,.01],orbit:[.27,1.13,1.12,-.56,.08],flank:[.06,1.02,-.73,.42,.05],high:[.89,1.14,.42,-.27,.11],storm:[-.1,1.15,-.95,.48,.025]};function xm(i,e,t,n,s){let{a:r,d:o,plan:a}=i,[l,c,u,d,h]=jx[a.camera],f=Qx.matches||a.reduced,g=xs(e,0,.097)*(1-xs(e,.917,1)),v=xs(e,.54,.712)*(1-xs(e,.726,.806)),m=xs(e,.722,.826),p=xs(e,.849,.915),b=f?0:(d+u*xs(e,.09,.85)+.06*Math.sin(e*8))*a.flip,x=t.mid.clone(),_=t.liftA+t.liftD,T="bqrk".includes(r.t)||"bqkr".includes(o.t);x.y+=.042*v-.026*m+(T?.123:.034),x.lerp(r.position.clone().setY((a.victory==="raise"?.735:.587)*r.body.scale.y),p);let S=Math.max(r.body.scale.y+t.liftA,o.body.scale.y+t.liftD),w=1.19+.29*_,E=Math.max((T?2.65:2.4)*S,(r.position.distanceTo(o.position)+w)*1.74/n.aspect),M=Math.max(r.body.scale.y*(a.victory==="raise"?2.83:2.42),1.84/n.aspect),y=Ut.lerp(E*c*(1-h*v+.09*m),M,p),C=t.side.clone().negate().applyAxisAngle(Jx,b),D=x.clone().addScaledVector(C,y);if(D.y+=f?.43:Math.max(-x.y+.17,l+.28*_+.39*m-.52*p),!f&&!t.miss&&t.age>=0){let N=(1-xs(t.age,0,.038))*(t.heavy?.041:t.last?.026:.012);D.addScaledVector(t.axis,Math.cos(382*e)*N),D.y+=N*Math.sin(457*e)}return n.position.lerp(D,g),s.lerp(x,g),g}Xe();Xe();var ed=uh(qc());Xe();var ju=new Map;function Pn(i,...e){let t=["spine","arm"].map((s,r)=>{let o=e.flatMap(a=>new un().setFromEuler(new Bn(...a.slice(r*3,r*3+3),"YXZ")).toArray());return new Hi(s+".quaternion",[0,.36,.68,1],o)}),n=new ua(i,1,t);ju.set(i,n.tracks.map(s=>s.createInterpolant()))}Pn("cut",[0,.08,0,.4,0,-.4],[-.15,.84,-.26,-.65,0,-1.5],[.25,-.6,.13,1.2,0,.24],[.15,-.9,.28,1.6,0,1.1]);Pn("reverse",[0,-.2,0,.38,0,-.4],[.1,-.88,.23,1,0,1.47],[.2,.43,-.12,1.46,0,-.34],[.08,.71,-.23,1.1,0,-1.27]);Pn("low",[.1,.1,0,.8,0,-.41],[.46,.65,-.22,2.33,0,-.78],[.32,-.45,.12,1.12,0,.22],[-.14,-.75,.1,.3,0,.7]);Pn("point",[0,0,0,.49,0,-.4],[-.16,.61,-.09,1.55,0,-.34],[.39,-.56,.04,1.48,0,.09],[.25,-.48,.12,1.61,0,.08]);Pn("overhead",[0,0,0,.26,0,-.3],[-.4,.38,-.12,-1.1,-.3,-.62],[.51,-.3,.24,1.8,0,.03],[.67,-.44,.19,2.29,0,.03]);Pn("ram",[.16,0,0,.3,0,-.6],[.33,-.46,-.2,.15,.3,-.9],[.37,.43,.17,.22,.4,-1],[.26,.61,.17,.36,.2,-.9]);Pn("invoke",[0,.1,0,.08,0,-.31],[-.22,.38,-.12,-.36,0,-.49],[.14,-.29,.06,.85,0,.12],[.21,-.38,.05,1.1,0,.17]);Pn("ascend",[0,0,0,.23,0,-.25],[-.24,-.39,.21,-.25,0,-1.2],[-.15,.25,.05,.09,0,-.15],[.11,.41,.02,.28,0,.05]);Pn("broken",[0,0,0,.4,0,-.4],[-.53,.17,.23,1.35,0,-.71],[.49,.07,.35,1.73,0,-1.4],[.37,-.11,.4,2,0,-1]);Pn("kneel",[0,0,0,.31,0,-.4],[-.08,-.2,.13,.86,0,-.31],[.24,.05,.13,1.25,0,-.61],[.41,.04,.09,1.46,0,-.57]);Pn("salute",[.2,-.28,.1,1,0,-.7],[-.09,.21,-.09,.41,0,.1],[-.14,.17,-.05,.01,0,.25],[0,0,0,.12,0,.1]);Pn("land",[.36,-.41,.22,1.7,0,-.65],[.49,-.69,.23,2,0,-1],[.23,-.48,.14,1.44,0,-1.06],[0,-.16,.07,.59,0,-.82]);Pn("lower",[.2,-.25,.1,.85,0,.5],[.14,.33,-.04,1.55,0,-.6],[.05,.24,-.04,2.27,0,-.4],[0,.17,0,2.16,0,-.4]);Pn("raise",[.1,.14,.12,.72,0,-.63],[-.01,.21,-.1,.06,0,-.4],[-.25,.45,-.15,-.33,0,-.44],[-.18,.32,-.1,-.05,0,-.32]);var eM={riposte:"reverse",staff:"reverse",spin:"reverse",cross:"reverse",rise:"low",joint:"low",sweep:"low",thrust:"point",dash:"point",punch:"point",pierce:"point",bash:"ram",charge:"ram",catch:"ram",vault:"overhead",crush:"overhead",slam:"overhead",cleave:"overhead",thunder:"overhead",dive:"overhead",seal:"ascend",nova:"ascend",storm:"ascend",duality:"ascend",meteor:"ascend",bind:"ascend"},Mm=new un;function sr(i,e,t,n=1){let[s,r]=ju.get(e);i.spine.quaternion.slerp(Mm.fromArray(s.evaluate(t)),n),i.arm.quaternion.slerp(Mm.fromArray(r.evaluate(t)),n)}function bm(i,e,t){let n=eM[i]??(t?"invoke":"cut");return[t||!["cut","reverse","low"].includes(n)?n:e==="Lance"?"point":e==="Hammer"&&i==="cut"?"overhead":n,n,t?"invoke":"cut"].find(r=>ju.has(r))}var td=new Map,tM={w:{storm:3586815,arcane:16761936,spark:15858431,trail:13759999,stone:9296639},b:{storm:16720966,arcane:12608511,spark:16738366,trail:7156060,stone:16068931}},ji=i=>tM[i.key[0]],nM=i=>["bolt","blades","seal","chain","beam","nova","shatter","duality","storm","bind","burst","meteor","prism","lance","pierce"].includes(i),es=i=>"kn".includes(i.t)?ji(i).storm:"qb".includes(i.t)?ji(i).arcane:i.t==="r"?ji(i).stone:ji(i).spark;function ht(i,e,t,n,s,...r){let o=td.get(i)||[],a=r.map(([l,c,u,d,h,f,g=0],v)=>({at:l/100,actor:c,move:u,reply:d,angle:h*Math.PI/180,range:f,push:g,last:v===r.length-1}));o.push({id:i+"-"+(o.length+1),title:e,entrance:t,camera:n,victory:s,beats:a}),td.set(i,o)}ht("pp","Infantry Duel","march","level","salute",[20,"d","cut","shield",-9,,.23],[34,"a","riposte","shield",6,,.12],[47,"d","thrust","parry",19,,.25],[58,"a","bash","shield",34,,.1],[72,"a","rise","ribs",46]);ht("pb","Warrior Against Magic","brace","siege","lower",[22,"d","bolt","shield",6,1.83],[39,"a","cut","ward",12],[54,"d","staff","shield",-11,,.18],[72,"a","thrust","focus",-28]);ht("nr","Thunder Against Stone","circle","vault","land",[22,"d","bash","sidestep",-38,,.34],[38,"a","dash","shield",-78,,.28],[52,"d","punch","duck",-106,,.5],[72,"a","vault","shoulder",-162]);ht("pp","The Shield Bind","brace","flank","lower",[22,"a","thrust","parry",12],[37,"d","riposte","duck",28,,.26],[54,"a","bash","shield",-4,,.08],[72,"a","cut","shoulder",-24]);ht("pp","Turning the Blade","flank","speed","raise",[21,"d","sweep","sidestep",-24,,.28],[35,"a","cut","shield",-43],[48,"d","cut","shield",-29,,.12],[59,"a","riposte","deflect",-12],[72,"a","thrust","focus",5]);ht("pn","Underdog Victory","ambush","speed","land",[21,"d","dash","sidestep",18,,.61],[36,"d","cut","shield",35,,.46],[55,"a","bash","parry",52,,.21],[72,"a","rise","ribs",72]);ht("pr","Giant Slayer","flank","low","salute",[24,"d","crush","evade",-26,,.24],[41,"a","cut","shield",-58],[54,"d","bash","sidestep",-87,,.19],[72,"a","joint","joint",-134]);ht("pq","Impossible Victory","brace","orbit","raise",[21,"d","bind","trapped",-5,2.03],[36,"a","riposte","ward",-18],[53,"d","blades","shield",-31,1.42],[72,"a","rise","focus",-57]);ht("pk","Fall of a Monarch","rush","hero","lower",[24,"d","thunder","shield",6,,.26],[41,"d","cleave","duck",21,,.41],[56,"a","riposte","deflect",36],[72,"a","thrust","ribs",48]);ht("np","Lightning Execution","rush","speed","lower",[21,"a","dash","shield",-16],[34,"d","thrust","evade",-31,,.22],[46,"a","cut","parry",-47],[57,"a","riposte","shield",-57],[72,"a","cross","ribs",-85]);ht("nn","Elite Sword Duel","circle","speed","land",[19,"a","dash","parry",19],[31,"d","riposte","deflect",38,,.26],[44,"a","spin","duck",59],[57,"d","rise","parry",87,,.26],[72,"a","cross","shoulder",116]);ht("nn","The Passing Cut","ambush","flank","salute",[20,"d","dive","sidestep",-26,,.48],[34,"a","thrust","deflect",-55],[48,"d","spin","parry",-74,,.35],[59,"a","rise","parry",-98],[72,"a","dash","ribs",-134]);ht("nn","Split Second","flank","high","raise",[22,"a","spin","parry",-28],[38,"d","dash","duck",6,,.52],[53,"d","cut","deflect",39,,.24],[72,"a","dive","focus",74]);ht("nb","Speed Against Sorcery","flank","siege","land",[19,"d","bolt","sidestep",22,2.47],[35,"d","bolt","evade",-12,1.87],[53,"a","dash","ward",14],[72,"a","spin","focus",49]);ht("nq","Arcane Blade Duel","rush","orbit","salute",[22,"d","blades","deflect",-27,2.21],[37,"d","blades","parry",-52,1.69],[54,"a","spin","ward",-71],[72,"a","thrust","ribs",-94]);ht("nk","Lightning Rebellion","circle","storm","lower",[21,"d","thunder","parry",34,,.34],[36,"a","rise","deflect",59],[52,"d","cleave","sidestep",81,,.27],[72,"a","dash","focus",126]);ht("bp","Celestial Judgment","invoke","high","salute",[22,"d","thrust","ward",-7,,.58],[38,"a","seal","snare",-22,1.64],[54,"d","cut","ward",-25,,.39],[72,"a","burst","ribs",-12,1.93]);ht("bn","Magic Against Speed","ambush","speed","lower",[23,"d","dash","ward",25,,.72],[38,"a","staff","parry",53,,.47],[54,"a","seal","stagger",64,1.54],[72,"a","beam","focus",86,2.36]);ht("bb","Sorcerer's Duel","float","orbit","raise",[22,"d","bolt","ward",-12,2.25],[37,"a","seal","absorb",-26,1.92],[54,"d","beam","clash",-43,2.37],[72,"a","duality","focus",-64,2.23]);ht("br","Breaking the Fortress","charge","low","raise",[19,"a","bolt","shield",6,2.23,.16],[34,"d","bash","ward",19,,.58],[51,"a","chain","trapped",29,1.52,.44],[72,"a","beam","shoulder",34,2.08,.28]);ht("bq","Battle of Supreme Magic","float","spell","salute",[18,"d","blades","ward",18,2.47],[32,"a","beam","absorb",32,2.24],[46,"d","prism","clash",48,2.56],[57,"a","seal","ward",55,1.83],[72,"a","meteor","focus",71,2.43]);ht("bk","Divine Reckoning","brace","storm","raise",[23,"d","storm","ward",-27,2.09],[42,"d","thunder","absorb",-33,,.38],[56,"a","bind","snare",-49,1.82],[72,"a","lance","focus",-62,2.56]);ht("rp","Fortress Crush","march","low","raise",[23,"d","cut","shield",11,,.21],[42,"a","bash","shield",16],[57,"d","thrust","shield",24,,.11],[72,"a","crush","shoulder",29]);ht("rn","Stopping the Lightning","ambush","flank","land",[21,"d","dash","shield",-29,,.64],[38,"d","spin","shield",-61,,.45],[54,"a","catch","trapped",-75,,.32],[72,"a","sweep","ribs",-88]);ht("rb","Stone Against Magic","brace","siege","lower",[21,"d","bolt","shield",-8,2.38],[37,"d","beam","shield",-14,1.7],[54,"a","bash","ward",-19],[72,"a","slam","ribs",-28]);ht("rr","Clash of Titans","charge","low","raise",[22,"a","bash","shield",-6,,.39],[36,"d","punch","shield",8,,.33],[48,"a","punch","shield",18,,.12],[59,"d","charge","shield",22,,.35],[72,"a","crush","shoulder",34]);ht("rr","The Broken Wall","march","hero","land",[23,"d","bash","shield",16,,.28],[39,"a","sweep","shield",-3],[55,"a","charge","stagger",-22],[72,"a","slam","ribs",-43]);ht("rq","Fortress Breakthrough","rush","storm","salute",[18,"d","blades","shield",18,2.59],[35,"d","nova","shield",31,1.91],[53,"a","charge","ward",45],[72,"a","bash","ribs",49]);ht("rk","Siege of the Throne","march","hero","raise",[21,"d","storm","shield",-7,2.6],[39,"d","thunder","shield",-24,,.24],[58,"a","punch","parry",-32],[72,"a","cleave","shoulder",-43]);ht("qp","Royal Arcane Execution","invoke","level","lower",[22,"a","seal","shield",8,1.96],[39,"d","thrust","ward",16,,.58],[53,"a","bind","snare",25,1.62],[72,"a","pierce","focus",31,1.29]);ht("qn","Arcane Trap","ambush","high","salute",[21,"d","dash","ward",-33,,.65],[39,"d","spin","evade",-68,,.49],[55,"a","chain","trapped",-81,1.76,.23],[72,"a","burst","ribs",-88,2.34]);ht("qb","Supreme Sorcery","float","orbit","raise",[21,"d","beam","absorb",23,2.27],[34,"a","blades","ward",43,1.83],[49,"d","bolt","clash",66,2.23],[59,"a","prism","ward",79,2.01],[72,"a","nova","focus",94,2.13]);ht("qr","Magic Against the Fortress","float","sky","lower",[22,"d","charge","evade",-27,,.62],[37,"a","blades","shield",-62,1.96,.32],[54,"a","prism","stagger",-94,2.32],[72,"a","burst","shoulder",-119,1.87]);ht("qq","Battle of Empresses","sky","sky","raise",[21,"d","prism","ward",-23,2.45],[39,"a","blades","absorb",-45,2.14],[55,"d","duality","clash",-68,2.47],[72,"a","nova","focus",-94,2.42]);ht("qq","Orbit of Crowns","sky","orbit","salute",[19,"a","blades","ward",22,1.92],[33,"d","bind","snare",46,2.27],[47,"a","shatter","clash",68,2.57],[59,"d","beam","absorb",82,2.21],[72,"a","prism","ribs",105,1.83]);ht("qk","Fall of the Thunder Emperor","float","storm","raise",[24,"d","storm","absorb",12,2.54],[42,"d","thunder","ward",36,,.47],[55,"a","prism","deflect",53,1.73],[72,"a","shatter","focus",76,2.48]);ht("kp","Royal Judgment","march","hero","salute",[25,"d","thrust","parry",-13,,.35],[44,"a","cut","shield",-18],[57,"a","rise","deflect",-27],[72,"a","thunder","shoulder",-32]);ht("kn","Thunder Sword Duel","ambush","speed","raise",[19,"d","dash","parry",25,,.57],[31,"d","riposte","deflect",47,,.49],[44,"a","cut","parry",62],[56,"d","spin","parry",87,,.37],[72,"a","thunder","ribs",104]);ht("kb","Thunder Against Celestial Magic","brace","storm","lower",[22,"d","seal","parry",-7,2.1],[39,"d","beam","deflect",-18,1.72],[55,"a","storm","ward",-31,1.44],[72,"a","thunder","focus",-39]);ht("kr","Clash of Giants","charge","low","land",[21,"d","bash","parry",21,,.43],[36,"a","thunder","shield",37],[53,"d","crush","deflect",48,,.27],[72,"a","cleave","shoulder",61]);ht("kq","Storm Against Arcane Power","flank","hero","raise",[19,"d","blades","deflect",-18,2.43],[34,"d","prism","parry",-33,2.17],[49,"a","storm","ward",-45,1.89],[59,"a","storm","stagger",-52,1.5],[72,"a","thunder","focus",-59]);ht("kk","Battle of Monarchs","march","storm","salute",[19,"a","thunder","parry",12],[32,"d","cleave","deflect",24,,.34],[45,"a","riposte","parry",39],[57,"d","storm","absorb",48,1.84],[72,"a","thunder","shoulder",58]);function nd(i,{preview:e=!1,ordinal:t=0,important:n=!1,options:s=localStorage}={}){let{a:r,d:o}=i,a=r.t+o.t;if(o.t==="k"&&!e)throw Error("Kings are preview opponents only");let l=td.get(a);if(!l)throw Error("Unknown duel "+a);let c=l[t%l.length],u=i.from.distanceTo(i.to),d=ed.default.tier(r.t,o.t,u,n),h=["3200","2100"].includes(s.speed),f=Number(s.playback)||1,g=ed.default.battle(d,h,f),v=s.effects==="low"||s.quality==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches,m=c.beats.map(b=>{let x=i[b.actor],_=x===r?o:r,T=["bash","charge","catch"].includes(b.move),S=T&&x.guard!=="None",w=T&&!S?"punch":b.move,E=b.reply==="shield"&&_.guard==="None"?"parry":b.reply,M=nM(w),y=["sidestep","duck","evade"].includes(E),C=x.weapon==="Hammer"||x.t==="r";return{...b,source:x,victim:_,move:w,reply:E,magic:M,miss:y,heavy:C,shieldDrive:S,clip:bm(w,x.weapon,M),sound:y?"air":M?"spell":C?"crush":E==="shield"?"guard":"steel",tint:M&&w!=="storm"?ji(x).arcane:es(x)}}),p=Math.min(2.65,Math.max(1.44,u*.37)+(c.entrance==="circle"?.45:0));return{...c,beats:m,opening:p,duration:g,tier:d,reduced:v,preview:e,flip:r.key[0]==="b"?-1:1}}Xe();var Xc=[[.0336,.7863,.0552,-.0832,1.2225,.1362,-.2401,1.112,.0762,-.3581,.9925,-.0536,-.4813,1.0393,.1302,.1094,1.1697,.1472,.318,1.1433,.1765,.2198,.9795,.2979,-.181,1.4519,.2106],[.0564,.7749,.0576,-.0805,1.204,.1453,-.2354,1.0915,.0839,-.3435,.9611,-.044,-.4693,.9908,.1415,.1117,1.1511,.1523,.3186,1.1102,.1754,.2213,.9468,.2979,-.1635,1.4393,.2177],[.0741,.7669,.0555,-.0746,1.1882,.157,-.2277,1.0751,.0923,-.3199,.9282,-.03,-.4395,.9345,.1618,.117,1.1349,.1586,.3181,1.0697,.1776,.2203,.9053,.2984,-.154,1.423,.2339],[.0802,.7666,.0473,-.0652,1.1821,.1701,-.2203,1.0732,.1029,-.2882,.9093,-.0135,-.3921,.8916,.1866,.1258,1.1271,.1644,.3178,1.0385,.1829,.2213,.8698,.2987,-.1443,1.4136,.2564],[.0693,.7744,.0344,-.0537,1.1886,.1812,-.2154,1.0886,.1159,-.2632,.9165,.0011,-.3431,.8796,.2094,.1359,1.129,.1659,.3194,1.0247,.1878,.2279,.8482,.2957,-.13,1.4175,.2763],[.0419,.7863,.0202,-.0433,1.2028,.1851,-.2145,1.1156,.1258,-.2801,.9521,.0074,-.3154,.9188,.2283,.1417,1.1325,.1588,.322,1.0228,.1804,.2408,.8416,.2889,-.1154,1.4293,.2887],[.0051,.791,.0096,-.0406,1.2119,.1791,-.223,1.1463,.1256,-.3522,1.0186,.0158,-.3488,1.0137,.2419,.1348,1.1234,.1447,.3202,1.0207,.1556,.2573,.8383,.2737,-.1092,1.4343,.2933],[-.0294,.7698,.0039,-.0534,1.1961,.165,-.2415,1.149,.1124,-.434,1.114,.03,-.3996,1.1293,.2531,.1124,1.0925,.1283,.3073,1.0095,.1169,.2721,.8266,.2453,-.1171,1.412,.2945],[-.0519,.7183,.0014,-.0824,1.1478,.1515,-.2723,1.1145,.0969,-.4575,1.1995,.0376,-.4402,1.2218,.262,.0804,1.04,.116,.279,.9835,.0667,.2779,.8053,.2059,-.1388,1.3551,.2982],[-.0649,.6542,7e-4,-.111,1.084,.1429,-.3022,1.0834,.0977,-.4522,1.225,.0479,-.4878,1.2663,.2674,.0514,.9756,.1088,.2361,.931,.0143,.2729,.7633,.1615,-.1607,1.276,.3122],[-.0742,.6009,3e-4,-.1254,1.0295,.1416,-.3153,1.0381,.0994,-.4578,1.1898,.0573,-.509,1.2304,.2739,.0354,.9192,.108,.197,.8624,-.0172,.2588,.6942,.1208,-.179,1.204,.3285],[-.0795,.5671,-.0018,-.124,.9931,.1474,-.3162,.9955,.109,-.4716,1.1362,.0758,-.5027,1.1553,.299,.0344,.8826,.1058,.1772,.8009,-.0282,.245,.6254,.0974,-.183,1.1665,.3334],[-.0776,.5546,-.0031,-.1143,.9774,.1568,-.3088,.9758,.1291,-.4743,1.1076,.1124,-.4864,1.1229,.3377,.0401,.8686,.1,.1662,.7682,-.0381,.2432,.5934,.0831,-.1653,1.1582,.3375],[-.0735,.5646,-.0013,-.095,.9845,.1679,-.2921,.9751,.1557,-.4641,1.0991,.1457,-.4788,1.1317,.369,.0533,.8771,.0945,.1661,.7791,-.0562,.2669,.612,.0582,-.1339,1.1699,.3466],[-.0736,.5994,.0046,-.0728,1.0182,.1764,-.2712,.999,.1774,-.4485,1.1149,.1643,-.485,1.1539,.3841,.0659,.9096,.0876,.1693,.8334,-.0813,.3074,.6889,.0247,-.0962,1.2112,.3491],[-.0759,.6495,.0145,-.0592,1.0727,.1744,-.257,1.0431,.1868,-.4411,1.1479,.1734,-.5047,1.196,.385,.0718,.9621,.0764,.1684,.9071,-.1044,.3437,.8089,-4e-4,-.0618,1.2778,.3342],[-.0783,.7038,.029,-.062,1.1379,.1601,-.2594,1.1038,.1726,-.4531,1.1893,.1585,-.5133,1.2435,.3697,.0717,1.0227,.0705,.1736,.9689,-.1076,.3732,.9443,-.0041,-.0573,1.3602,.2955],[-.082,.7506,.0481,-.0835,1.1993,.1334,-.2801,1.1605,.1225,-.483,1.2119,.0871,-.4895,1.2453,.3107,.067,1.0819,.0791,.2037,1.0066,-.0647,.3922,1.0715,.0423,-.1054,1.4426,.2227],[-.0846,.7888,.0716,-.1101,1.2477,.0962,-.2954,1.1938,.0408,-.495,1.1813,-.0303,-.4742,1.2213,.1913,.0571,1.1393,.1048,.2451,1.0584,.0488,.3813,1.2053,.154,-.1628,1.4999,.1355],[-.0853,.8176,.0942,-.132,1.2758,.0492,-.2826,1.1929,-.0545,-.4484,1.1053,-.1539,-.4709,1.1895,.0548,.0305,1.198,.1369,.2284,1.1593,.2029,.3027,1.3651,.2603,-.2005,1.5278,.0736],[-.0855,.839,.1108,-.138,1.2881,.0101,-.2255,1.1747,-.1303,-.3386,1.0312,-.2383,-.4332,1.1517,-.0719,-.016,1.256,.1666,.142,1.305,.2996,.1304,1.5301,.2811,-.2224,1.5341,.0429],[-.0889,.8552,.1215,-.1325,1.2965,-.0094,-.1519,1.1652,-.1598,-.2008,.984,-.2589,-.3621,1.113,-.1667,-.0714,1.2988,.1822,-7e-4,1.4158,.3445,-.0911,1.6054,.2604,-.224,1.5376,.0233],[-.0928,.864,.1258,-.1222,1.302,-.0165,-.0953,1.1645,-.1598,-.098,.9676,-.2389,-.2952,1.0745,-.2095,-.1068,1.3125,.1838,-.1885,1.3811,.3672,-.2883,1.5525,.2584,-.2174,1.54,.0159],[-.0919,.8652,.121,-.1092,1.3078,-.0078,-.055,1.1753,-.1478,-.0184,.9721,-.1967,-.2317,1.0402,-.2292,-.1283,1.3033,.1924,-.3166,1.2834,.2883,-.4269,1.4646,.2095,-.1998,1.5482,.0198],[-.0859,.8615,.114,-.1029,1.3098,.0078,-.0262,1.1895,-.1326,.0406,.9911,-.1672,-.1739,1.02,-.2328,-.146,1.2865,.2027,-.3488,1.2314,.2321,-.4996,1.3495,.1117,-.1839,1.5538,.0375],[-.0764,.8532,.1087,-.0966,1.3054,.0215,-.0067,1.1966,-.1204,.0773,1.0044,-.1529,-.1335,1.0037,-.2348,-.1508,1.265,.2105,-.3487,1.191,.1899,-.5071,1.2801,.0553,-.1721,1.5498,.0618],[-.0661,.8393,.1053,-.0821,1.2948,.0352,.004,1.1945,-.1152,.1031,1.0109,-.1539,-.1002,.979,-.2478,-.1315,1.239,.2212,-.3271,1.1707,.1751,-.4909,1.2666,.0521,-.163,1.5385,.0753],[-.0606,.8246,.1026,-.0626,1.2829,.0477,.0074,1.1866,-.1134,.1273,1.0195,-.1655,-.0625,.9465,-.2644,-.1019,1.2223,.2348,-.3038,1.1841,.182,-.4673,1.2994,.0762,-.1577,1.5259,.0606],[-.0614,.8182,.1083,-.046,1.2761,.0521,.0179,1.1722,-.1069,.1567,1.0183,-.1528,-.0068,.9162,-.271,-.09,1.2334,.2435,-.2956,1.2275,.1915,-.4401,1.3832,.1138,-.1636,1.5057,.0078],[-.0596,.8158,.1252,-.0425,1.2689,.046,.0468,1.1492,-.0878,.1881,.991,-.095,.0558,.895,-.2513,-.1182,1.2642,.2321,-.3236,1.2817,.1817,-.4124,1.4836,.1311,-.1867,1.4661,-.0447],[-.0521,.8033,.1425,-.0555,1.2491,.0358,.0675,1.1224,-.0592,.2004,.9622,-.0178,.0992,.8774,-.2015,-.1645,1.2763,.2009,-.3662,1.3187,.1505,-.365,1.5332,.0787,-.2225,1.419,-.0659],[-.0394,.7865,.1557,-.0672,1.2242,.0289,.0749,1.103,-.0442,.2003,.9549,.0417,.1302,.8552,-.1488,-.1921,1.2626,.1783,-.3882,1.2991,.1058,-.322,1.4638,-.0345,-.2477,1.3831,-.0658],[-.0324,.7781,.1615,-.0712,1.2095,.0191,.0775,1.0948,-.0513,.1965,.9608,.0625,.1524,.8254,-.1132,-.199,1.2363,.1702,-.3873,1.2129,.0752,-.3359,1.2694,-.1378,-.2553,1.3762,-.0518],[-.0325,.7707,.1632,-.0711,1.1969,.0076,.0788,1.0843,-.0631,.2007,.9584,.0565,.1671,.7971,-.0985,-.1955,1.2051,.1652,-.3701,1.1182,.0817,-.3797,1.061,-.137,-.2507,1.3745,-.0454],[-.034,.7616,.1592,-.0727,1.1844,-.0049,.0736,1.0691,-.0789,.2068,.9494,.035,.1774,.7803,-.1122,-.1933,1.1927,.1556,-.3652,1.0722,.1246,-.4314,.9519,-.0552,-.2434,1.3729,-.0473],[-.0338,.7603,.1546,-.0792,1.1811,-.0134,.0575,1.0596,-.0957,.2042,.9432,.0042,.1717,.773,-.1411,-.1856,1.1872,.1572,-.3592,1.0667,.1768,-.4712,.9217,.0442,-.2415,1.3792,-.0414],[-.0302,.7703,.1482,-.0952,1.1903,-.0155,.0303,1.0659,-.1104,.1896,.9452,-.0388,.1417,.7771,-.1823,-.181,1.1948,.1663,-.3541,1.0785,.2055,-.4927,.9205,.1219,-.253,1.3935,-.0285],[-.021,.7851,.1386,-.117,1.205,-.009,-.002,1.0849,-.1213,.1646,.9569,-.0908,.0925,.8003,-.2372,-.1784,1.2065,.1824,-.35,1.086,.2155,-.4947,.9244,.1513,-.2698,1.4129,-.0032],[-.0091,.7916,.1236,-.1373,1.2128,.006,-.0289,1.109,-.1271,.1316,.9717,-.1473,.0256,.8383,-.2961,-.1784,1.2003,.2024,-.3357,1.0582,.2116,-.4857,.9111,.1276,-.2863,1.4229,.0319],[4e-4,.7916,.103,-.1524,1.2147,.0255,-.0495,1.1367,-.1278,.0972,.9983,-.1938,-.0403,.8958,-.3413,-.1745,1.1727,.2207,-.3118,1.0119,.2024,-.4714,.8782,.1139,-.2813,1.4351,.0726],[-.0023,.8013,.0754,-.1593,1.2303,.0536,-.0828,1.1744,-.1231,.0599,1.0551,-.2253,-.0925,.9643,-.3657,-.146,1.1526,.238,-.2713,.9857,.199,-.4462,.8641,.1229,-.2535,1.4652,.1141],[-.0217,.825,.0465,-.1502,1.2637,.0784,-.1178,1.221,-.1149,.0208,1.1276,-.2458,-.131,1.0195,-.3739,-.1009,1.1583,.2406,-.2231,.9897,.1996,-.4226,.8953,.1498,-.2309,1.5046,.1396],[-.0501,.8514,.0321,-.1322,1.3001,.0851,-.141,1.2606,-.1113,-.0121,1.1726,-.255,-.1576,1.0515,-.3788,-.0627,1.1801,.2278,-.1953,1.0177,.1946,-.415,.9639,.1991,-.2131,1.5427,.1433],[-.075,.8668,.0417,-.1101,1.3256,.0695,-.1239,1.2752,-.124,-.0106,1.1614,-.2627,-.1701,1.0564,-.3838,-.0549,1.2054,.2178,-.2118,1.063,.2066,-.4321,1.0661,.2583,-.1973,1.5674,.1236],[-.0887,.8723,.061,-.0895,1.3348,.0448,-.0703,1.2588,-.1398,.0224,1.1052,-.253,-.1592,1.0426,-.3724,-.0827,1.2403,.2206,-.2641,1.1316,.2386,-.4742,1.1774,.3088,-.189,1.5705,.1007],[-.0905,.8764,.0751,-.0842,1.3362,.0255,-.0263,1.2353,-.1379,.0506,1.054,-.2172,-.134,1.0171,-.3425,-.125,1.2779,.2132,-.3211,1.2206,.2707,-.5159,1.3165,.3341,-.1885,1.5656,.0866],[-.0827,.8809,.0777,-.0931,1.3379,.0163,-.0151,1.2232,-.1288,.0565,1.0298,-.1791,-.1237,.9888,-.3094,-.1543,1.3111,.2059,-.354,1.3458,.2686,-.5424,1.4696,.2877,-.198,1.5642,.0807],[-.066,.8865,.0743,-.1002,1.3414,.0138,-.0183,1.224,-.1266,.0475,1.026,-.1655,-.1469,.987,-.2742,-.1518,1.3445,.2068,-.3375,1.4471,.2113,-.5342,1.5589,.2114,-.204,1.5646,.0896],[-.0497,.888,.0714,-.0949,1.3422,.0172,-.0294,1.227,-.1331,.0289,1.0274,-.1754,-.1885,1.0401,-.2366,-.1121,1.3407,.2167,-.2926,1.4477,.185,-.4832,1.5629,.1451,-.195,1.5609,.1111],[-.0349,.8834,.0688,-.0619,1.341,.025,-.0415,1.2309,-.1414,-.0151,1.0279,-.1974,-.2207,1.1219,-.203,-.0356,1.2981,.2198,-.2339,1.3714,.2012,-.4323,1.4561,.1332,-.1743,1.5519,.1263],[-.017,.8716,.0625,-.0299,1.3311,.0325,-.0631,1.2343,-.14,-.0897,1.0396,-.2203,-.2501,1.1931,-.1771,.0401,1.2599,.206,-.1535,1.2594,.2929,-.3359,1.2809,.1609,-.1537,1.5362,.1366],[.0043,.8411,.0535,-.0155,1.3007,.0542,-.1111,1.2214,-.1035,-.1773,1.06,-.2244,-.2949,1.2364,-.1456,.1071,1.2138,.1862,.0252,1.1105,.3525,-.16,1.0961,.2234,-.1406,1.5061,.1591],[.0264,.7954,.0456,-3e-4,1.2518,.0854,-.1541,1.1854,-.0256,-.2468,1.0818,-.186,-.3675,1.2402,-.0789,.164,1.1572,.1495,.2618,1.041,.2977,.049,.9834,.2468,-.1307,1.4558,.1847],[.0406,.7516,.0395,.0067,1.202,.1103,-.1708,1.137,.0421,-.2985,1.0839,-.1189,-.4619,1.1869,-.0012,.1888,1.1185,.1208,.3922,1.0735,.1616,.2117,.9538,.2271,-.1233,1.4013,.2157],[.0428,.7246,.0329,-.0015,1.1695,.1202,-.1822,1.097,.0704,-.3378,1.0641,-.0703,-.5327,1.1153,.0324,.1896,1.1076,.1108,.3999,1.1215,.0861,.2786,.9664,.1975,-.1259,1.3644,.2397],[.0366,.725,.024,-.0325,1.1649,.1138,-.2088,1.0826,.0636,-.3617,1.0404,-.0775,-.5625,1.0756,.0204,.1628,1.1176,.1055,.3729,1.1471,.0998,.2539,.9782,.1919,-.1579,1.3595,.2331],[.0267,.7535,.0152,-.0885,1.1861,.0944,-.2478,1.0982,.0093,-.3582,1.0454,-.1641,-.5499,1.0607,-.0451,.1052,1.1393,.1209,.3123,1.1359,.167,.1582,.9815,.2267,-.2221,1.3871,.1928],[.0099,.7971,.0156,-.1517,1.222,.0601,-.2558,1.1379,-.0898,-.2689,1.0581,-.286,-.469,1.0513,-.1808,.0128,1.1618,.1567,.1837,1.0959,.2638,-.0077,.9755,.2582,-.2912,1.429,.1378],[-.0178,.835,.0301,-.1919,1.2593,.0266,-.1883,1.193,-.1629,-.0916,1.0831,-.3165,-.3169,1.0639,-.3152,-.1045,1.177,.1851,-.0305,1.0589,.3452,-.2157,.958,.2634,-.3482,1.4552,.1011],[-.0541,.8546,.046,-.2064,1.2859,-8e-4,-.1,1.2356,-.163,.0662,1.1375,-.2513,-.1426,1.1014,-.3304,-.219,1.1921,.1749,-.2516,1.0581,.3362,-.4203,.9479,.2333,-.3972,1.4465,.0692],[-.0857,.8578,.0544,-.2073,1.296,-.019,-.0509,1.2474,-.1336,.143,1.1612,-.1364,-.0295,1.133,-.2799,-.2895,1.2066,.1403,-.3985,1.0708,.2617,-.5637,.9506,.1648,-.4184,1.4319,.0306],[-.1035,.8541,.0599,-.21,1.294,-.0243,-.038,1.2416,-.1111,.1496,1.1581,-.0574,.025,1.1428,-.2455,-.3218,1.2102,.1196,-.4733,1.0808,.1923,-.6415,.9607,.1002,-.4218,1.4317,.0081],[-.1101,.8461,.0641,-.2119,1.2862,-.0232,-.0333,1.2327,-.095,.1456,1.1464,-.0203,.0409,1.1319,-.2203,-.3389,1.2044,.1088,-.5085,1.0843,.1521,-.6693,.9522,.0634,-.4204,1.4306,-.0025],[-.1102,.8389,.0659,-.2077,1.2799,-.0205,-.0275,1.2249,-.0871,.1466,1.1288,-.0127,.0366,1.1211,-.2102,-.3413,1.2008,.1066,-.4957,1.0607,.1461,-.6514,.9282,.0491,-.4153,1.4268,-.0069],[-.1014,.8338,.0654,-.1974,1.276,-.0153,-.0218,1.2184,-.0914,.1533,1.1159,-.0291,.027,1.1136,-.2167,-.3257,1.1996,.1189,-.4591,1.0392,.1577,-.6135,.9093,.0555,-.4038,1.4254,-7e-4],[-.0807,.833,.0641,-.1854,1.275,-.0057,-.02,1.2176,-.1022,.1631,1.113,-.0782,.0019,1.1133,-.2369,-.2992,1.2027,.1433,-.427,1.0373,.1797,-.5867,.9132,.0782,-.3894,1.4268,.0232],[-.0498,.8433,.0606,-.1698,1.2836,.0133,-.0335,1.2274,-.1219,.1393,1.1121,-.1652,-.0638,1.1244,-.264,-.2372,1.2068,.1861,-.3899,1.0629,.2175,-.5485,.9334,.1212,-.3695,1.4401,.0598],[-.0205,.8547,.0552,-.1409,1.2969,.0457,-.0869,1.23,-.1356,.0424,1.1073,-.2509,-.1826,1.1218,-.2698,-.1226,1.2193,.2296,-.2733,1.0826,.2899,-.4348,.9525,.1994,-.36,1.4316,.0909],[.0043,.847,.0527,-.106,1.291,.072,-.1672,1.2031,-.0981,-.1023,1.0986,-.271,-.3197,1.0648,-.2183,.012,1.2218,.2179,-.0406,1.0753,.3621,-.2236,.9641,.2893,-.3406,1.393,.1253],[.0307,.801,.0548,-.0862,1.2399,.103,-.2159,1.1373,-.0113,-.2185,1.0671,-.2116,-.3943,.9708,-.1068,.0936,1.1845,.1705,.225,1.126,.3264,.0614,.9702,.3377,-.296,1.3754,.1789],[.0498,.732,.0556,-.0587,1.1657,.1474,-.2154,1.0618,.0763,-.2472,.992,-.1216,-.4018,.9017,.0165,.1394,1.134,.1613,.3389,1.2026,.1841,.3044,1.0113,.2999,-.2255,1.3445,.2371],[.0586,.6817,.0561,-.0306,1.1123,.1777,-.1904,.9984,.1335,-.2381,.9076,-.0523,-.3788,.8475,.1143,.1691,1.0996,.1581,.3319,1.2019,.0682,.3935,1.0367,.2099,-.16,1.3091,.2888],[.068,.665,.0579,-.0231,1.091,.192,-.1789,.967,.1644,-.2469,.8603,-.006,-.3598,.8026,.1813,.1731,1.0859,.1477,.3268,1.1532,.0178,.4155,.9989,.1574,-.1395,1.2891,.3145],[.0769,.6666,.0576,-.0243,1.0887,.1983,-.18,.9639,.1732,-.2659,.8489,.0169,-.3617,.7965,.2149,.1705,1.0782,.1492,.3349,1.1121,.0193,.4258,.9457,.1427,-.1491,1.2839,.3165],[.0813,.6747,.0561,-.0271,1.0933,.2026,-.1837,.9714,.1695,-.2797,.8578,.0181,-.3732,.8156,.2197,.169,1.0797,.1606,.3437,1.0978,.0415,.4173,.9132,.1496,-.157,1.2903,.3113]];var Ze=O,fi=un,bs=new Ze(0,1,0),Kt=(i,e,t)=>Ut.smoothstep(i,e,t),oo=(i,e,t)=>1-Kt(Math.abs(i-e),0,t),mn=Ut.clamp,Ms=(i,e)=>i.body.localToWorld(e),sM=(i,e,t)=>Math.sin(Math.PI*mn((i-e)/(t-e),0,1)),rM=i=>"bq".includes(i.t),oM=i=>i.sides[1].elbow.position.length()+i.sides[1].hand.position.length(),wn=i=>i.body.scale.y;function aM(i){let e=mn(i,0,Xc.length-1.001),t=Math.floor(e);return Array.from({length:9},(n,s)=>new Ze().fromArray(Xc[t],s*3).lerp(new Ze().fromArray(Xc[t+1],s*3),e-t))}function lM(i,e,t,n,s){if(!t)return;let r=i.weapon==="Hammer",o=r?new Ze(0,.416,.174):new Ze(0,i.tip,0),a=o.length(),l=i.sides[1],c=oM(i)-.003,u=l.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),d=i.body.worldToLocal(e.clone()).sub(u),h=d.length()-mn(d.length(),a-c,a+c);if(h!==0&&!s){let E=d.clone().setY(0),M=Math.sqrt(Math.max(0,(d.length()-h)**2-d.y**2));E.setLength((E.length()-M)*t),i.position.add(E.clone().multiply(i.body.scale).applyQuaternion(i.quaternion));for(let y of i.sides){let C=(y.s>0?.115:-.118)-Math.min(.102,E.z*.47);ys(y,C,Math.max(.056,-i.body.position.y/wn(i)),y.s<0?.044*t:0,y.s*.11,y.s<0?.35*t:0)}}let f=i.sides[1],g=i.body.worldToLocal(e.clone()),v=f.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),m=g.clone().sub(v),p=m.length(),b=m.normalize(),x=mn((p*p+c*c-a*a)/(2*p),-c,c),_=new Ze(r?-.32:.72,n?.81:-.59,-.25);_.addScaledVector(b,-_.dot(b)).normalize();let T=v.addScaledVector(b,x).addScaledVector(_,Math.sqrt(Math.max(0,c*c-x*x)));vt(i,f,T,t);let S=g.sub(i.arm.position).normalize(),w=new fi().setFromUnitVectors(bs,S);if(r){let E=new Ze(0,-1,0).addScaledVector(S,S.y).normalize(),M=S.clone().cross(E).normalize();w.setFromRotationMatrix(new lt().makeBasis(M,S,E)),w.multiply(new fi().setFromAxisAngle(new Ze(1,0,0),-Math.atan2(o.z,o.y)))}i.arm.quaternion.slerp(w,t)}function cM(i,e,t,n){let s=i.sides[t?0:1],r=s.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),o=t?new Ze(0,.018,.102).multiply(i.shield.scale).applyQuaternion(i.shield.quaternion):new Ze,a=i.body.worldToLocal(e.clone()).sub(o).sub(r),l=s.elbow.position.length()+s.hand.position.length()-.001,c=mn(a.y,-.94*l,.94*l),u=(a.y-c)*n;if(Math.abs(u)>1e-5){i.body.position.y+=u*wn(i);let v=mn(-i.body.position.y/wn(i),0,.26);for(let m of i.sides)ys(m,.097*m.s,v,0,m.s*.068)}let d=Math.sqrt(l*l-c*c),h=new Ze(s.s*-.28,0,1).setLength(d).setY(c).add(r);vt(i,s,h,n);let f=t?Em(i):i.arm.getWorldPosition(new Ze),g=e.clone().sub(f).multiplyScalar(n);i.position.add(g.setY(0))}function hM(i,e,t){let n=e.shield,s=n.worldToLocal(Yc(i)),r=n.worldToLocal(i.arm.getWorldPosition(new Ze)),o=new Ze,a=0;for(let u=0;u<=6;u++){o.lerpVectors(s,r,u/6);let d=Math.max(Math.abs(o.x)/.16,Math.abs(o.y)/.19),h=(.102-o.z)*(1-Kt(d,1,1.65));a=Math.max(a,h)}if(!a)return;let l=new Ze(0,0,1).applyQuaternion(e.quaternion),c=n.worldToLocal(n.getWorldPosition(new Ze).add(l)).z;i.position.addScaledVector(l,a*(1-Kt(Math.abs(t),.049,.07))/c)}function uM(i,e){let{block:t,attack:n,wind:s,recoil:r,dodge:o,finish:a,fall:l,step:c,frame:u,leap:d}=e,h=aM(u),f=h[5].clone().sub(h[2]),g=h[1].clone().sub(h[0]),v=i.t==="r",m=rM(i),b=.41*mn(-Math.atan2(f.z,f.x),-1.34,1.34)+.56*s-.78*n+.24*t+.65*o;i.spine.rotation.set(.52*g.z-.31*s+.41*n-.59*r+.76*o,b,-.18*s+.28*n+.53*o-.16*t,"YXZ"),i.head.rotation.set(-.16*n+.24*r-.43*o,-b*.68,-.22*o);let x=.047+mn(.82-h[0].y,0,.29)*.14+.051*s+.041*t+.099*o+.044*r;i.body.position.set(0,(-x+d)*wn(i),0),i.body.rotation.set(-1.53*l,0,l*.16),i.body.position.y+=(x+.129)*wn(i)*l,i.base.visible=!1;for(let[S,w]of i.sides.entries()){let E=S?5:2,M=i.spine.quaternion.clone().invert(),y=h[E+1].clone().sub(h[E]).applyQuaternion(M),C=h[E+2].clone().sub(h[E+1]).applyQuaternion(M);Xu(w,y,C),_s(i,w);let D=w.s===1,N=(D?.107:-.099)+(D?.062:-.042)*n+c*w.s*.075,I=(D?Math.max(0,c):Math.max(0,-c))*.073+d*(D?.17:.02),P=Math.max(.055,.34-x-I),U=Math.min(.3399,Math.hypot(P,N)),k=Math.acos(mn((U*U-.15**2-.19**2)/.057,-1,1)),B=-Math.atan2(N,P)-Math.atan2(.19*Math.sin(k),.15+.19*Math.cos(k));w.thigh.position.y=.425,w.thigh.rotation.set(B*(1-l*.85),0,w.s*.115),w.knee.rotation.x=k*(1-.9*l),w.ankle.rotation.x=-(B+k)*(1-l)}let _=new Ze(v?.086:m?.249:.171,.605,.173);_.y+=s*(v?.29:.21)+m*.055+n*.06,_.x+=s*.079-n*.105,_.z-=s*.21,vt(i,i.sides[1],_,.71+.27*s),vt(i,i.sides[0],new Ze(-.156+.12*t,.6+.12*t,.105+.195*t),.62+t*.38),i.shield.rotation.set(-.22*t,.18,-.21*t);let T=i.t==="k"||i.t==="q";i.arm.rotation.set(.4+n*1.6-s*(v?1.8:1.12)+r*.74,0,-.37+(T?1.81:.91)*n-.65*s,"ZXY"),a&&v&&i.guard==="None"&&(i.arm.rotation.x-=.58*s,vt(i,i.sides[0],i.arm.position.clone().add(new Ze(-.08,-.025,.01)),s*.93))}function Tm(i,e){if(i.guard!=="None"||!["Greatsword","Hammer","Lance"].includes(i.weapon))return;let t=new Ze(0,1,0).applyQuaternion(i.arm.quaternion),s=i.sides[0].shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position).sub(i.arm.position).dot(t),r=i.weapon==="Greatsword"?-.081:mn(s,.083,.153);vt(i,i.sides[0],i.arm.position.clone().addScaledVector(t,r),e)}var Em=i=>i.shield.localToWorld(new Ze(0,.018,.102)),Yc=i=>i.arm.localToWorld(i.weapon==="Hammer"?new Ze(0,.416,.174):new Ze(0,i.tip,0)),dM=(i,e,t)=>1-Kt(i,e,t),id=Ut.lerp,Wn=(i,e,t,n,s)=>Kt(i,e,t)*dM(i,n,s),sd=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,Sm=(i,e,t)=>2*Math.PI*Kt(i,e,t),Am=(i,e,t)=>{let n=mn((i-e)/(t-e),0,1);return 4*n*(1-n)};function fM(i){let{source:e,victim:t,reply:n,move:s}=i;if(i.range)return i.range;let r=n==="shield"?.3:n==="parry"?.33:n==="ward"?.39:.107,o=i.shieldDrive?.31:s==="punch"?.25:e.tip+.115;return i.miss?wn(e)*o+wn(t)*.36:wn(e)*(o-(n==="joint"?.09:0))+r*wn(t)}function pM(i,e){let{a:t,d:n,from:s,to:r,plan:o}=i,a=r.clone().sub(s).normalize(),l=o.opening,c=0,u=0,d=0,h=.078;for(let P of o.beats){let U=P.at-.009,k=Kt(e,h,U);l=id(l,fM(P),k),c=id(c,P.angle*o.flip,k),u=id(u,P.push,k),d+=sM(e,h,U)*(P.actor==="a"?1:-1),h=P.at+.014}let f=Kt(e,0,.098),g=Kt(e,.894,1),v=a.clone().applyAxisAngle(bs,c),m=v.clone().cross(bs),p=i.defenderFrom??=n.position.clone();n.position.lerpVectors(p,r,f).addScaledVector(a,-u);let b=n.position.clone().addScaledVector(v,-l);t.position.lerpVectors(s,b,f);let x=0,_=0,T=0,S=0,w=0,E=0,M=Wn(e,0,.105,.116,o.beats[0].at),y=o.entrance;(y==="circle"||y==="flank")&&t.position.addScaledVector(m,M*(y==="circle"?.58:-.37)*o.flip),(y==="charge"||y==="ambush")&&n.position.addScaledVector(a,M*.52),(y==="float"||y==="sky")&&(T=.34*Wn(e,.07,.26,.74,.9)),y==="sky"&&(S=.41*Wn(e,.09,.32,.72,.825)),y==="rush"&&t.position.addScaledVector(a,-M*.43);for(let P of o.beats){let U=e-P.at,k=P.source,B=P.victim;if(P.miss){let H=Wn(U,-.093,-.009,.006,.078);B===t?x+=H:_+=H;let Q=B===t?1:-1;B.position.addScaledVector(m,(P.reply==="duck"?.095:.43)*H*Q*o.flip),P.reply==="evade"&&B.position.addScaledVector(v,-Q*H*.26)}if(P.move==="vault"||P.move==="dive"){let H=Am(U,-.176,.065),Q=(P.move==="vault"?.72:.43)*H;k===t?T+=Q:S+=Q,k.position.addScaledVector(m,H*.33*o.flip)}if((P.move==="spin"||P.move==="cross")&&(k===t?w+=Sm(U,-.132,-.009):E+=Sm(U,-.132,-.009)),!P.last&&!P.miss){let H=oo(U,.034,.034)*(P.heavy?.139:.064);B.position.addScaledVector(v,B===t?-H:H)}}let C=mn((e-.725)/.116,0,1),D={p:.34,r:.13,b:.31,k:.24,n:.51,q:.43}[n.t]*(t.t==="r"?1.72:1);n.position.addScaledVector(v,D*C*(2-C)),t.position.lerp(r,g);let N=n.position.clone().sub(t.position).normalize(),I=Math.atan2(N.x,N.z);return i.startYaw??=[t.rotation.y,n.rotation.y],t.rotation.y=sd(i.startYaw[0],I,f)+w,t.rotation.y=sd(t.rotation.y,t.key[0]==="w"?Math.PI:0,g),n.rotation.y=sd(i.startYaw[1],I+Math.PI,f)+E,{axis:v,side:m,gap:l,step:d,enter:f,leave:g,dodgeA:x,dodgeD:_,liftA:T,liftD:S,out:C}}function wm(i,e,t,n,s,r,o){let a=i.plan,l=e===i.a,c=0,u=0,d=0,h=0;for(let b of a.beats){let x=t-b.at;e===b.source?(u+=oo(x,-.066,.054),c+=Wn(x,-.064,-.006,.008,.075)):(!b.last&&!b.miss&&(d+=Wn(x,-.084,-.009,.01,.069)),b.miss||(h+=oo(x,.036,.036)*(b.last?1.27:.53)))}let f=Wn(t,0,.087,.89,1),g=Wn(t,.079,.15,.165,.26),v=a.entrance==="march"?Math.sin(t*55):a.entrance==="brace"?-.68:0,m=a.entrance==="rush"||a.entrance==="circle"?.44:0;l&&(n+=g*m);let p=l?2+68*Kt(t,.13,.765):1+67*Kt(t,.07,.686);uM(e,{block:d,wind:u,attack:c,recoil:h,dodge:n,finish:t>.55,fall:o,step:r*.79+g*v*.48,leap:s/wn(e),frame:p}),l&&a.entrance==="brace"&&(vt(e,e.sides[0],new Ze(-.11,.674,.25),g),e.spine.rotation.x+=.22*g);for(let b of a.beats){let x=t-b.at;if(b.source===e){let _=Wn(x,-.117,-.058,.009,.066);if(!_)continue;if(sr(e,b.clip,mn(.68+x*5.65,0,1),_),b.magic){let T=["storm","seal","nova","meteor","duality","bind"].includes(b.move);vt(e,e.sides[1],new Ze(.19,T?.876:.72,.156),_),vt(e,e.sides[0],new Ze(-.18,T?.82:.685,.22),_)}b.shieldDrive?(b.move==="charge"&&(e.spine.rotation.z+=.32*_),vt(e,e.sides[0],new Ze(-.066,.643,.264),_)):b.move==="punch"&&(vt(e,e.sides[1],new Ze(.085,.648,.264),_),e.arm.quaternion.slerp(new fi().setFromAxisAngle(bs,-.3),_),vt(e,e.sides[0],new Ze(-.255,.562,.025),_)),(b.move==="vault"||b.move==="dive")&&(e.spine.rotation.z-=.43*u*_,vt(e,e.sides[1],new Ze(.2,.95,.04),u*_))}else{let _=Wn(x,-.086,-.014,.011,.071);if(!_)continue;if(b.reply==="parry"||b.reply==="deflect"){vt(e,e.sides[1],new Ze(.142,.573,.207),_);let T=b.reply==="deflect"?-.89:-.7;e.arm.quaternion.slerp(new fi().setFromUnitVectors(bs,new Ze(T,.69,.35).normalize()),_)}else if(b.reply==="ward"||b.reply==="absorb"||b.reply==="clash")vt(e,e.sides[0],new Ze(-.082,.71,.227),_),vt(e,e.sides[1],new Ze(.186,.767,.135),_),e.arm.rotation.x-=.31*_;else if(b.reply==="shield")vt(e,e.sides[0],new Ze(-.07,.638,.229),_),e.shield.rotation.set(-.1*_,.11*_,-.12*_);else if(["trapped","stagger","snare"].includes(b.reply))e.spine.rotation.x-=.29*_,e.arm.rotation.z-=.83*_;else if(b.last){let T=Wn(x,-.085,-.019,.009,.061);vt(e,e.sides[0],new Ze(-.32,.49,.05),T),vt(e,e.sides[1],new Ze(.316,b.reply==="focus"?.83:.518,.071),T),e.arm.rotation.z-=.65*T}}}if(l&&a.entrance==="invoke"&&(vt(e,e.sides[0],new Ze(-.204,.828,.132),g),e.arm.rotation.z-=g*.77),s>0?e.shadow.scale.setScalar(.35/(1+s)):e.shadow.scale.set(.35,.32,1),!l&&t>.72){let b=Kt(t,.729,.86),x=Am(t,.726,.848),_=e.t==="r";sr(e,_||e.t==="k"?"kneel":"broken",b,Kt(t,.72,.776));let T={p:.22,n:-.84,r:.06,k:-.21,b:.51,q:-.45}[e.t];e.body.rotation.z+=T*o,e.body.position.y+=x*{p:.086,n:.21,r:.005,k:.04,b:.16,q:.23}[e.t]*(i.a.t==="r"?1.72:1),_&&(e.body.position.y-=.14*oo(t,.786,.055),e.spine.rotation.x+=.54*oo(t,.795,.059)),e.t==="k"&&e.power(1-b)}if(l&&t>.755){let b=Wn(t,.755,.822,.917,.99),x=a.victory;sr(e,x,Kt(t,.755,.9),b);let _=x==="raise"||x==="salute";vt(e,e.sides[1],new Ze(_?.148:.26,x==="raise"?.896:_?.667:.531,.146),b),vt(e,e.sides[0],new Ze(-.204,.539,.129),b),e.head.rotation.x-=b*(_?.17:.035);let T=oo(t,.868,.083),S={p:.19,n:.08,b:-.04,r:.26,q:-.14,k:.31}[i.d.t];e.head.rotation.x+=S*T,e.t==="p"&&vt(e,e.sides[0],new Ze(-.11,.692,.173),T),e.t==="r"&&(e.spine.rotation.x+=T*.22),e.t==="b"&&vt(e,e.sides[0],new Ze(-.21,.758,.122),T),e.t==="n"&&(e.arm.rotation.z-=.84*T),e.t==="q"&&(e.arm.rotation.z+=.54*T),e.t==="k"&&(e.spine.rotation.y+=.35*T)}if(f<1&&l||t<.087){let b=1-f;e.body.position.multiplyScalar(f),e.spine.quaternion.slerp(new fi,b),e.head.quaternion.slerp(new fi,b);for(let w of e.sides)for(let E of[w.thigh,w.knee,w.ankle])E.quaternion.slerp(new fi,b);let x=e.arm.quaternion.clone(),_=e.shield.quaternion.clone(),T=e.sides.flatMap(w=>[w.shoulder,w.elbow]),S=T.map(w=>w.quaternion.clone());Qi(e),T.forEach((w,E)=>w.quaternion.slerp(S[E],f)),e.arm.quaternion.slerp(x,f),e.shield.quaternion.slerp(_,f)}for(let b of e.sides)_s(e,b);Tm(e,f*(1-o))}function mM(i){let e=i.victim;switch(i.reply){case"shield":return Em(e);case"deflect":case"parry":return e.arm.localToWorld(new Ze(0,Math.min(.243,e.tip*.66),0));case"ward":case"absorb":return Ms(e,new Ze(0,.634,.4));case"clash":return i.source.position.clone().lerp(e.position,.5).setY((wn(i.source)+wn(e))*.32+(i.source.body.position.y+e.body.position.y)*.5);case"duck":return Ms(e,new Ze(-.085,1.15,.11));case"evade":case"sidestep":return Ms(e,new Ze(-.37,.77,.39));case"focus":return Ms(e,new Ze(.132,.72,.102));case"joint":return Ms(e,new Ze(.087,.34,.1));case"shoulder":return Ms(e,new Ze(.104,.746,.089));case"ribs":return Ms(e,new Ze(-.046,.53,.095));default:return Ms(e,new Ze(.018,.615,.096))}}function Cm(i,e){let{a:t,d:n,plan:s}=i,r=pM(i,e),{axis:o,side:a,step:l,dodgeA:c,dodgeD:u,liftA:d,liftD:h}=r,f=Kt(e,n.t==="r"?.78:.744,n.t==="r"?.872:.854);wm(i,t,e,c,d,l,0),wm(i,n,e,u,h,-l,f);let g=s.beats,v=0;for(;v<g.length-1&&e>(g[v].at+g[v+1].at)/2;)v++;let m=g[v],{source:p,victim:b,move:x,last:_,magic:T,miss:S}=m,w=e-m.at,E=mM(m),M=Wn(w,-.056,-.005,.006,.049);M>0&&!T&&(m.shieldDrive||x==="punch"?S||cM(p,E,m.shieldDrive,M):(lM(p,E,M,["overhead","reverse"].includes(m.clip),S),Tm(p,1))),m.reply==="shield"&&!T&&!m.shieldDrive&&x!=="punch"&&Math.abs(w)<.07&&hM(p,b,w),w>=0&&i.lock!==v&&(i.lock=v,i.contact=E.clone()),w>=0&&E.copy(i.contact);let y=Kt(e,.832,.924);n.dissolve(y),n.visible=y<1,n.shadow.scale.multiplyScalar(1-y),n.shield.scale.set(n.t==="r"?1.46:1,n.t==="r"?1.75:1,1).multiplyScalar(1-Kt(e,.803,.87)),n.head.children[0].visible=e<.899,gM(i,e,o,a);let C=t.position.clone().lerp(n.position,.5);return C.y=Math.max(wn(t)+d,wn(n)+h)*.513,{...r,...m,index:v,age:w,contact:E,mid:C,fall:f,liftA:d,liftD:h}}function gM(i,e,t,n){let s=i.d,r=s.arm;if(e<.739)return;if(s.glove.visible=!1,s.sides[1].hand.scale.x=1,!i.drop){let S=r.getWorldPosition(new Ze),w=r.getWorldQuaternion(new fi),E=t.clone().addScaledVector(n,.76).normalize(),M=E.clone().cross(bs).normalize(),y=new fi().setFromRotationMatrix(new lt().makeBasis(M,E,bs));i.drop={start:S,q:w,flat:y}}let{start:o,q:a,flat:l}=i.drop,c=mn((e-.739)/.17,0,1),u=c*(2-c),d=s.weapon==="Hammer"?.53:.64,h=mn(c/d,0,1),f=mn((c-d)/(1-d),0,1),g=new fi().setFromAxisAngle(n,Math.PI*2*h),v=a.clone().premultiply(g).slerp(l,Kt(h,.68,1)),m=bs.clone().applyQuaternion(v),p=wn(s),b={Hammer:.22,Staff:.39,Lance:.317,Greatsword:.19}[s.weapon]||.14,x=s.weapon==="Hammer"?.176:.046,_=p*(x+Math.max(-m.y*s.tip,m.y*b)),T=o.clone().addScaledVector(n,-.95*u).addScaledVector(t,.54*u);T.y=Math.max(_,o.y*(1-h*h)+_*h*h+.87*h*(1-h))+.083*Math.sin(f*Math.PI),r.position.copy(s.body.worldToLocal(T)),r.quaternion.copy(s.body.getWorldQuaternion(new fi).invert().multiply(v)),r.scale.setScalar(1-Kt(e,.879,.927))}var or=O,rr=new or(0,1,0),Rm=new or(0,0,1),ao=Ut.smoothstep,_M=Ut.clamp,Im={transparent:!0,blending:bn,depthWrite:!1,side:Ht};function Pm(i){let e=new Rt,t=new it;function n(m,p,b){let x=new Mn(m,new _t({...Im,opacity:b}),p);return i.add(x),x.frustumCulled=!1,x.instanceMatrix.setUsage(wa),x}let s=n(new en(.78,1,1,5),148,.88),r=n(new Vn(1),72,.92),o=n(new hi(1,.018,5,56),16,.76),a=new je(new ci(1,40),new _t({...Im,opacity:.18}));i.add(a);function l(m,p,b,x,_,T,S){e.position.copy(p),e.quaternion.copy(b),e.scale.set(x,_,T),e.updateMatrix(),m.setColorAt(m.count,t.set(S)),m.setMatrixAt(m.count++,e.matrix)}let c=(m,p)=>new un().setFromUnitVectors(m,p.clone().normalize());function u(m,p,b,x,_=s){let T=p.clone().sub(m);l(_,m.clone().lerp(p,.5),c(rr,T),b,T.length()*(_===s?1:.5),b,x)}function d(m,p,b,x,_,T=.06){let S=m;for(let w=1;w<=12;w++){let E=w/12,M=Math.sin(E*Math.PI)*T,y=m.clone().lerp(p,E);y.x+=M*Math.cos(37*w+_),y.y+=M*Math.sin(17*w+_),y.z+=M*Math.sin(63*w-_),u(S,y,b,x),S=y}}function h(m,p,b,x,_,T){let S=c(Rm,p);if(l(o,m,S,b,b,b,x),!!T){l(o,m,S,b*.81,b*.81,b,x);for(let w=0;w<12;w++){let E=_*4+w*Math.PI/6,M=y=>new or(Math.cos(y),Math.sin(y),0).applyQuaternion(S).multiplyScalar(b*.82).add(m);u(M(E),M(E+Math.PI*(w%2?2/3:1/19)),.006,x)}}}function f(m,p,b,x,_,T){a.visible=!0,a.quaternion.copy(c(Rm,p)),a.position.copy(m),a.scale.setScalar(b),a.material.color.set(x),h(m,p,b,x,_,T)}function g(m,p,b,x){for(let _=0;_<2;_++){let T;for(let S=0;S<=16;S++){let w=S*Math.PI/8+_*2+b*5,E=new or(Math.cos(w)*.36,.39+_*.28+Math.sin(w)*.145,Math.sin(w)*.36);E.multiplyScalar(m.body.scale.y).add(m.position),T&&u(T,E,x?.018:.01,p,S%2?s:r),T=E}}}function v(m,p,b,x,_,T,S){for(let w=0;w<T;w++){let E=S+2*Math.PI*w/T,M=m.clone().addScaledVector(b,Math.cos(E)*.69);M.y+=.79*Math.sin(E)+.23;let y=p.clone().sub(M).normalize();M.lerp(p,ao(_,0,.92+.08*(w%3)/2));let C=M.clone().addScaledVector(y,T===1?-.67:-.43);u(C,M,.048,x,r),u(C,M,.011,16775661);let D=y.clone().cross(b).normalize();u(C.clone().addScaledVector(D,-.084),C.clone().addScaledVector(D,.084),.013,x)}}return(m,p,b)=>{let{source:x,victim:_,age:T,move:S,reply:w,contact:E,side:M,axis:y,tint:C,last:D}=b,N=Yc(x),I=Yc(_),P=m.plan.reduced,U=ao(T,-.115,-.024)*(1-ao(T,.003,.057)),k=_M(1+T/.079,0,1);s.count=r.count=o.count=0,a.visible=!1;let B=T>=0?1-ao(T,0,.115):0;for(let H of m.plan.beats){let Q=p-H.at;if(Q<-.045||Q>.15)continue;let re=ao(Q,-.045,0)*(1-ao(Q,.079,.15));H.move==="chain"||H.move==="bind"?(g(H.victim,H.tint,p,re>.28),P||h(H.victim.position.clone().setY(.039),rr,.61*re,H.tint,p,!1)):H.move==="seal"&&h(H.victim.position.clone().setY(.027),rr,.67*re,H.tint,p,!0)}if(U>0){let H=es(_);if((w==="ward"||w==="absorb")&&f(E,y,.54*U,H,p,!P),w==="clash"){let Q=N.clone().lerp(E,k),re=I.clone().lerp(E,k);h(N,y,.38*U,C,p,!0),h(I,y,.37*U,H,-p,!0),u(N,Q,.036,C),u(I,re,.038,H),P||d(I,re,.013,H,p*118)}if(["beam","prism","lance","duality","shatter","burst"].includes(S)){let Q=N.clone().lerp(E,k);u(N,Q,(S==="burst"?.083:.042)*U,C),u(N,Q,.016*U,16775661),h(N,y,(D?.46:.23)*U,C,p,!P),P||d(N,Q,.013,C,p*125,.135)}if((S==="blades"||S==="prism"||S==="pierce")&&v(N,E,M,C,k,S==="pierce"?1:P?3:6,p*5),S==="nova"||S==="meteor"||S==="duality"){let Q=E.clone().addScaledVector(rr,1.15);h(Q,rr,.76*U,C,p,!P),v(Q,E,y,C,k,P?3:9,p*6)}if(S==="storm"||S==="thunder"||S==="meteor"){let Q=N.clone().addScaledVector(rr,2.84);d(Q,N,.027*U,C,p*118,.23),S==="storm"&&d(N,N.clone().lerp(E,k),.022,C,p*78)}if("nk".includes(x.t)&&!b.magic&&(d(x.arm.getWorldPosition(new or),N,.015*U,C,p*253),x.t==="n"&&!P)){let Q=x===m.a?1:-1;for(let re=0;re<12;re++){let pe=x.position.clone().addScaledVector(M,.21*Math.sin(re*6.7));pe.y+=.18+re*.067+Math.max(0,x.body.position.y),u(pe,pe.clone().addScaledVector(y,-Q*U*(.32+re*.044)),.006,re%2?C:ji(x).trail)}}"nk".includes(_.t)&&["parry","deflect"].includes(w)&&d(_.arm.getWorldPosition(new or),I,.012*U,H,p*141)}if(B&&(b.heavy||S==="slam"||S==="nova"||S==="shatter"||S==="meteor")&&!b.miss){let H=E.clone().setY(.026);if(h(H,rr,.06+(1-B)*(D?1.36:.74),C,p,!1),!P)for(let Q=0;Q<19;Q++){let re=new or(Math.sin(Q*2.4),0,Math.cos(Q*2.4)),pe=H.clone().addScaledVector(re,(1-B)*(.38+Q*.047));pe.y+=Math.sin(B*Math.PI)*(.12+Q*.018),u(pe,pe.clone().addScaledVector(re,.14*B),.034*B,C,r)}}for(let H of[s,r,o])H.visible=H.count>0,H.visible&&(H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0)}}Xe();function Lm(i){let e={transparent:!0,blending:bn,depthWrite:!1},t=64,n=new Uint8Array(t*t*4);for(let w=0;w<t*t;w++){let E=Math.hypot(w%t-31.5,Math.floor(w/t)-31.5)/32;n.set([255,255,255,Math.round(255*Math.max(0,1-E)**3)],4*w)}let s=new ki(n,t,t);s.needsUpdate=!0;let r=new li(new Jn({...e,map:s})),o=new Mn(new zi(1,1),new _t({transparent:!0,map:s,depthWrite:!1,side:Ht,color:1642025}),9);o.frustumCulled=!1,i.add(o);let a=new qi(10078975,.8);i.add(r,a,a.target);let l=new mt,c=new _t({...e,side:Ht}),u=new Mn(new Rn(.026,.012,.15),c,32);l.add(u);for(let w=0;w<32;w++){let E=new Rt,M=w*Math.PI/16;E.position.set(.88*Math.sin(M),0,.88*Math.cos(M)),E.rotation.y=M,w%4===0&&E.scale.set(2,1,2),E.updateMatrix(),u.setMatrixAt(w,E.matrix)}let d=new je(new qs(.728,.745,64),c);d.rotation.x=-Math.PI/2,l.add(d),i.add(l);let h=new St,f=new Dt(new Float32Array(96),3);h.setAttribute("position",f);let g=[];for(let w=0;w<30;w+=2)g.push(w,w+1,w+2,w+1,w+3,w+2);h.setIndex(g);let v=new je(h,new _t({...e,side:Ht}));v.frustumCulled=!1,i.add(v);let m=new Mn(new Vn(1),new _t({...e}),84);m.frustumCulled=!1;let p=new Rt;i.add(m);let b=new mt,x=new _t({...e}),_=Array.from({length:26},()=>{let w=new je(new en(.005,.007,1,5),x);return b.add(w),w});i.add(b);let T=new O(0,1,0);function S(w,E,M,y,C){let D=E;w.forEach((N,I)=>{let P=(I+1)/w.length,U=Math.sin(P*Math.PI)*C,k=E.clone().lerp(M,P);k.x+=U*Math.sin(I*13.5+y),k.y+=U*Math.cos(I*21.73+y),k.z+=U*Math.cos(I*7.48+y*2),N.position.lerpVectors(D,k,.5),N.scale.y=D.distanceTo(k)+.009,N.quaternion.setFromUnitVectors(T,k.clone().sub(D).normalize()),D=k})}return function(w,E,M,y,C,D,N,I,P,U,k){let B=w.plan.reduced;a.color.set(M.key[0]==="w"?10936319:16747420),a.target.position.copy(C),a.position.copy(C).addScaledVector(P,-3).y+=2;let H=y>=0?Math.max(0,1-y/.056):0;if(o.visible=!B&&!U&&M.key[0]==="b"&&y>=0&&y<.132,o.visible){let he=y/.132;o.material.opacity=.55*(1-he);for(let me=0;me<o.count;me++)p.position.copy(C).addScaledVector(P,(me%3-1)*.16),p.position.x+=Math.cos(me*2.4)*he*.54,p.position.z+=Math.sin(me*2.4)*he*.54,p.position.y+=he*(.29+me*.061),p.quaternion.setFromUnitVectors(new O(0,0,1),P),p.scale.setScalar(.27+he*.91),p.updateMatrix(),o.setMatrixAt(me,p.matrix);o.instanceMatrix.needsUpdate=!0}r.material.color.set(k),r.visible=D.visible||!U&&H>0,r.position.copy(D.visible?D.position:C),r.scale.setScalar(D.visible?1.65:(I?1.95:1.13)*Math.sqrt(H)),l.visible=!B&&!!N&&I&&y>-.1&&y<.15,l.position.copy(C),l.position.y=.027,l.rotation.y=E*7,l.scale.setScalar((N?1.35:.92)+Math.max(0,y)*3),c.opacity=Math.min(1,(y+.1)*18,(.15-y)*12),c.color.set(k);let Q=Ut.smoothstep(y,.089,.245);if(m.visible=!B&&I&&y>.089&&y<.245,m.visible){m.material.color.set(w.d.dye),m.material.opacity=Math.min(1,Q*8)*(1-Q);for(let he=0;he<m.count;he++){let me=he*2.399+Q*1.75,Ce=.06+he%9*.032+Q*.55;p.position.copy(w.d.position),p.position.x+=Math.cos(me)*Ce,p.position.z+=Math.sin(me)*Ce,p.position.y=.07+he%11*.023+Q*(.48+he%13*.121),p.rotation.set(me,Q*8,me*2),p.scale.set(.025,.075,.021).multiplyScalar(1-Q*.63),p.updateMatrix(),m.setMatrixAt(he,p.matrix)}m.instanceMatrix.needsUpdate=!0}(w.swing!==M||y<-.105||w.ribbon!==w.lock&&y<-.035)&&(w.ribbon=w.lock,w.swing=M,w.samples=[]);let re=M.arm.localToWorld(new O(0,M.tip,0)),pe=M.arm.localToWorld(new O(0,.09,0));if(b.visible=!B&&D.visible&&!U&&y>-.085&&y<.067,b.visible){x.color.set(k),x.opacity=Math.min(1,(y+.085)*22,(.067-y)*18);let he=y<0?D.position:C;S(_.slice(0,13),re,he,E*300,.083);let me=M.t==="q"&&I?he.clone().addScaledVector(T,2.2):re;S(_.slice(13),me,he,-E*180,.16)}D.visible&&(re.copy(D.position),pe.copy(re),pe.y-=.13),w.samples.unshift({tip:re,base:pe,t:E}),w.samples=w.samples.filter(he=>E-he.t<.055).slice(0,16),w.samples.forEach((he,me)=>{let Ce=(E-he.t)/.055,te=he.base.clone().lerp(he.tip,.32+.68*Ce);f.setXYZ(me*2,...he.tip.toArray()),f.setXYZ(me*2+1,...te.toArray())}),f.needsUpdate=!0,h.setDrawRange(0,(w.samples.length-1)*6),v.visible=!B&&y>-.098&&y<.044,v.material.color.set(N?k:ji(M).trail),v.material.opacity=Math.max(0,Math.min(.21,(y+.098)*13,(.044-y)*14))}}var Ra=i=>Ut.smoothstep(i,0,1),pt;window.addEventListener("portalvolume",()=>{window.portalMuted&&pt?.suspend()});var Um=document.querySelector("#sound");function Nm(){Um.textContent=localStorage.muted==="yes"?"Sound off":"Sound on"}Nm();Um.onclick=()=>{localStorage.muted=localStorage.muted==="yes"?"no":"yes",Nm()};document.addEventListener("click",()=>{window.AudioContext&&!window.portalMuted&&localStorage.muted!=="yes"&&(pt??=new AudioContext,pt.state==="suspended"&&pt.resume())});function Dm(i,e,t){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let n=pt.currentTime;if(lo){let r=pt.createBufferSource(),o=pt.createBiquadFilter(),a=pt.createGain();r.buffer=lo,o.type="lowpass",o.frequency.setValueAtTime(i?4200:7800,n),o.frequency.exponentialRampToValueAtTime(e?94:520,n+.11),a.gain.setValueAtTime(e?.42:.22,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.19),r.connect(o).connect(a).connect(pt.destination),r.start(),r.stop(n+.2)}let s={guard:[104,332,830],crush:[84,137,217],steel:[115,740,1130,1890]};for(let r of i?[330,495,660]:s[t]||s.steel){let o=pt.createOscillator(),a=pt.createGain();o.type=r<200?"triangle":"sine",o.frequency.setValueAtTime(r,n),o.frequency.exponentialRampToValueAtTime(r*(i?2:r<200?.24:.93),n+.22),a.gain.setValueAtTime((e?.095:.05)*(r>700?.42:1),n),a.gain.exponentialRampToValueAtTime(1e-4,n+(e?.65:.32)),o.connect(a).connect(pt.destination),o.start(),o.stop(n+.7)}}function co(i){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let e=pt.currentTime,t=i==="r",n="bq".includes(i);for(let s of{p:[205,620],n:[142,290],b:[554,831],q:[659,988],k:[128,390],r:[105,56,240]}[i]){let r=pt.createOscillator(),o=pt.createGain();r.type=n?"sine":"triangle",r.frequency.setValueAtTime(s,e),r.frequency.exponentialRampToValueAtTime(s*(n?1.06:.28),e+.14),o.gain.setValueAtTime(t?.14:.032,e),o.gain.exponentialRampToValueAtTime(1e-4,e+(t||n?.42:.14)),r.connect(o).connect(pt.destination),r.start(),r.stop(e+.46)}}function Fm(i){let e=new mt,t=new _t({color:16765532}),n=new Wi(16755268,0,3),s=new je(new ca(.135,1),t),r=new je(new hi(1,.022,6,48),t);r.rotation.x=Math.PI/2,e.add(n,s,r);let o=new Rn(.008,.085,.008),a=new Mn(o,t,26),l=new Rt;a.frustumCulled=!1,a.instanceMatrix.setUsage(wa),e.add(a),i.add(e);let c=Lm(e),u=Pm(e);return function(h,f,g,v,m){if(e.visible=!!h?.d,!e.visible)return;let p=f;f=vm(p,h.plan.beats);let{a:b,d:x}=h,_=Cm(h,f),{index:T,source:S,age:w,contact:E,magic:M,last:y,miss:C,side:D,axis:N}=_;u(h,f,_),y&&!h.charged&&(h.charged=!0,xM(b.t,Math.max(.1,-w*h.duration/1e3))),h.drop&&!h.clatter&&f>.739+.17*(x.weapon==="Hammer"?.53:.64)&&(h.clatter=!0,Dm(!1,!1));let I=y?1.16:.86;w>=-.053&&h.swoosh!==T&&(h.swoosh=T,yM(_.heavy,M)),!C&&w>=0&&h.beat!==T&&(h.beat=T,Dm(M,y,_.sound),(y||_.heavy)&&vM());let P=!C&&w>=0&&w<.11;t.color.set(_.tint),n.color.copy(t.color);let U=S.arm.localToWorld(new O(0,S.tip,0));if(s.visible=M&&["bolt","seal","chain","bind","clash"].includes(_.move)&&w>=-.079&&w<0,s.position.copy(U).lerp(E,Ra(1+w/.079)),s.position.y+=.21*Math.sin(Math.PI*Ra(1+w/.079)),s.scale.setScalar(y?1.13:.61),n.position.copy(s.visible?s.position:E),n.intensity=s.visible?1.36:P?(y?2.9:1.6)*(1-Ra(w/.048)):0,h.plan.reduced&&(n.intensity*=.42),c(h,f,S,w,E,s,M,y,D,C,_.tint),r.visible=P&&!!M,r.position.copy(E),y?(r.rotation.set(Math.PI/2,0,0),r.position.y=.034):r.quaternion.setFromUnitVectors(new O(0,0,1),D),r.scale.setScalar(.035+Ra(w/.109)*(y?1.24:.38)),a.visible=P,a.count=0,P)for(let B=0;B<(h.plan.reduced?7:26);B++){let H=w*11,Q=B*2.399,re=.33+B%7*.136;l.position.copy(E).addScaledVector(N,Math.cos(Q)*re*H*I),l.position.addScaledVector(D,Math.sin(Q)*re*H*.7),l.position.y+=H*(B%9*.284-.64-H*.95),!(l.position.y<=.025)&&(l.rotation.set(Q,H,-Q+H),l.scale.setScalar(I*(1-Ra(H))),l.updateMatrix(),a.setMatrixAt(a.count++,l.matrix))}P&&(a.instanceMatrix.needsUpdate=!0);let k=xm(h,p,_,g,v);for(let B of Object.values(m))B!==b&&B!==x&&(B.visible=k<.42);return _}}var lo;function yM(i,e){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let t=pt.currentTime;if(!lo){lo=pt.createBuffer(1,Math.floor(pt.sampleRate*.29),pt.sampleRate);let o=lo.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1}let n=pt.createBufferSource(),s=pt.createBiquadFilter(),r=pt.createGain();n.buffer=lo,s.type="bandpass",s.frequency.setValueAtTime(e?480:i?840:2100,t),s.frequency.exponentialRampToValueAtTime(e?3600:180,t+.26),r.gain.setValueAtTime(.001,t),r.gain.exponentialRampToValueAtTime(.125,t+.115),r.gain.exponentialRampToValueAtTime(.001,t+.275),n.connect(s).connect(r).connect(pt.destination),n.start()}function vM(){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let i=pt.currentTime,e=pt.createOscillator(),t=pt.createGain();e.frequency.setValueAtTime(135,i),e.frequency.exponentialRampToValueAtTime(39,i+.37),t.gain.setValueAtTime(.32,i),t.gain.exponentialRampToValueAtTime(1e-4,i+1.1),e.connect(t).connect(pt.destination),e.start(),e.stop(i+1.12)}function xM(i,e){if(!pt||window.portalMuted||localStorage.muted==="yes")return;let t=pt.currentTime,n={p:164,n:247,b:330,q:440,r:65,k:110}[i];for(let s of[1,1.5,2]){let r=pt.createOscillator(),o=pt.createGain();r.type=i==="r"?"triangle":"sine",r.frequency.setValueAtTime(n*s*.45,t),r.frequency.exponentialRampToValueAtTime(n*s,t+e),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.055,t+e*.86),o.gain.exponentialRampToValueAtTime(1e-4,t+e+.16),r.connect(o).connect(pt.destination),r.start(),r.stop(t+e+.17)}}var qt=i=>Ut.smoothstep(i,0,1),Bm=matchMedia("(prefers-reduced-motion: reduce)");function km(i,e,t){let{a:n,d:s,from:r,to:o,plan:a}=i,l=r.distanceTo(o),c=i.duration/$c.default.battle(a.tier),u=Math.min(1.28,l*.78),d=o.clone().lerp(r,u/l),h=Math.round((t?360:210)*c),f=$c.default.approach(n.t,l,c),g=Math.round((t?360:260)*c);i.walk={a:n,from:r,to:d,lead:h,scale:c,duration:f,total:h+f+g,defenderYaw:s.rotation.y,label:(t?"Counterattack  \xB7  ":"")+e.from.toUpperCase()+" \u2192 "+e.to.toUpperCase()},i.elapsed=0,i.from=d,a.opening=u}function rd(i,e,t){let{a:n,d:s,walk:r,elapsed:o}=i,a=qt(o/r.total),l=n.position.clone().sub(s.position),c=Math.atan2(l.x,l.z)-r.defenderYaw;s.rotation.y=r.defenderYaw+Math.atan2(Math.sin(c),Math.cos(c))*qt(o/(r.lead+r.duration*.72));let u=s.position.clone().lerp(n.position,.5);u.y=.46*Math.max(n.body.scale.y,s.body.scale.y);let d=Math.max(5.8,2.05*(l.length()+1.9)/Math.min(1,e.aspect),5.1/e.aspect),h=e.position.clone().sub(t).normalize(),f=i.plan.reduced?1:qt(o/Math.min(570*r.scale,r.total*.55)),g=i.plan.reduced?Math.max(d,2.05*(r.from.distanceTo(s.position)+1.9)/Math.min(1,e.aspect)):d+(1-a)*2.6;i.plan.reduced&&u.lerpVectors(r.from,s.position,.5).setY(.55),e.position.lerp(u.clone().addScaledVector(h,g),f),t.lerp(u,f)}function zm(i,e,t,n){let s=!1;for(let[r,o]of Object.entries(i)){if(o===t?.a||o===t?.d||o===t?.castle?.rook)continue;let a=!t&&r===e&&!Bm.matches?1:0;if(!o.ready&&!a)continue;o.readyTarget!==a&&(o.readyStart=n,o.readyFrom=o.ready||0,o.readyTarget=a);let l=Math.min(1,(n-o.readyStart)/235);s||=l<1;let c=o.ready=Ut.lerp(o.readyFrom,a,qt(l)),u=o.t==="r"||o.t==="p";o.spine.rotation.set(.068*c,(u?-.14:.15)*c,0,"YXZ"),o.head.rotation.set(-.105*c,-o.spine.rotation.y*.85,0);for(let d of o.sides)ys(d,d.s*.035*c,.019*c,0,d.s*.036*c);o.body.position.y=-.019*c*o.body.scale.y,o.base.position.y=.019*c,Qi(o,-.28*c,.63*c,.27*c)}return s}var Om=new qs(.94,1,32);function MM(){let i=[];function e(n,s,r,o,a){let l=Math.atan2(o-s,r-n),c=a*Math.sin(l),u=-a*Math.cos(l);i.push(n-c,0,s-u,n+c,0,s+u,r,0,o)}for(let n=0;n<9;n++){let s=n*2.4,r=0,o=0;for(let a=0;a<5;a++){let l=s+Math.sin(n*41+a*9)*.58,c=r+Math.cos(l)*.09,u=o+Math.sin(l)*.09;e(r,o,c,u,.024-a*.003),a===2&&e(r,o,r+.124*Math.cos(l+1),o+.124*Math.sin(l+1),.012),r=c,o=u}}let t=new St;return t.setAttribute("position",new gt(i,3)),t}function Vm(i){let e=MM(),t=new Vn(1),n=new mt;i.add(n);let s=new _t({transparent:!0,side:Ht,blending:bn,depthWrite:!1}),r=Array.from({length:3},()=>new je(Om,s)),o=Array.from({length:24},()=>new je(t,s));n.add(...r,...o);function a(f,g,v,m,p){let b=f.t;n.visible="nkbq".includes(b)&&localStorage.effects!=="low"&&localStorage.quality!=="low",n.visible&&(s.color.set(es(f)),s.opacity=Math.min(1,p*4),r.forEach((x,_)=>{x.visible=b!=="n"&&b!=="q",x.rotation.set(Math.PI/2,0,m*6),b==="b"?(x.position.copy(f.position),x.position.y=.12+_*.41+.13*Math.sin(9*m+_),x.scale.setScalar(.36+.08*Math.sin(m*7+_))):(x.position.copy(f.position),x.position.y=.025,x.scale.setScalar(.32+_*.072))}),o.forEach((x,_)=>{let T=_*Math.PI/12+m*4;if(x.visible=!0,x.rotation.set(0,T,0),b==="q"){let S=m*9+Math.floor(_/8)*2.094-_%8*.13;x.position.copy(f.position).add(new O(Math.sin(S)*.48,.7+.3*Math.sin(S*2),Math.cos(S)*.48)),x.scale.setScalar(.066*(1-_%8/8))}else if(b==="n"){let S=Math.max(0,m-_*.011);x.position.lerpVectors(g,v,qt(S)),x.position.y=.22+.96*Math.sin(S*Math.PI),x.scale.setScalar(.07*(1-_/24))}else x.position.copy(f.position).add(new O(Math.sin(T)*.41,b==="b"?(m*2+_/24)%1.25:.097,Math.cos(T)*.41)),x.scale.set(.023,b==="k"&&_%3===0?.15:.049,.023)}))}let l=Array.from({length:18},()=>{let f=new mt,g=(b,x)=>{let _=new je(b,new _t({side:Ht,color:x,transparent:!0,depthWrite:!1}));return f.add(_),_},v=g(e,1183266),m=g(Om,16777215);m.rotation.x=-Math.PI/2;let p=Array.from({length:10},()=>g(t,16777215));return i.add(f),f.visible=!1,{group:f,ring:m,crack:v,bits:p}}),c=0;function u(f,g,v,m){let p=l[c++%l.length];p.start=v,p.type=f.t,p.group.visible=!0,p.group.position.copy(g),p.group.position.y=.029,p.group.rotation.y=c*2.4,p.crack.visible=f.t==="r",p.ring.material.color.set(es(f)),p.bits.forEach((b,x)=>b.material.color.set(f.t==="r"&&x%2?4537940:es(f)))}function d(f,g){for(let{group:v,ring:m,crack:p,bits:b,start:x,type:_}of l){if(!v.visible)continue;let T=_==="r",S="bq".includes(_),w=_==="k",E=Math.max(0,(f-x)/1e3),M=E/(T?2.2:S?.87:.58);if(M>=1){v.visible=!1;continue}if(T&&!Bm.matches&&localStorage.effects!=="low"&&localStorage.quality!=="low"&&E<.26){let y=(1-E/.26)*g.position.length()*.0048;g.position.x+=Math.sin(E*135)*y,g.position.y+=Math.cos(E*94)*y}p.material.opacity=1-qt((M-.52)*2.09),p.scale.setScalar(.22+.89*qt(E*9)),m.scale.setScalar(.08+(T?.72:w?.5:S?.35:.18)*qt(E*2.7)),m.material.opacity=(T?.92:.67)*(1-qt(E*2)),b.forEach((y,C)=>{let D=C*2.4,N=E*(.72+C*.091),I=S?N*.73:N*(T?1.7:w?.96:.67)-N*N*2.7;y.visible=I>0&&M<1,y.visible&&(y.position.set(Math.cos(D)*N*.62,I,Math.sin(D)*N*.62),y.rotation.set(N*9,D,N*4),y.scale.setScalar((T?.064:S?.029:.021)*(1-M)),y.scale.y*=S?2.8:1,y.material.opacity=1-M)})}}function h(f,g,v){let{a:m,from:p,to:b}=f,x=m.t,_=p.distanceTo(b),T=Math.min(1,Math.max(0,(g-f.start)/(f.duration||(0,$c.default)(x,_)))),S=!f.duration,w=S?Math.min(1,T/.85):T,E=S?qt((T-.85)/.15):0,M=x==="r",y=x==="n",C=x==="k",D=x==="b",N=x==="q",I=m.body.scale.y,P=Math.max(3,1+Math.ceil(_/(I*(M?.344:C?.32:.369)))),U=_/((P-1)*I),k=w*P,B=Math.min(Math.floor(k),P-1),H=k-B,Q=B%2?-1:1,re=Math.sin(Math.PI*H),pe=re*re,he=qt(Math.min(w,1-w)*P*1.8),me=he*(1-pe),Ce=y||D||N,te=Math.max(0,Math.min(1,(w-.134)/.705)),ie=y?4*te*(1-te):Math.sin(w*Math.PI),we=H+(qt(H)-H)*(M?.77:.18),De=y?te:Ce?qt(w):B===0?.5*we**2/(P-1):B===P-1?1-.5*(1-we)**2/(P-1):(B+we-.5)/(P-1),Z=Math.atan2(b.x-p.x,b.z-p.z);f.heading===void 0&&(f.heading=m.rotation.y);let be=Z-f.heading,qe=qt(w*Math.max(5,P*1.35));m.rotation.y=f.heading+Math.atan2(Math.sin(be),Math.cos(be))*qe*(1-E),m.position.lerpVectors(p,b,De),m.base.visible=!1;let F=y?ie*.98:D?.205*ie:N?.13*ie:0,le=y?.108*qt(w/.126)*(1-qt((w-.126)/.12)):0,oe=y?.115*qt((w-.799)/.073)*(1-qt((w-.872)/.128)):0,q=y?le+oe:Ce?0:he*(M?.028:.012)+me*(M?.056:.044);m.shadow.scale.set(.35-.12*ie*y,.32-.1*ie*y,1);let K=Q*pe;m.body.position.set(-K*(Ce?0:M?.052:.024)*I,F-q*I,0),m.body.rotation.set(0,0,0);let ne=-Q*Math.cos(H*Math.PI)*he,ue=Ce?(N?-.45:D?.29:.51)*ie:ne*(C?.094:M?.128:.22),Se=y?.36*ie+le*1.8+oe*2:M?.084*he+.16*me:C?.021*he:D?-.092*ie:N?.088*ie:.121*he;m.spine.rotation.set(Se,ue,Ce?-.093*ie:K*(M?.113:.058),"YXZ"),m.head.rotation.set(-Se*.78,-ue*.86,-m.spine.rotation.z*.52);for(let Ne of m.sides){let L=Q===Ne.s,A=Math.max(0,B-1),X=Math.min(P-1,B+1),se=((L?Ut.lerp(A,X,qt(H)):B)-De*(P-1))*U,de=L?pe*(M?.136:C?.078:.112):0,ae=L?.33*Math.sin(2*Math.PI*H)*re:0;Ce&&(se=ie*(y?Ne.s*.163:-.079+.056*Ne.s),de=ie*(y?Ne.s>0?.195:.105:D?.028:.048)),ys(Ne,se,q,de,Ce?Ne.s*.06*ie:K*.085,Ce?ie*(y?.22:.38):ae)}Qi(m,Ce?ie*.75:ne,me,Ce?ie:K,y?ie:0);let Ke=Ce?w<.13?0:w<(y?.842:.908)?1:2:Math.min(P,Math.floor(k+.045));if(Ke>0&&f.step!==Ke){f.step=Ke;let Ne=Ke%2?1:-1,L=Ce?m.position.clone():p.clone().lerp(b,Math.min(1,Ke/(P-1)));L.x+=Math.cos(Z)*Ne*.105*I,L.z-=Math.sin(Z)*Ne*.105*I,u(m,L,g,Ne),co(x)}if(a(m,p,b,w,ie),f.castle){let{rook:Ne,start:L,end:A}=f.castle;Ne.position.lerpVectors(L,A,qt(w)),Ne.position.z+=Math.sign(L.z)*.57*ie,Ne.position.y=.095*ie,Ne.rotation.y=(Ne.key[0]==="w"?Math.PI:0)+.24*Math.sin(Math.PI*2*w),Ne.base.visible=!1,w>.88&&!f.placed&&(u(Ne,A,g),co("r"),f.placed=!0)}return T>=1}return{tick:d,walk:h,stamp:u,get active(){return l.some(f=>f.group.visible)},hide(){n.visible=!1},reset(){n.visible=!1;for(let f of l)f.group.visible=!1}}}Xe();var Ia=document.querySelector("#fullscreen"),ts=document.documentElement;if(!window.CROWN_PORTAL&&self===top&&["localhost","127.0.0.1","[::1]",""].includes(location.hostname)){Ia.hidden=!1;let i=()=>document.fullscreenElement||document.webkitFullscreenElement||ts.classList.contains("focus"),e=()=>{Ia.ariaLabel=Ia.title=i()?"Exit fullscreen":"Fullscreen",Ia.textContent=i()?"\u2199":"\u26F6"};Ia.onclick=async()=>{let t=ts.requestFullscreen||ts.webkitRequestFullscreen,n=document.exitFullscreen||document.webkitExitFullscreen;try{ts.classList.contains("focus")?ts.classList.remove("focus"):i()?await n.call(document):t?await t.call(ts):ts.classList.add("focus")}catch{ts.classList.toggle("focus")}e()},document.addEventListener("fullscreenchange",e),document.addEventListener("webkitfullscreenchange",e),document.addEventListener("keydown",t=>{t.key==="Escape"&&(ts.classList.remove("focus"),e())}),e()}function Hm(i,e,t,n){let s=matchMedia("(orientation: landscape) and (max-height: 600px)"),r=new ga,o=new O,a=null,l,c,u=null,d=null;i.title="Scroll to zoom \xB7 Left drag to pan \xB7 Right drag to orbit";let h=document.createElement("button");h.id="orbitMode",e.closest("label").before(h),e.step="0.1";let f=!0,g=0,v=!1;function m(){let Z=n();v=Z!==null,g=Z==="b"?180:0,h.hidden=!v,h.textContent=f?"Free orbit":g?"Black side":"White side",h.title=f?"Return to your side":"Unlock 360\xB0 rotation",h.setAttribute("aria-pressed",String(f));let be=v&&!f?50:180;e.min=g-be,e.max=g+be}h.onclick=()=>{f=!f,m(),f||(e.value=g,u=null,me(0,0))};let p=[];for(let Z of[-1,1])for(let be of[-1,1])p.push(new O(Z*4.32,0,be*4.32),new O(Z*3.65,1.34,be*3.65));let b=new O,x,_=null,T=!1,S=new Map,w=!1,E=!1,M,y,C,D,N=1,I=0,P=0,U,k,B,H=!1,Q=document.createElement("div");Q.className="zoom",Q.innerHTML='<button title="Zoom out" aria-label="Zoom out">\u2212</button><output>100%</output><button title="Zoom in" aria-label="Zoom in">+</button>',e.closest("label").after(Q);let[re,pe]=Q.querySelectorAll("button"),he=(Z,be)=>Math.max(-be,Math.min(be,Z));function me(Z,be){let qe=Math.max(.34,(N-1)*.5+.29);I=he(Z,qe),P=he(be,qe)}function Ce(Z,be=0,qe=0){let F=N;N=Math.max(.55,Math.min(5,Z)),me(be+(I-be)*N/F,qe+(P-qe)*N/F),Q.querySelector("output").textContent=Math.round(N*100)+"%",re.disabled=N<=.55,pe.disabled=N>=5}let te=!1,ie=[{zoom:1,x:0,y:0},{zoom:1,x:0,y:0}];re.onclick=()=>Ce(N-.15),pe.onclick=()=>Ce(N+.15),i.addEventListener("wheel",Z=>{!t()||Z.ctrlKey||(Z.preventDefault(),Ce(N*Math.exp(-he(Z.deltaY*(Z.deltaMode?16:1),160)*.00135),Z.offsetX/i.clientWidth-.5,Z.offsetY/i.clientHeight-.5))},{passive:!1}),i.oncontextmenu=Z=>Z.preventDefault();let we=()=>{let[Z,be]=S.values();return[(Z.clientX+be.clientX)/2,(Z.clientY+be.clientY)/2]},De=()=>{let[Z,be]=S.values();return Math.max(1,Math.hypot(Z.clientX-be.clientX,Z.clientY-be.clientY))};return i.onpointerdown=Z=>{if(!(S.size>=2)&&(w=!1,!!t())){if(i.setPointerCapture(Z.pointerId),S.set(Z.pointerId,Z),M=Z,y=Number(e.value),l=r.phi,c=r.theta,U=I,k=P,S.size===1&&(E=!1,H=Z.pointerType==="mouse"&&Z.button!==2),_=null,!H&&v&&!d&&x&&N>1.05){let be=x.position,qe=new O(0,0,.5).unproject(x).sub(be);if(qe.y<-1e-4){let F=be.clone().addScaledVector(qe,-be.y/qe.y);Math.max(Math.abs(F.x),Math.abs(F.z))<4.5&&(_=F)}}S.size>=2&&(C=De(),D=N,B=we(),w=E=!0)}},i.onpointermove=Z=>{if(!S.has(Z.pointerId))return;S.set(Z.pointerId,Z);let be=Z.clientX-M.clientX,qe=Z.clientY-M.clientY;if(Math.hypot(be,qe)>5&&(w=!0),!(!w||!t())){if(i.style.cursor="grabbing",S.size>=2){Ce(D*De()/C);let[F,le]=we(),oe=i.getBoundingClientRect(),q=(B[0]-oe.left)/oe.width-.5,K=(B[1]-oe.top)/oe.height-.5;me(q+(U-q)*N/D+(F-B[0])/oe.width,K+(k-K)*N/D+(le-B[1])/oe.height)}else if(!E&&H)me(U+be/i.clientWidth,k+qe/i.clientHeight);else if(!E){let F=v&&!f&&!d,le=Z.pointerType==="touch",oe=be*(F?1.85:le?3.1:3.45)/i.clientWidth,q=le?Math.sign(qe)*Math.max(0,Math.abs(qe)-8)/Math.max(360,i.clientHeight):qe/i.clientHeight,K=Math.max(.09,Math.min(F?1.02:1.55,l-q*(le?1:F?1.18:1.85)));if(d)a??=r.clone(),a.theta=c-oe,a.phi=K;else{T=!0,u=K;let ne=y-g-oe*180/Math.PI;e.value=g+(F?he(ne,50):(ne%360+540)%360-180)}}}},i.onpointerup=i.onpointercancel=i.onlostpointercapture=Z=>{S.delete(Z.pointerId)&&(i.style.cursor="",S.size===1&&(M=[...S.values()][0],y=Number(e.value),E=!1,H=!1,_=null,l=r.phi,c=r.theta))},i.addEventListener("click",Z=>{w&&Z.stopImmediatePropagation()},!0),{configure:m,get moving(){return S.size>0},switchDuel(Z){if(Z===te)return;h.hidden=Z||!v,ie[Number(te)]={zoom:N,x:I,y:P},te=Z;let be=ie[Number(Z)];Ce(be.zoom),me(be.x,be.y),S.clear(),i.style.cursor=""},apply(Z,be,qe){if(d!==qe&&(d=qe,a=null),o.subVectors(Z.position,be),r.setFromVector3(o),a&&qe){let{a:F,d:le}=qe;be.copy(F.position),le.visible&&be.lerp(le.position,.5),be.y=Math.max(F.body.scale.y,le.body.scale.y)*.5,a.radius=Math.max(a.radius,2.35*Math.max(F.body.scale.y,le.body.scale.y),3.8/Z.aspect),r.copy(a),Z.up.set(0,1,0)}else!qe&&u!==null&&(r.phi=u);if((a||!qe&&u!==null)&&(Z.position.copy(be).add(o.setFromSpherical(r)),Z.position.y=Math.max(.12,Z.position.y)),x=Z,v&&!qe){Z.lookAt(be),Z.updateMatrixWorld();let F=Math.tan(Z.fov*Math.PI/360),le=s.matches,oe=le?-1/0:0;for(let q of p){b.copy(q).applyMatrix4(Z.matrixWorldInverse);let K=le?.94:i.clientHeight<475?.89:.84,ne=le?.92:i.clientHeight<475?.755:.79,ue=Math.max(Math.abs(b.x)/(.962*Z.aspect),Math.abs(b.y)/(b.y>0?K:ne))/F;oe=Math.max(oe,ue+b.z)}(le||oe>0)&&Z.position.addScaledVector(o.subVectors(Z.position,be).normalize(),oe),T&&_&&(Z.updateMatrixWorld(),b.copy(_).applyMatrix4(Z.matrixWorldInverse),me(-b.x*N/(2*F*Z.aspect*-b.z),b.y*N/(2*F*-b.z)))}T=!1,Z.zoom=N,I||P?Z.setViewOffset(i.clientWidth,i.clientHeight,-I*i.clientWidth,-P*i.clientHeight,i.clientWidth,i.clientHeight):Z.view?.enabled&&Z.clearViewOffset()},reset(Z=!1){Z&&(ie[0]=ie[1]={zoom:1,x:0,y:0},te=!1),a=null,_=null,T=!1,(Z||!d)&&(u=null,f=!0,m()),Ce(1),me(0,0),S.clear(),i.style.cursor=""}}}Xe();var od=document.querySelector("#music"),gn,ad,ho=0,ns=0,bM=[[50,57,65,69],[46,53,62,65],[48,55,64,67],[45,52,61,64]];function Gm(){if(!(!gn||gn.state!=="running"||localStorage.music!=="on"||document.hidden))for(ns<gn.currentTime&&(ns=gn.currentTime+.04);ns<gn.currentTime+.35;){let e=function(t,n,s,r){let o=gn.createOscillator(),a=gn.createGain();o.type=r<.1?"triangle":"sine",o.frequency.value=440*2**((t-69)/12),a.gain.setValueAtTime(0,ns),a.gain.linearRampToValueAtTime(n,ns+r),a.gain.exponentialRampToValueAtTime(1e-4,ns+s),o.connect(a).connect(ad),o.start(ns),o.stop(ns+s)},i=bM[Math.floor(ho/8)%4];ho%8===0&&(e(i[0]-12,.12,5,.6),e(i[1],.055,4,.7)),e(i[[0,1,2,1,3,2,1,2][ho%8]],.037,1.85,.025),ho%4===2&&e(i[ho%8===2?2:1]+12,.02,2.6,.22),ns+=.49,ho++}}function Wm(){od.textContent=window.AudioContext?"\u266B Music "+(localStorage.music==="on"?"on":"off"):"Music unavailable",od.disabled=!window.AudioContext}function ld(){let i=localStorage.music==="on"&&!document.hidden&&!window.portalMuted;i&&!gn&&window.AudioContext&&(gn=new AudioContext,ad=gn.createGain(),ad.connect(gn.destination),setInterval(Gm,140)),gn&&(i?gn.resume().then(Gm):gn.suspend())}Wm();od.onclick=()=>{localStorage.music=localStorage.music==="on"?"off":"on",Wm()};document.addEventListener("click",ld);window.addEventListener("portalvolume",()=>{gn&&ld()});document.addEventListener("visibilitychange",()=>{gn&&ld()});function SM(){let i=document.createElement("canvas");i.width=2048,i.height=512;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);for(let[a,l]of[[0,"#050b1a"],[.27,"#122645"],[.46,"#214767"],[.61,"#9c7693"],[.72,"#384462"],[1,"#081126"]])t.addColorStop(a,l);e.fillStyle=t,e.fillRect(0,0,2048,512);let n=517,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<2400;a++)e.fillStyle="rgba(200,227,255,"+s()*.8+")",e.fillRect(s()*2048,s()*270,s()*1.7+.32,1);for(let a=0;a<3;a++){let l=238+a*30;e.fillStyle=["#465777","#243956","#14243f"][a],e.beginPath(),e.moveTo(0,512);for(let c=0;c<=2048;c+=3){let u=c*Math.PI/1024;e.lineTo(c,l+Math.sin(u*16+a)*18+Math.cos(u*28+a)*12+Math.cos(u*65)*4+s()*4)}e.lineTo(2048,512),e.fill()}let r=new kn(i);r.colorSpace=Lt;let o=new je(new en(34,34,29,64,1,!0),new _t({side:Yt,map:r,fog:!1}));return o.position.y=1,o}function wM(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createRadialGradient(256,256,0,256,256,255);for(let[r,o]of[[0,"#fffdf3"],[.2,"#fff6dc"],[.211,"#ffeac2"],[.215,"#ffe8c798"],[.34,"#ffecbd39"],[.71,"#b0ddff18"],[1,"#8ecaff00"]])t.addColorStop(r,o);e.fillStyle=t,e.fillRect(0,0,512,512);let n=new kn(i);n.colorSpace=Lt;let s=new li(new Jn({map:n,fog:!1,depthWrite:!1}));return s.position.set(-8.8,5.95,-23),s.scale.setScalar(11.6),s}function qm(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new St,n=Array.from({length:118},()=>[Math.random()*Math.PI*2,6.25+Math.random()*2.7,Math.random()*6]),s=new Dt(new Float32Array(n.length*3),3);t.setAttribute("position",s);let r=new Gs(t,new fs({color:16759400,size:.042,transparent:!0,opacity:.8,blending:bn}));r.frustumCulled=!1,i.add(r),i.add(SM(),wM());let o=new Wi(10473471,2.5,6);return o.position.set(-1,2.6,1.7),i.add(o),function(a,l,c,u,d,h){let f=e.matches?0:a*.001;if(o.visible=c,!r.visible&&!c)return;n.forEach(([m,p,b],x)=>{let _=m+.06*f;s.setXYZ(x,Math.sin(_)*p,(b+f*.29)%6-1.4,Math.cos(_)*p)}),s.needsUpdate=!0;let g=0;for(let m of Object.values(l)){if(!c||m===h?.a||m===h?.d)continue;let p=f*1.85+g++*2.39,b=m.t==="r",x=Math.sin(p*.76);m.body.rotation.x=(b?.011:.016)*x,m.spine.rotation.set(.019*x,.048*Math.sin(p*.43),0),m.head.rotation.set(-.015*x,.072*Math.sin(p*.52),0);for(let _ of m.sides)_s(m,_);m.shield.rotation.z=.038*Math.cos(p),m.arm.rotation.x=(b?.19:.08)+.038*Math.cos(p*.84)}if(!c)return;let v=Math.max(6.25,6.6/u.aspect);u.position.set(.44*Math.sin(f*.18),1.28+.08*Math.cos(f*.32),v),d.set(0,1.23,0)}}Xe();var Xm=uh(qc()),Pa=O,Ti=Ut.smoothstep;function Ym(i,e,t,n=localStorage){let s=Object.values(i).filter(l=>l.t==="k"),r=s.find(l=>l.key[0]!==e),o=s.find(l=>l.key[0]===e),a=["2100","3200"].includes(n.speed);return{a:r,d:o,from:r.position.clone(),to:o.position.clone(),mate:!0,start:t,duration:Xm.default.battle("mate",a,Number(n.playback)||1),plan:{title:"Checkmate",reduced:n.effects==="low"||n.quality==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches}}}function $m(i){let e=new mt,t=new Wi(16777215,0,5),n=new _t({transparent:!0,depthWrite:!1,blending:bn}),s=new je(new hi(1,.014,6,64),n);s.rotation.x=Math.PI/2;let r=new Mn(new Vn(1),n,44),o=new Rt;return r.frustumCulled=!1,e.add(t,s,r),i.add(e),(a,l,c,u,d)=>{if(e.visible=!!a?.mate,!e.visible)return;let{a:h,d:f,from:g,to:v,plan:m}=a,p=v.clone().sub(g).normalize(),b=p.clone().cross(new Pa(0,1,0)),x=Math.atan2(p.x,p.z),_=Ti(l,0,.14)*(1-Ti(l,.866,1)),T=Ti(l,.23,.51)*_,S=Ti(l,.46,.73)*_,w=Ti(l,.43,.69),E=v.clone().lerp(g,.5),M=(P,U,k)=>{P.position.lerpVectors(U,E.clone().addScaledVector(p,k*.96),_);let B=P.key[0]==="w"?Math.PI:0,H=x+(k>0?Math.PI:0)-B;P.rotation.y=B+Math.atan2(Math.sin(H),Math.cos(H))*_,P.base.visible=_<.33,P.body.rotation.set(0,0,0),P.spine.rotation.set(0,0,0),P.head.rotation.set(0,0,0),Qi(P)};M(h,g,-1),M(f,v,1);let y=Ti(l,.08,.2)*(1-Ti(l,.29,.43));f.head.rotation.set(.24*y+.31*T,-.5*y,0),f.power(1-Ti(l,.16,.42)*_),sr(f,"kneel",Ti(l,.2,.52),_),f.body.position.y=-.199*f.body.scale.y*T;for(let P of f.sides){let U=P.s===-1;ys(P,(U?-.186:.156)*T,.199*T,0,.058*P.s*T,U?.95*T:0)}vt(f,f.sides[0],new Pa(-.16,.476,.19),T),vt(f,f.sides[1],new Pa(.19,.561,.216),T),sr(h,"raise",Ti(l,.47,.73),S),vt(h,h.sides[1],new Pa(.199,.899,.119),S),vt(h,h.sides[0],new Pa(-.222,.6,.07),S),h.head.rotation.x=-.135*S;for(let P of[h,f])for(let U of P.sides)_s(P,U);l>.44&&!a.knelt&&(a.knelt=!0,co("k")),l>.67&&!a.raised&&(a.raised=!0,co("q"));let C=es(h);if(n.color.set(C),t.color.set(C),n.opacity=.82*S,t.position.copy(h.position).addScaledVector(b,-.61).y=1.56,t.intensity=S*(m.reduced?.83:2.5),s.position.copy(h.position).y=.026,s.scale.setScalar(.33+.66*S),r.visible=S>0&&!m.reduced,r.visible){for(let P=0;P<r.count;P++){let U=P*2.4+l*3,k=(P*.397+l*2.9)%1;o.position.set(.78*Math.cos(U),k*2.35,.78*Math.sin(U)).add(h.position),o.scale.set(.016,.083,.016).multiplyScalar(Math.sin(Math.PI*k)),o.updateMatrix(),r.setMatrixAt(P,o.matrix)}r.instanceMatrix.needsUpdate=!0}for(let P of Object.values(d))P!==h&&P!==f&&(P.visible=_<.35);let D=f.position.clone().lerp(h.position,.21+.58*w);D.y=.82-.19*T+.53*w;let N=Math.max(4.22,4.72/c.aspect)+(m.reduced?0:1.97*Math.sin(w*Math.PI)),I=D.clone().addScaledVector(b,-N).addScaledVector(p,1.16*(2*w-1));return I.y+=.34-.58*w,c.position.lerp(I,_),u.lerp(D,_),E}}Xe();function TM(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function EM(i,e,t,n,s){let r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function AM(...i){let[e,...t]=i,n=e;for(let s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function CM(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function RM(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function fo(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,fo.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}RM(fo,Error);function cd(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}fo.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=cd("",r.line.toString().length," "),c=t[s.line-1],u=s.line===a.line?a.column:c.length+1,d=u-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+cd("",s.column-1," ")+cd("",d,"^")}else e+=`
 at `+o}return e};fo.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var u=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return t[c.type](c)}function a(c){var u=c.map(o),d,h;if(u.sort(),u.length>0){for(d=1,h=1;d<u.length;d++)u[d-1]!==u[d]&&(u[h]=u[d],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function IM(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:Ba},r=Ba,o="[",a='"',l="]",c=".",u="O-O-O",d="O-O",h="0-0-0",f="0-0",g="$",v="{",m="}",p=";",b="(",x=")",_="1-0",T="0-1",S="1/2-1/2",w="*",E=/^[a-zA-Z]/,M=/^[^"]/,y=/^[0-9]/,C=/^[.]/,D=/^[a-zA-Z1-8\-=]/,N=/^[+#]/,I=/^[!?]/,P=/^[^}]/,U=/^[^\r\n]/,k=/^[ \t\r\n]/,B=on("tag pair"),H=zt("[",!1),Q=zt('"',!1),re=zt("]",!1),pe=on("tag name"),he=yn([["a","z"],["A","Z"]],!1,!1),me=on("tag value"),Ce=yn(['"'],!0,!1),te=on("move number"),ie=yn([["0","9"]],!1,!1),we=zt(".",!1),De=yn(["."],!1,!1),Z=on("standard algebraic notation"),be=zt("O-O-O",!1),qe=zt("O-O",!1),F=zt("0-0-0",!1),le=zt("0-0",!1),oe=yn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),q=yn(["+","#"],!1,!1),K=on("suffix annotation"),ne=yn(["!","?"],!1,!1),ue=on("NAG"),Se=zt("$",!1),Ke=on("brace comment"),Ne=zt("{",!1),L=yn(["}"],!0,!1),A=zt("}",!1),X=on("rest of line comment"),se=zt(";",!1),de=yn(["\r",`
`],!0,!1),ae=on("variation"),Ge=zt("(",!1),Me=zt(")",!1),Be=on("game termination marker"),ke=zt("1-0",!1),ge=zt("0-1",!1),Le=zt("1/2-1/2",!1),Qe=zt("*",!1),We=on("whitespace"),Ae=yn([" ","	","\r",`
`],!1,!1),at=function(V,$){return CM(V,$)},z=function(V){return Object.fromEntries(V)},ve=function(V,$){return[V,$]},Te=function(V,$){return{root:V,marker:$}},Fe=function(V,$){return AM(TM(V),...$.flat())},_e=function(V,$,Y,fe,Re){return EM(V,$,Y,fe,Re)},ce=function(V){return V},ze=function(V){return V.replace(/[\r\n]+/g," ")},rt=function(V){return V.trim()},Ct=function(V){return V},xt=function(V,$){return{result:V,comment:$}},J=e.peg$currPos|0,rn=[{line:1,column:1}],En=J,Xn=e.peg$maxFailExpected||[],Ee=e.peg$silentFails|0,ss;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function zt(V,$){return{type:"literal",text:V,ignoreCase:$}}function yn(V,$,Y){return{type:"class",parts:V,inverted:$,ignoreCase:Y}}function Oa(){return{type:"end"}}function on(V){return{type:"other",description:V}}function vo(V){var $=rn[V],Y;if($)return $;if(V>=rn.length)Y=rn.length-1;else for(Y=V;!rn[--Y];);for($=rn[Y],$={line:$.line,column:$.column};Y<V;)i.charCodeAt(Y)===10?($.line++,$.column=1):$.column++,Y++;return rn[V]=$,$}function xo(V,$,Y){var fe=vo(V),Re=vo($),Ve={source:n,start:{offset:V,line:fe.line,column:fe.column},end:{offset:$,line:Re.line,column:Re.column}};return Ve}function Ye(V){J<En||(J>En&&(En=J,Xn=[]),Xn.push(V))}function ah(V,$,Y){return new fo(fo.buildMessage(V,$),V,$,Y)}function Ba(){var V,$,Y;return V=J,$=lh(),Y=G(),V=at($,Y),V}function lh(){var V,$,Y;for(V=J,$=[],Y=ka();Y!==t;)$.push(Y),Y=ka();return Y=ot(),V=z($),V}function ka(){var V,$,Y,fe,Re,Ve,Vt;return Ee++,V=J,ot(),i.charCodeAt(J)===91?($=o,J++):($=t,Ee===0&&Ye(H)),$!==t?(ot(),Y=ch(),Y!==t?(ot(),i.charCodeAt(J)===34?(fe=a,J++):(fe=t,Ee===0&&Ye(Q)),fe!==t?(Re=R(),i.charCodeAt(J)===34?(Ve=a,J++):(Ve=t,Ee===0&&Ye(Q)),Ve!==t?(ot(),i.charCodeAt(J)===93?(Vt=l,J++):(Vt=t,Ee===0&&Ye(re)),Vt!==t?V=ve(Y,Re):(J=V,V=t)):(J=V,V=t)):(J=V,V=t)):(J=V,V=t)):(J=V,V=t),Ee--,V===t&&Ee===0&&Ye(B),V}function ch(){var V,$,Y;if(Ee++,V=J,$=[],Y=i.charAt(J),E.test(Y)?J++:(Y=t,Ee===0&&Ye(he)),Y!==t)for(;Y!==t;)$.push(Y),Y=i.charAt(J),E.test(Y)?J++:(Y=t,Ee===0&&Ye(he));else $=t;return $!==t?V=i.substring(V,J):V=$,Ee--,V===t&&($=t,Ee===0&&Ye(pe)),V}function R(){var V,$,Y;for(Ee++,V=J,$=[],Y=i.charAt(J),M.test(Y)?J++:(Y=t,Ee===0&&Ye(Ce));Y!==t;)$.push(Y),Y=i.charAt(J),M.test(Y)?J++:(Y=t,Ee===0&&Ye(Ce));return V=i.substring(V,J),Ee--,$=t,Ee===0&&Ye(me),V}function G(){var V,$,Y;return V=J,$=j(),ot(),Y=ft(),Y===t&&(Y=null),ot(),V=Te($,Y),V}function j(){var V,$,Y,fe;for(V=J,$=Ue(),$===t&&($=null),Y=[],fe=ee();fe!==t;)Y.push(fe),fe=ee();return V=Fe($,Y),V}function ee(){var V,$,Y,fe,Re,Ve,Vt,jn;if(V=J,ot(),W(),ot(),$=ye(),$!==t){for(Y=Pe(),Y===t&&(Y=null),fe=[],Re=Oe();Re!==t;)fe.push(Re),Re=Oe();for(Re=ot(),Ve=Ue(),Ve===t&&(Ve=null),Vt=[],jn=$e();jn!==t;)Vt.push(jn),jn=$e();V=_e($,Y,fe,Ve,Vt)}else J=V,V=t;return V}function W(){var V,$,Y,fe,Re,Ve;for(Ee++,V=J,$=[],Y=i.charAt(J),y.test(Y)?J++:(Y=t,Ee===0&&Ye(ie));Y!==t;)$.push(Y),Y=i.charAt(J),y.test(Y)?J++:(Y=t,Ee===0&&Ye(ie));if(i.charCodeAt(J)===46?(Y=c,J++):(Y=t,Ee===0&&Ye(we)),Y!==t){for(fe=ot(),Re=[],Ve=i.charAt(J),C.test(Ve)?J++:(Ve=t,Ee===0&&Ye(De));Ve!==t;)Re.push(Ve),Ve=i.charAt(J),C.test(Ve)?J++:(Ve=t,Ee===0&&Ye(De));$=[$,Y,fe,Re],V=$}else J=V,V=t;return Ee--,V===t&&($=t,Ee===0&&Ye(te)),V}function ye(){var V,$,Y,fe,Re,Ve;if(Ee++,V=J,$=J,i.substr(J,5)===u?(Y=u,J+=5):(Y=t,Ee===0&&Ye(be)),Y===t&&(i.substr(J,3)===d?(Y=d,J+=3):(Y=t,Ee===0&&Ye(qe)),Y===t&&(i.substr(J,5)===h?(Y=h,J+=5):(Y=t,Ee===0&&Ye(F)),Y===t&&(i.substr(J,3)===f?(Y=f,J+=3):(Y=t,Ee===0&&Ye(le)),Y===t))))if(Y=J,fe=i.charAt(J),E.test(fe)?J++:(fe=t,Ee===0&&Ye(he)),fe!==t){if(Re=[],Ve=i.charAt(J),D.test(Ve)?J++:(Ve=t,Ee===0&&Ye(oe)),Ve!==t)for(;Ve!==t;)Re.push(Ve),Ve=i.charAt(J),D.test(Ve)?J++:(Ve=t,Ee===0&&Ye(oe));else Re=t;Re!==t?(fe=[fe,Re],Y=fe):(J=Y,Y=t)}else J=Y,Y=t;return Y!==t?(fe=i.charAt(J),N.test(fe)?J++:(fe=t,Ee===0&&Ye(q)),fe===t&&(fe=null),Y=[Y,fe],$=Y):(J=$,$=t),$!==t?V=i.substring(V,J):V=$,Ee--,V===t&&($=t,Ee===0&&Ye(Z)),V}function Pe(){var V,$,Y;for(Ee++,V=J,$=[],Y=i.charAt(J),I.test(Y)?J++:(Y=t,Ee===0&&Ye(ne));Y!==t;)$.push(Y),$.length>=2?Y=t:(Y=i.charAt(J),I.test(Y)?J++:(Y=t,Ee===0&&Ye(ne)));return $.length<1?(J=V,V=t):V=$,Ee--,V===t&&($=t,Ee===0&&Ye(K)),V}function Oe(){var V,$,Y,fe,Re;if(Ee++,V=J,ot(),i.charCodeAt(J)===36?($=g,J++):($=t,Ee===0&&Ye(Se)),$!==t){if(Y=J,fe=[],Re=i.charAt(J),y.test(Re)?J++:(Re=t,Ee===0&&Ye(ie)),Re!==t)for(;Re!==t;)fe.push(Re),Re=i.charAt(J),y.test(Re)?J++:(Re=t,Ee===0&&Ye(ie));else fe=t;fe!==t?Y=i.substring(Y,J):Y=fe,Y!==t?V=ce(Y):(J=V,V=t)}else J=V,V=t;return Ee--,V===t&&Ee===0&&Ye(ue),V}function Ue(){var V;return V=Je(),V===t&&(V=et()),V}function Je(){var V,$,Y,fe,Re;if(Ee++,V=J,i.charCodeAt(J)===123?($=v,J++):($=t,Ee===0&&Ye(Ne)),$!==t){for(Y=J,fe=[],Re=i.charAt(J),P.test(Re)?J++:(Re=t,Ee===0&&Ye(L));Re!==t;)fe.push(Re),Re=i.charAt(J),P.test(Re)?J++:(Re=t,Ee===0&&Ye(L));Y=i.substring(Y,J),i.charCodeAt(J)===125?(fe=m,J++):(fe=t,Ee===0&&Ye(A)),fe!==t?V=ze(Y):(J=V,V=t)}else J=V,V=t;return Ee--,V===t&&($=t,Ee===0&&Ye(Ke)),V}function et(){var V,$,Y,fe,Re;if(Ee++,V=J,i.charCodeAt(J)===59?($=p,J++):($=t,Ee===0&&Ye(se)),$!==t){for(Y=J,fe=[],Re=i.charAt(J),U.test(Re)?J++:(Re=t,Ee===0&&Ye(de));Re!==t;)fe.push(Re),Re=i.charAt(J),U.test(Re)?J++:(Re=t,Ee===0&&Ye(de));Y=i.substring(Y,J),V=rt(Y)}else J=V,V=t;return Ee--,V===t&&($=t,Ee===0&&Ye(X)),V}function $e(){var V,$,Y,fe;return Ee++,V=J,ot(),i.charCodeAt(J)===40?($=b,J++):($=t,Ee===0&&Ye(Ge)),$!==t?(Y=j(),Y!==t?(ot(),i.charCodeAt(J)===41?(fe=x,J++):(fe=t,Ee===0&&Ye(Me)),fe!==t?V=Ct(Y):(J=V,V=t)):(J=V,V=t)):(J=V,V=t),Ee--,V===t&&Ee===0&&Ye(ae),V}function ft(){var V,$,Y;return Ee++,V=J,i.substr(J,3)===_?($=_,J+=3):($=t,Ee===0&&Ye(ke)),$===t&&(i.substr(J,3)===T?($=T,J+=3):($=t,Ee===0&&Ye(ge)),$===t&&(i.substr(J,7)===S?($=S,J+=7):($=t,Ee===0&&Ye(Le)),$===t&&(i.charCodeAt(J)===42?($=w,J++):($=t,Ee===0&&Ye(Qe))))),$!==t?(ot(),Y=Ue(),Y===t&&(Y=null),V=xt($,Y)):(J=V,V=t),Ee--,V===t&&($=t,Ee===0&&Ye(Be)),V}function ot(){var V,$;for(Ee++,V=[],$=i.charAt(J),k.test($)?J++:($=t,Ee===0&&Ye(Ae));$!==t;)V.push($),$=i.charAt(J),k.test($)?J++:($=t,Ee===0&&Ye(Ae));return Ee--,$=t,Ee===0&&Ye(We),V}if(ss=r(),e.peg$library)return{peg$result:ss,peg$currPos:J,peg$FAILED:t,peg$maxFailExpected:Xn,peg$maxFailPos:En};if(ss!==t&&J===i.length)return ss;throw ss!==t&&J<i.length&&Ye(Oa()),ah(Xn,En<i.length?i.charAt(En):null,En<i.length?xo(En,En+1):xo(En,En))}var Kc=0xffffffffffffffffn;function hd(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Zm(i,e){return i*e&Kc}function PM(i){return function(){let e=BigInt(i&Kc),t=BigInt(i>>64n&Kc),n=Zm(hd(Zm(e,5n),7n),9n);return t^=e,e=(hd(e,24n)^t^t<<16n)&Kc,t=hd(t,37n),i=t<<64n|e,n}}var jc=PM(0xa187eb39cdcaed8f31c4b365b102e01en),LM=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>jc()))),DM=Array.from({length:8},()=>jc()),UM=Array.from({length:16},()=>jc()),ud=jc(),_n="w",qn="b",Xt="p",gd="n",Jc="b",Da="r",Ts="q",Jt="k",dd="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",uo=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,u=sn(r),d=sn(o);this.color=n,this.piece=s,this.from=u,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=u+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let h in st)st[h]&a&&(this.flags+=ar[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(ar.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(ar.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(ar.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(ar.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(ar.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(ar.BIG_PAWN)>-1}},ln=-1,ar={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var st={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},_d={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},NM={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},FM={..._d,...NM},nt={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},fd={b:[16,32,17,15],w:[-16,-32,-17,-15]},Km={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},OM=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],BM=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],kM={p:1,n:2,b:4,r:8,q:16,k:32},zM="pnbrqkPNBRQK",Jm=[gd,Jc,Da,Ts],VM=7,HM=6,GM=1,WM=0,Zc={[Jt]:st.KSIDE_CASTLE,[Ts]:st.QSIDE_CASTLE},Ss={w:[{square:nt.a1,flag:st.QSIDE_CASTLE},{square:nt.h1,flag:st.KSIDE_CASTLE}],b:[{square:nt.a8,flag:st.QSIDE_CASTLE},{square:nt.h8,flag:st.KSIDE_CASTLE}]},qM={b:GM,w:HM},pd="--";function lr(i){return i>>4}function Ua(i){return i&15}function jm(i){return"0123456789".indexOf(i)!==-1}function sn(i){let e=Ua(i),t=lr(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function La(i){return i===_n?qn:_n}function XM(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(jm(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function YM(i,e){let t=i.from,n=i.to,s=i.piece,r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let u=e[l].from,d=e[l].to,h=e[l].piece;s===h&&t!==u&&n===d&&(r++,lr(t)===lr(u)&&o++,Ua(t)===Ua(u)&&a++)}return r>0?o>0&&a>0?sn(t):a>0?sn(t).charAt(1):sn(t).charAt(0):""}function ws(i,e,t,n,s,r=void 0,o=st.NORMAL){let a=lr(n);if(s===Xt&&(a===VM||a===WM))for(let l=0;l<Jm.length;l++){let c=Jm[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|st.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function Qm(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Xt:(e=e.toLowerCase(),e==="o"?Jt:e)}function md(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Qc=class{_board=new Array(128);_turn=_n;_header={};_kings={w:ln,b:ln};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=dd,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:ln,b:ln},this._turn=_n,this._castling={w:0,b:0},this._epSquare=ln,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...FM},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:a,error:l}=XM(e);if(!a)throw new Error(l)}let r=s[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(jm(l))o+=parseInt(l,10);else{let c=l<"a"?_n:qn;this._put({type:l.toLowerCase(),color:c},sn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=st.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=st.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=st.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=st.QSIDE_CASTLE),this._epSquare=s[3]==="-"?ln:nt[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=nt.a8;o<=nt.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===_n?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==nt.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[_n]&st.KSIDE_CASTLE&&(s+="K"),this._castling[_n]&st.QSIDE_CASTLE&&(s+="Q"),this._castling[qn]&st.KSIDE_CASTLE&&(s+="k"),this._castling[qn]&st.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==ln)if(e)r=sn(this._epSquare);else{let o=this._epSquare+(this._turn===_n?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Xt){this._makeMove({color:c,from:l,to:this._epSquare,piece:Xt,captured:Xt,flags:st.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){r=sn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return LM[s][r][e]}_epKey(){return this._epSquare===ln?0n:DM[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return UM[e]}_computeHash(){let e=0n;for(let t=nt.a8;t<=nt.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=ud),e}_updateSetup(e){this._history.length>0||(e!==dd?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(dd)}get(e){return this._board[nt[e]]}findPiece(e){let t=[];for(let n=nt.a8;n<=nt.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(sn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(zM.indexOf(e.toLowerCase())===-1||!(n in nt))return!1;let s=nt[n];if(e==Jt&&!(this._kings[t]==ln||this._kings[t]==s))return!1;let r=this._board[s];return r&&r.type===Jt&&(this._kings[r.color]=ln),this._set(s,{type:e,color:t}),e===Jt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(nt[e]),t&&t.type===Jt&&(this._kings[t.color]=ln),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[nt.e1]?.type===Jt&&this._board[nt.e1]?.color===_n,t=this._board[nt.e8]?.type===Jt&&this._board[nt.e8]?.color===qn;(!e||this._board[nt.a1]?.type!==Da||this._board[nt.a1]?.color!==_n)&&(this._castling.w&=-65),(!e||this._board[nt.h1]?.type!==Da||this._board[nt.h1]?.color!==_n)&&(this._castling.w&=-33),(!t||this._board[nt.a8]?.type!==Da||this._board[nt.a8]?.color!==qn)&&(this._castling.b&=-65),(!t||this._board[nt.h8]?.type!==Da||this._board[nt.h8]?.color!==qn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===ln)return;let e=this._epSquare+(this._turn===_n?-16:16),t=this._epSquare+(this._turn===_n?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==La(this._turn)||this._board[t]?.type!==Xt){this._hash^=this._epKey(),this._epSquare=ln;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Xt;n.some(s)||(this._hash^=this._epKey(),this._epSquare=ln)}_attacked(e,t,n){let s=[];for(let r=nt.a8;r<=nt.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],a=r-t;if(a===0)continue;let l=a+119;if(OM[l]&kM[o.type]){if(o.type===Xt){if(a>0&&o.color===_n||a<=0&&o.color===qn)if(n)s.push(sn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(sn(r));continue}else return!0;let c=BM[l],u=r+c,d=!1;for(;u!==t;){if(this._board[u]!=null){d=!0;break}u+=c}if(!d)if(n){s.push(sn(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,nt[e],!0):this._attacked(this._turn,nt[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(La(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,nt[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,s=0;for(let r=nt.a8;r<=nt.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===Jc&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[Jc]===1||e[gd]===1))return!0;if(n===e[Jc]+2){let r=0,o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let s=this._moves({square:t,piece:n});return e?s.map(r=>new uo(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=La(a),c=nt.a8,u=nt.h1,d=!1;if(s)if(s in nt)c=u=nt[s],d=!0;else return[];for(let f=c;f<=u;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:g}=this._board[f],v;if(g===Xt){if(r&&r!==g)continue;v=f+fd[a][0],this._board[v]||(ws(o,a,f,v,Xt),v=f+fd[a][1],qM[a]===lr(f)&&!this._board[v]&&ws(o,a,f,v,Xt,void 0,st.BIG_PAWN));for(let m=2;m<4;m++)v=f+fd[a][m],!(v&136)&&(this._board[v]?.color===l?ws(o,a,f,v,Xt,this._board[v].type,st.CAPTURE):v===this._epSquare&&ws(o,a,f,v,Xt,Xt,st.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,p=Km[g].length;m<p;m++){let b=Km[g][m];for(v=f;v+=b,!(v&136);){if(!this._board[v])ws(o,a,f,v,g);else{if(this._board[v].color===a)break;ws(o,a,f,v,g,this._board[v].type,st.CAPTURE);break}if(g===gd||g===Jt)break}}}}if((r===void 0||r===Jt)&&(!d||u===this._kings[a])){if(this._castling[a]&st.KSIDE_CASTLE){let f=this._kings[a],g=f+2;!this._board[f+1]&&!this._board[g]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,g)&&ws(o,a,this._kings[a],g,Jt,void 0,st.KSIDE_CASTLE)}if(this._castling[a]&st.QSIDE_CASTLE){let f=this._kings[a],g=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,g)&&ws(o,a,this._kings[a],g,Jt,void 0,st.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let h=[];for(let f=0,g=o.length;f<g;f++)this._makeMove(o[f]),this._isKingAttacked(a)||h.push(o[f]),this._undoMove();return h}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(pd,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===sn(r[o].from)&&e.to===sn(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&st.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new uo(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=La(t);if(this._push(e),e.flags&st.NULL_MOVE){t===qn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=ln;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&st.EP_CAPTURE&&(this._turn===qn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Jt){if(this._kings[t]=e.to,e.flags&st.KSIDE_CASTLE){let s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&st.QSIDE_CASTLE){let s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=Ss[t].length;s<r;s++)if(e.from===Ss[t][s].square&&this._castling[t]&Ss[t][s].flag){this._castling[t]^=Ss[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=Ss[n].length;s<r;s++)if(e.to===Ss[n][s].square&&this._castling[n]&Ss[n][s].flag){this._castling[n]^=Ss[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&st.BIG_PAWN){let s;t===qn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Xt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Xt&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=ln}else this._epSquare=ln;e.piece===Xt?this._halfMoves=0:e.flags&(st.CAPTURE|st.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===qn&&this._moveNumber++,this._turn=n,this._hash^=ud}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new uo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ud;let n=this._turn,s=La(n);if(t.flags&st.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&st.EP_CAPTURE){let r;n===qn?r=t.to-16:r=t.to+16,this._set(r,{type:Xt,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(st.KSIDE_CASTLE|st.QSIDE_CASTLE)){let r,o;t.flags&st.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],s=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+e),s=!0;s&&this._history.length&&n.push(e);let r=h=>{let f=this._comments[this.fen()];if(typeof f<"u"){let g=h.length>0?" ":"";h=`${h}${g}{${f}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(h,f){for(let g of f.split(" "))if(g){if(h+g.length>t){for(;c();)h--;n.push(e),h=0}n.push(g),h+=g.length,n.push(" "),h++}return c()&&h--,h},d=0;for(let h=0;h<a.length;h++){if(d+a[h].length>t&&a[h].includes("{")){d=u(d,a[h]);continue}d+a[h].length>t&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):h!==0&&(n.push(" "),d++),n.push(a[h]),d+=a[h].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??_d[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=_d[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let s=IM(e);this.reset();let r=s.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&st.KSIDE_CASTLE)n="O-O";else if(e.flags&st.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&st.NULL_MOVE)return pd;if(e.piece!==Xt){let s=YM(e,t);n+=e.piece.toUpperCase()+s}e.flags&(st.CAPTURE|st.EP_CAPTURE)&&(e.piece===Xt&&(n+=sn(e.from)[0]),n+="x"),n+=sn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=md(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==pd)return{color:this._turn,from:0,to:0,piece:"k",flags:st.NULL_MOVE};let s=Qm(n),r=this._moves({legal:!0,piece:s});for(let h=0,f=r.length;h<f;h++)if(n===md(this._moveToSan(r[h],r)))return r[h];if(t)return null;let o,a,l,c,u,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0))),s=Qm(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let h=0,f=r.length;h<f;h++)if(l){if((!o||o.toLowerCase()==r[h].piece)&&nt[l]==r[h].from&&nt[c]==r[h].to&&(!u||u.toLowerCase()==r[h].promotion))return r[h];if(d){let g=sn(r[h].from);if((!o||o.toLowerCase()==r[h].piece)&&nt[c]==r[h].to&&(l==g[0]||l==g[1])&&(!u||u.toLowerCase()==r[h].promotion))return r[h]}}else if(n===md(this._moveToSan(r[h],r)).replace("x",""))return r[h];return null}ascii(){let e=`   +------------------------+
`;for(let t=nt.a8;t<=nt.h1;t++){if(Ua(t)===0&&(e+=" "+"87654321"[lr(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===_n?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=nt.a8;n<=nt.h1;n++)this._board[n]==null?t.push(null):t.push({square:sn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in nt){let t=nt[e];return(lr(t)+Ua(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?n.push(new uo(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[Jt,Ts])t[s]!==void 0&&(t[s]?this._castling[e]|=Zc[s]:this._castling[e]&=~Zc[s]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[Jt]===void 0||t[Jt]===n[Jt])&&(t[Ts]===void 0||t[Ts]===n[Ts])}getCastlingRights(e){return{[Jt]:(this._castling[e]&Zc[Jt])!==0,[Ts]:(this._castling[e]&Zc[Ts])!==0}}moveNumber(){return this._moveNumber}};var kt=i=>document.querySelector(i),_i=kt("canvas"),ur=kt("aside"),Es=kt("dialog"),sh=kt("#angle"),Cs=kt("#skip"),eh=new zc({canvas:_i,alpha:!0,antialias:!0}),Qt=new qo,Ot=new an(36,1,.1,100),e0=Fm(Qt),t0=$m(Qt),Ln=document.createElement("div");Ln.id="cinema";kt("section").append(Ln);var yd;function Sd(i){if(yd!==i&&(yd=i,document.body.classList.toggle("cinematic",!!i),delete Ln.dataset.phase,i)){let e=t=>t.key[0]==="w"?"Frost":"Eclipse";Ln.textContent=e(i.a)+" "+wi[i.a.t]+"   \u2694   "+e(i.d)+" "+wi[i.d.t],i.mate&&(Ln.textContent=e(i.a)+" wins"),Ln.dataset.title=i.plan.title,Ln.dataset.sequence=i.plan.id||"mate",Ln.dataset.duration=i.duration,Cs.textContent=i.mate?"Skip ending":"Skip duel"}}var n0=matchMedia("(pointer: coarse)"),It=null,po=Hm(_i,sh,()=>!!wt,()=>Tn()?It?.side||"w":null);Qt.add(new fa(16774108,9015756,1.7));for(let[i,e,t]of[[-5,4,16769455],[4,-6,10538751]]){let n=new qi(t,2.4);n.position.set(i,6,e),Qt.add(n)}var h0=new Rn,$M={},ZM={};function pi(i,e,t,n,s,r,o,a,l){let c=l===void 0?h0:ZM[l]??=new en(l*.5,.5,1,10),u=new je(c,$M[e]??=new Hn({fog:!1,color:e,metalness:.32,roughness:.46,flatShading:!0}));return u.position.set(t,n,s),u.scale.set(r,o,a),i.add(u),u}var th=15185500,u0=1383469,mi={},cr=i=>new O(i.charCodeAt(0)-100.5,0,4.5-Number(i[1])),KM=Qt.children.length,Dn=new mt;pi(Dn,u0,0,-.31,0,8.59,.5,8.59);for(let i of[-.075,-.14,-.49])pi(Dn,i===-.14?9725511:th,0,i,0,8.62,.028,8.62);for(let i of[-1,1]){for(let e of[4.013,4.266])pi(Dn,th,0,-.046,e*i,8.55,.02,.018),pi(Dn,th,e*i,-.046,0,.018,.02,8.55);for(let e=-3;e<=3;e++)pi(Dn,11306581,e,-.038,4.135*i,.044,.01,.044).rotation.y=.785,pi(Dn,11306581,4.135*i,-.038,e,.044,.01,.044).rotation.y=.785}for(let i of[-4.15,4.15])for(let e of[-4.15,4.15])pi(Dn,th,i,-.24,e,.385,.62,.385,1),pi(Dn,u0,i,.084,e,.3,.056,.3,1),pi(Dn,e>0?6807284:11700991,i,.152,e,.195,.119,.195,.025);Zi(Dn,"board-frame");Dn.children[0].material=Dn.children[0].material.clone();Dn.children[0].material.fog=!1;Qt.add(Dn);for(let i=0;i<8;i++)for(let e=1;e<=8;e++){let t="abcdefgh"[i]+e;mi[t]=pi(Qt,(i+e)%2?3493481:12766162,i-3.5,-.056,4.5-e,.991,.11,.991),mi[t].name=t,mi[t].base=mi[t].material}Kp(mi);for(let i of new Set(Object.values(mi).map(e=>e.material))){let e=new Mn(h0,i,32),t=0;for(let n of Object.values(mi))n.material===i&&(n.updateMatrixWorld(),n.visible=!1,e.setMatrixAt(t++,n.matrix));Qt.add(e)}Zp(Qt,pi);var JM=qm(Qt),QM=new St().setFromPoints(Array.from({length:2500},()=>new O().randomDirection().multiplyScalar(30)));Qt.add(new Gs(QM,new fs({size:.046,color:16768932})));var d0=Jp(Qt,eh,Qt.children.slice(KM).filter(i=>!mi[i.name])),Ei=Vm(Qt),wd=$p(Qt,mi),vd=!0,i0="",xd,Md=!1,Is=()=>{vd=!0},yo=jp(ur,{choose:v0,canMove:Fa,hover:Na,redraw:Is,modal:Es}),mo=em(ur,{resign:tb,draw:nb,again:ib,menu:()=>Ri("")}),f0=typeof Tt=="function"?Tt({panel:ur,botName:so,ui:yi,resetClock:Wu,busy:()=>Tn()&&!Gt,begin(i,e){Ri("local",i,e)},fallback(){Ri("pc")},menu(){Ri("")},apply(i){ih(i,!0)},notify:mo.notify,end(i,e,t){It&&!Gt&&(go(i,e,t),yi())}}):null;function Tn(){return["pc","local"].includes(wt)}function p0(){return{game:tt,mode:wt,result:Gt,previous:oh,checked:xd,selected:gi,options:dr}}function Na(i){i!==i0&&(i0=i,wd.hover(i||null),yo.inspect(i),Is())}for(let i of["input","click","wheel","pointerup","pointercancel","visibilitychange"])document.addEventListener(i,Is,{capture:!0,passive:!0});window.addEventListener("resize",Is);typeof ResizeObserver<"u"&&new ResizeObserver(Is).observe(_i);var Td="wr",Ed,Ai=null;function Rs({color:i,type:e,square:t},n=Wc(i+e)){let s=ym(i+e,n);return s.position.copy(cr(t)),s.rotation.y=i==="w"?Math.PI:0,Qt.add(s),s}function m0(i){i.mesh.material.userData.burn.value=0,i.mesh.material.userData.power.value=1,i.spent?.dispose(),i.mesh.skeleton.dispose(),Qt.remove(i)}function g0(){for(let i of Object.values(bt))m0(i);bt={}}function jM(i){let e={},t=tt.board().flat();for(let n of t){if(!n)continue;let s=bt[n.square];s&&s!==i.a&&s!==i.d&&s!==i.castle?.rook&&s.key===n.color+n.type&&(s.visible=!0,e[n.square]=s)}for(let[n,s]of Object.entries(bt))e[n]||m0(s);for(let n of t)n&&!e[n.square]&&(e[n.square]=Rs(n));bt=e,is("")}function Ad(i,e,t=!1){g0(),Ai=null,t||Ei.reset(),Td=i,Ed=e;let n=bt.d4=Rs({color:i[0],type:i[1],square:"d4"},e);n.position.set(0,0,0),n.rotation.y=.33}function eb(){Ad(Td,Ed),Ai={a:bt.d4,from:new O(-1.5,0,-1.9),to:new O(1.5,0,1.9),start:performance.now(),duration:bt.d4.t==="r"?3960:bt.d4.t==="n"?1640:2900}}var tt,bt={},wt="",Gt="",gi="",dr=[],He,rh,Ci,Cd="",nh=null;function go(i,e,t){Gt||(Gt=i,Cd=e,nh=t,clearTimeout(rh),Ci?.terminate(),Ci=null,Es.close(),is(""),om(tt,wt,Gt,It?.label,e))}function tb(i){if(!(Gt||!Tn())){if(It){It.resign()||mo.notify("Reconnecting. Try again shortly.");return}_o(!0)||(go(i==="w"?"Eclipse wins":"Frost wins","Resignation",i==="w"?"b":"w"),yi())}}function nb(i){if(!(Gt||!Tn())){if(It){It.draw(i)||mo.notify("Reconnecting. Try again shortly.");return}if(wt==="pc"){let e={p:1,n:3,b:3,r:5,q:9,k:0},t=tt.board().flat().filter(Boolean),n=t.reduce((s,r)=>s+(r.color==="w"?1:-1)*e[r.type],0);if(n<3&&!(t.length<=10&&n>=0))return mo.notify(so()+" declined the draw.")}_o(!0)||(go("Draw","Draw by agreement",null),yi())}}function ib(){if(It)return It.rematch();window.crownStartWithAd?window.crownStartWithAd(()=>Ri(wt),"next"):Ri(wt)}function Rd(){if(g0(),wt==="forge")return is("");if(!wt){let i=bt.c4=Rs({color:"w",type:"r",square:"c4"}),e=bt.f4=Rs({color:"b",type:"q",square:"f4"});i.position.set(-1.29,0,0),e.position.set(1.29,0,0),i.rotation.y=.49,e.rotation.y=-.49;for(let t of[i,e])t.scale.setScalar(1.35);return is("")}tt.board().flat().filter(Boolean).forEach(i=>bt[i.square]=Rs(i)),is("")}var oh,As=[];function is(i){gi=i,dr=i?tt.moves({square:i,verbose:!0}):[],xd=tt.inCheck()?tt.board().flat().find(e=>e?.type==="k"&&e.color===tt.turn())?.square:null,Na(""),Is(),wd.mark(gi,dr,oh,xd),_0()}function _0(){let i=kt("#pieceInfo");if(i.hidden=!gi||!!Gt,!i.hidden){let e=new Set(dr.map(t=>t.to)).size;i.textContent=wi[tt.get(gi).type]+"  \xB7  "+gi.toUpperCase()+"   /   "+e+" legal move"+(e===1?"":"s")}Tn()&&yo.update(p0())}var s0=(i,e,t)=>"<label>"+i+'<select id="'+e+'">'+Object.entries(wi).map(([n,s])=>'<option value="'+n+'" '+(t===n?"selected":"")+">"+s+"</option>").join("")+"</select></label>",r0={};kt("#preview").onclick=()=>Ri("demo");function yi(){if(Is(),window.crownPlay(!!(Tn()&&!Gt&&!document.hidden)),document.body.classList.toggle("playing",Tn()),document.body.classList.toggle("title",!wt),kt("#preview").hidden=!!wt,document.body.classList.toggle("studio",wt==="forge"),document.body.classList.toggle("arena",wt==="demo"),wt==="forge"){kt("#march")||dm(ur,Ad,eb);return}if(wt==="demo"){kt("#attacker")||(ur.innerHTML='<small>COMBAT PREVIEW</small><h1>Duel arena</h1><label>Attacking faction<select id="team"><option value="w">Frost</option><option value="b">Eclipse</option></select></label><div class="fields">'+s0("Attacker","attacker","p")+s0("Defender","defender","p")+'</div><span>King defeats are exclusive to this preview.</span><button class="primary" id="duel">Play duel</button><button data-mode="forge">Armory</button><button data-mode="">Back to menu</button>',kt("#duel").onclick=()=>{He=null,Rd();let i=kt("#team").value,e=bt.d4=Rs({type:kt("#attacker").value,color:i,square:"d4"}),t=bt.e5=Rs({type:kt("#defender").value,color:i==="w"?"b":"w",square:"e5"});He={a:e,d:t,start:performance.now(),from:cr("d4"),to:cr("e5")};let n=e.t+t.t;r0[n]??=0,He.plan=nd(He,{preview:!0,ordinal:r0[n]++}),He.duration=He.plan.duration,Cs.hidden=!1,kt("#duel").textContent="Replay duel"},kt("#duel").click());return}if(wt){yo.mount({...p0(),winner:nh,level:Aa()+1+" \xB7 "+so(),history:As}),It?.render(Gt),mo.sync({controller:It,result:Gt,mode:wt,reason:Cd,winner:nh,animating:!!He,side:It?.side||(wt==="pc"?"w":tt.turn()),moves:As.length}),_o();return}ur.innerHTML=sm(),f0?.menu(),kt("#botLevel").onchange=i=>{io.level=localStorage.level=i.target.value,yi(),kt("#botLevel").focus({preventScroll:!0})},_0(),_o()}function _o(i=!1){return It?(Ea(tt.turn(),!Gt),!1):!Tn()||Gt&&!i?(Gt&&Tn()&&Ea(tt.turn(),!1),!1):Ea(tt.turn(),!He,i)?(is(""),Ea(tt.turn(),!0,!0),clearTimeout(rh),Es.close(),go((tt.turn()==="w"?"Eclipse":"Frost")+" wins on time","Time expired",tt.turn()==="w"?"b":"w"),yi(),!0):!1}setInterval(_o,150);function Ri(i,e=null,t=[]){mo.reset(),nh=null,Cd="",It&&It!==e&&It.close(),It=e,Ci?.terminate(),Ci=null,Sd(null),yo.reset(e?.side),po.reset(!0),Ai=null,Md=!1,Ei.reset(),clearTimeout(rh),He=null,Cs.hidden=!0,Es.close(),Wu(),wt=i,Gt="",po.configure(),sh.value=e?.side==="b"?180:0,tt=new Qc,As=t.map(n=>tt.move(n)),oh=As.at(-1),i==="demo"&&tt.clear(),Rd(),yi()}ur.onclick=i=>{let e=i.target;if(e.id==="settings")return tm();if(e.id==="history")return am();let t=i.target.closest("[data-mode]");if(t){let n=t.dataset.mode;n&&["pc","local"].includes(n)&&window.crownStartWithAd?window.crownStartWithAd(()=>Ri(n),"start"):Ri(n)}};kt("#reset").onclick=()=>{po.reset(),yd||(sh.value=It?.side==="b"?180:0)};kt("#reset").onpointerup=i=>{i.pointerType==="touch"&&kt("#reset").click()};async function sb(){await pm(),Ri(""),f0?.init(),window.requestIdleCallback&&window.requestIdleCallback(d0.prepare,{timeout:4e3}),mm().then(Is).catch(()=>{}),document.addEventListener("visibilitychange",yi),window.addEventListener("pageshow",yi),eh.setAnimationLoop(ob)}var bd=new ma;function Fa(){return Tn()&&!He&&!Gt&&(wt!=="pc"||tt.turn()==="w")&&(!It||It.canMove(tt.turn()))}function y0(i){return bd.setFromCamera({x:i.offsetX/_i.clientWidth*2-1,y:1-i.offsetY/_i.clientHeight*2},Ot),bd.intersectObjects(Object.values(mi))[0]?.object}_i.addEventListener("pointermove",i=>{let e=Fa()&&!i.buttons&&i.pointerType==="mouse"&&y0(i),t=e&&(tt.get(e.name)?.color===tt.turn()||dr.some(n=>n.to===e.name));Na(e?.name||""),i.buttons||(_i.style.cursor=t?"pointer":"")});_i.addEventListener("pointerleave",()=>Na(""));_i.onclick=i=>{if(!Fa())return;let e=y0(i),n=e&&(tt.get(e.name)?.color===tt.turn()||dr.some(r=>r.to===e.name))?e:bd.intersectObjects([...Object.values(mi),...Object.values(bt)],!0)[0]?.object;if(!n)return;for(;n.parent!==Qt;)n=n.parent;let s=n.name||Object.keys(bt).find(r=>bt[r]===n);v0(s)};function v0(i){if(!Fa()||!i)return;let e=dr.find(t=>t.to===i);if(!e){let t=tt.get(i);is(t?.color===tt.turn()&&i!==gi?i:""),t&&t.color!==tt.turn()&&Na(i);return}if(e.promotion){Es.innerHTML="<h2>Promote pawn</h2>";for(let[t,n]of Object.entries({q:"Queen",r:"Rook",b:"Bishop",n:"Knight"})){let s=document.createElement("button");s.textContent=n,Es.append(s),s.onclick=()=>{Es.close(),ih({from:gi,to:i,promotion:t})}}Es.showModal()}else ih({from:gi,to:i})}function ih(i,e=!1){if(It&&!e){Fa()&&It.submit(i,As.length),is("");return}if(He&&hr(),_o(!0))return;let t=tt.move(i);oh=t,As.push(t),is(""),!It&&tt.isGameOver()&&(tt.isCheckmate()?go((t.color==="w"?"Frost":"Eclipse")+" wins","Checkmate",t.color):go("Draw",tt.isStalemate()?"Stalemate":tt.isInsufficientMaterial()?"Insufficient material":tt.isThreefoldRepetition()?"Threefold repetition":"Fifty-move rule",null));let n=bt[t.from],s=t.captured&&bt[t.isEnPassant()?t.to[0]+t.from[1]:t.to];if(He={a:n,d:s,start:performance.now(),from:cr(t.from),to:cr(t.to)},s){let r=As.filter(o=>o.piece===n.t&&o.captured===s.t).length-1;He.plan=nd(He,{ordinal:r,important:tt.inCheck()||!!t.promotion}),He.duration=He.plan.duration}if(s&&localStorage.speed!=="0"){let r=As.at(-2);km(He,t,r?.captured&&r.to===t.to)}if(t.isKingsideCastle()||t.isQueensideCastle()){let r=t.isKingsideCastle(),o=t.from[1],a=(r?"h":"a")+o;He.castle={rook:bt[a],start:cr(a),end:cr((r?"f":"d")+o)}}(s?localStorage.speed==="0":yo.large)&&hr(),Cs.hidden=!He?.d,yi()}function hr(){if(!He)return;if(He.d&&Ei.reset(),Sd(null),wt==="demo"){let s=He.a.t,r=He.a.key[0];He=null,Cs.hidden=!0,Rd(),bt.e5=Rs({type:s,color:r,square:"e5"});return}let i=!He.mate&&tt.isCheckmate()&&localStorage.speed!=="0",e=He;if(He=null,Cs.hidden=!0,jM(e),i){He=Ym(bt,tt.turn(),performance.now()),Cs.hidden=!1;return}let t=wt==="pc"&&!Gt&&tt.turn()==="b",n=t&&e.walk&&!e.skipped?Math.round(1050*e.walk.scale):0;It||nm(n),tt.isCheckmate()&&(It?It.side!==tt.turn():wt==="local"||wt==="pc"&&tt.turn()==="b")&&im(),t&&(rh=setTimeout(rb,n+280)),(Gt||It?.offer)&&yi()}Cs.onclick=()=>{He&&(He.skipped=!0),hr()};function rb(){if(wt!=="pc"||Gt||tt.turn()!=="b")return;let i=tt,e=t=>{tt===i&&(Ci?.terminate(),Ci=null,tt===i&&!Gt&&wt==="pc"&&tt.turn()==="b"&&ih(t||tt.moves()[0]))};try{Ci=new Worker("./bot.js"),Ci.onmessage=t=>e(t.data),Ci.onerror=t=>{t.preventDefault(),e()},Ci.postMessage({fen:tt.fen(),level:Aa()})}catch{e()}}var o0=-100,a0=0,l0=0,c0;function ob(i){if(document.hidden)return;if(yo.large&&Tn()&&!He?.d){He&&hr();return}let e=Ai||He||po.moving||Ei.active||Md;if(!vd&&!e&&(Tn()||i-o0<32))return;if(vd=!1,o0=i,Ot.up.set(0,1,0),He?.walk){let h=He,f=h.frame===void 0?0:Math.min(100,Math.max(0,i-h.frame));h.frame=i,h.elapsed+=f,h.start=i-h.elapsed+h.walk.total,h.walk.start=i-h.elapsed+h.walk.lead}let t=!!He?.d;Sd(t?He:null);let n=_i.clientWidth,s=_i.clientHeight;if(!n||!s)return;let r=localStorage.quality||"auto";(a0!==n||l0!==s||r!==c0)&&(c0=r,a0=n,l0=s,eh.setDrawingBufferSize(n,s,Math.min(Math.max(devicePixelRatio,n0.matches?1:1.25),r==="low"?1:n0.matches?1.5:2,Math.sqrt((r==="low"?84e4:r==="high"?36e5:16e5)/(n*s))))),Ot.aspect=n/s;let o=sh.value*Math.PI/180,a=Math.max(18,18.8/Ot.aspect);s<470&&wt&&(a*=Ot.aspect<1?.86:1.07),Ot.position.set(Math.sin(o)*.57,.822,Math.cos(o)*.57).multiplyScalar(a);let l=new O(.58*Math.sin(o),.15,.58*Math.cos(o));if(e0(null),t0(null),Ei.hide(),JM(i,bt,!wt,Ot,l,He),Tn()&&(Md=zm(bt,gi,He,i)),wt==="forge"){let h=bt.d4,f=Ai?.start;if(Ai&&Ei.walk(Ai,i,Ot)){let b=Ai.to.clone();Ad(Td,Ed,!0),bt.d4.position.copy(b)}let g=bt.d4.position,v=bt.d4.body.scale.y;l.copy(g),l.y=v*.526+Math.max(0,h.body.position.y)*.85;let m=Ai?Math.sin(Math.PI*(i-f)/Ai.duration):0,p=Math.max(1.18,1.06/Ot.aspect)*v*(2.02+.4*m);Ot.position.copy(l).add(new O(Math.sin(o)*p,(.12+m*.31)*v,Math.cos(o)*p))}let c=wt==="forge"?new O:null,u=0;if(He){let{a:h,d:f,start:g,from:v,to:m}=He;if(He.mate){let p=Math.max(0,(i-g)/He.duration);if(p>=1)hr();else{let b=t0(He,p,Ot,l,bt);p>.055&&p<.949&&(c=b)}}else if(!f)Ei.walk(He,i,Ot)&&hr();else if(He.walk&&i<g){let p=He.walk,b=i<p.start?"face":i<p.start+p.duration?"approach":"guard";Ln.dataset.phase!==b&&(Ln.dataset.phase=b,Ln.dataset.title=p.label),i>=p.start&&Ei.walk(p,Math.min(i,p.start+p.duration),Ot),rd(He,Ot,l)}else{let p=Math.max(0,(i-g)/He.duration);if(p>=1)hr();else{He.walk&&p<.1&&rd(He,Ot,l),Ln.dataset.phase!=="duel"&&(Ln.dataset.phase="duel",Ln.dataset.title=He.plan.title),p>.041&&p<.963&&(c=m.clone().addScaledVector(m.clone().sub(v).normalize(),-.52),u=Math.atan2(m.x-v.x,m.z-v.z));let b=e0(He,p,Ot,l,bt);!He.plan.reduced&&b.age>=0&&!b.miss&&b.heavy&&He.stomp!==b.index&&(Ei.stamp(b.source,b.contact,i),He.stomp=b.index)}}}wd.layer.visible=Tn()&&!He,Ei.tick(i,Ot),po.switchDuel(wt==="demo"||!!He?.d),po.apply(Ot,l,He?.d?He:null);let d=Tn()&&r!=="high"&&Ot.zoom<(r==="low"?2.25:1.64);for(let h of Object.values(bt))gm(h,d&&h!==He?.a&&h!==He?.d&&h!==bt[gi]);d0(c,i,u,Ot,r),Ot.lookAt(l),Ot.updateProjectionMatrix(),eh.render(Qt,Ot),window.crownReady()}sb().catch(i=>{console.error(i),window.crownFail()});})();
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
