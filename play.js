(()=>{var kg=Object.create;var Pf=Object.defineProperty;var Og=Object.getOwnPropertyDescriptor;var zg=Object.getOwnPropertyNames;var Vg=Object.getPrototypeOf,Hg=Object.prototype.hasOwnProperty;var vl=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Gg=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Wg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of zg(e))!Hg.call(i,s)&&s!==t&&Pf(i,s,{get:()=>e[s],enumerable:!(n=Og(e,s))||n.enumerable});return i};var jh=(i,e,t)=>(t=i!=null?kg(Vg(i)):{},Wg(e||!i||!i.__esModule?Pf(t,"default",{value:i,enumerable:!0}):t,i));function Xg(){try{return localStorage.getItem("level"),localStorage}catch{let i=new Map;return{getItem:e=>i.get(e)??null,setItem:(e,t)=>i.set(e,t),removeItem:e=>i.delete(e)}}}function Kg(){let i=window.crownSDK?.data;if(!i?.getItem)return null;try{return i.getItem("veteran"),i}catch{return null}}function Ts(i){try{return Hr.getItem(i)??null}catch{return null}}function Dt(i,e=null){let t=Ts(i);if(t===null)return e;try{return JSON.parse(t)??e}catch{return typeof e=="object"&&e!==null?e:t}}function Wt(i,e){try{e===null?Hr.removeItem(i):Hr.setItem(i,typeof e=="string"?e:JSON.stringify(e))}catch(t){console.warn("Progress was not saved",t)}}var qg,Jo,Hr,Yg,nr=vl(()=>{Fe();Be();qg=["level","defeatedBots","records","crownModels","stars","veteran","guided","seenDuels","currentGame","daily","miniBattles"];Jo=Xg();Hr=Kg()||Jo,Yg=Hr!==Jo;if(Yg&&!Jo.getItem("crownMigrated"))try{for(let i of qg){let e=Jo.getItem(i);e!==null&&Hr.getItem(i)==null&&Hr.setItem(i,e)}Jo.setItem("crownMigrated","1")}catch(i){console.warn("Progress migration",i)}});var xl,Rf,eu,tu,Cf=vl(()=>{Fe();Be();xl=[5,10,15,20,30,40,50,65,80,100,125,150,200],Rf=(i,e)=>Math.ceil(xl[i]/(e?2:1)),eu=60,tu=50});async function Qo(){if(!Ni){let i=Ts("boardKey");return i?{key:i}:null}try{return{jwt:await bl().getUserToken({signingKeyType:"IN_GAME_AUTH"})}}catch{return null}}async function Gr(i,e={}){let t;try{t=await(await fetch($g,{method:"POST",signal:AbortSignal.timeout(9e3),body:JSON.stringify({action:i,site:Ni?"portal":"pages",...e})})).json()}catch{}return t&&typeof t=="object"?t:{error:"unavailable"}}async function mt(){let i=await Qo();return i&&(await Gr("seat",i)).ticket||""}function gt(i){let e=document.createElement("dialog");e.id="leaderboard",e.setAttribute("aria-labelledby","boardTitle"),e.innerHTML='<div class="rail"><h2 id="boardTitle">Leaderboard</h2><button type="button" data-close>Close</button></div><div class="boardTabs" role="group" aria-label="Period"><button type="button" data-period="day">Today</button><button type="button" data-period="week">This week</button></div><p class="resets"></p><ol></ol><div class="boardMe"></div><p class="boardError" role="alert"></p><details><summary>Points and privacy</summary><p>Beat a bot: '+xl[0]+" to "+xl.at(-1)+" points. Stronger bots give more, and hints or undo halve it. Win an online match: "+eu+". Solve the daily challenge: "+tu+". Matches with invited friends don't count.</p><p>We store your "+(Ni?"CrazyGames username":"username")+" and points to show this board. Points are deleted after two weeks, and names after 90 days without playing. You can remove yours here at any time.</p></details>",document.body.append(e);let t=C=>e.querySelector(C),n=t("ol"),s=t(".boardMe"),r=t(".boardError"),o=t(".resets"),a="day",l=null,c=null,h={kind:""},d=!1,u=0,f=()=>Ts("boardOff")!==null,g=(C,I,B="")=>{let z=document.createElement("button");return z.type="button",z.textContent=C,z.className=B,z.onclick=I,z};function y(C){let I=Math.max(1,Math.ceil(C/6e4)),B=Math.floor(I/60),z=Math.floor(B/24);return z?z+"d "+B%24+"h":B?B+"h "+I%60+"m":I+"m"}function m(C){let I=document.createElement("li"),B=document.createElement("strong"),z=document.createElement("span"),L=document.createElement("b");return L.textContent=C.rank,B.textContent=C.name+(C.you?" (you)":""),z.textContent=C.points,I.classList.toggle("you",!!C.you),I.append(L,B,z),I}function p(){for(let I of e.querySelectorAll("[data-period]"))I.setAttribute("aria-pressed",String(I.dataset.period===a));let C=l?.[a];if(o.textContent=C?"Resets in "+y(C.ends-(performance.now()-l.at)):"",n.replaceChildren(...(C?.top||[]).map(m)),C?.me&&!C.top.some(I=>I.you)&&n.append(m(C.me)),n.classList.toggle("empty",!C?.top.length),!C?.top.length){let I=document.createElement("li");I.textContent=C?"No points yet. Be the first!":l?.error?"":"Loading\u2026",n.append(I)}b()}function b(){if(s.replaceChildren(),!l||l.error)return;if(Ni&&(f()||!l.me))return bl()?void s.append(g(l.me?"Join the leaderboard":"Log in to join the leaderboard",T)):void s.append("Play on CrazyGames to join the leaderboard.");if(!l.me||d)return void s.append(x());let C=document.createElement("p"),I=document.createElement("strong");I.textContent=l.me.name,C.append("Playing as ",I);let B=document.createElement("div");Ni||B.append(g("Change name",()=>{d=!0,b(),s.querySelector("input").focus()}));let z=g("Remove me",()=>{if(z.dataset.sure)return S();z.dataset.sure="1",z.textContent="Delete name and points?"});B.append(z),s.append(C,B)}function x(){let C=document.createElement("form"),I=document.createElement("input");I.maxLength=16,I.autocomplete="off",I.spellcheck=!1,I.placeholder="Choose a username",I.setAttribute("aria-label","Username"),I.value=l.me?.name||"";let B=g(l.me?"Save":"Join",null,"primary");return B.type="submit",B.onclick=null,C.append(I,B),C.onsubmit=async z=>{if(z.preventDefault(),B.disabled)return;B.disabled=!0;let L=Ts("boardKey")||Zg(24),O=await Gr("join",{key:L,name:I.value});if(B.disabled=!1,O.error)return void _(O.error);Wt("boardKey",L),d=!1,w(O),N()},C}function _(C){r.textContent=Qg(C)}function w(C){r.textContent="",l={...C,at:performance.now()},p()}async function T(){if(!l.me)try{await bl().showAuthPrompt()}catch(B){if(B?.code!=="userAlreadySignedIn")return}let C=await Qo();if(!C)return _("login");let I=await Gr("join",C);if(I.error)return _(I.error);Wt("boardOff",null),w(I),N()}async function S(){let C=await Gr("leave",await Qo()||{});if(C.error)return _(C.error);Wt("boardKey",null),Ni&&Wt("boardOff",1),c=null,d=!1,P({kind:""}),await E()}async function E(){let C=++u,I=await Gr("view",await Qo()||{});C===u&&(I.error?(l={error:!0},p(),_(I.error)):w(I))}function M(){d=!1,r.textContent="",l?.error&&(l=null),p(),e.open||e.showModal(),E()}t("[data-close]").onclick=()=>e.close();for(let C of e.querySelectorAll("[data-period]"))C.onclick=()=>{a=C.dataset.period,p()};let v=()=>h.button?'<button type="button" id="boardAction">'+h.text+"</button>":h.text?"<span>"+h.text+"</span>":"";function P(C){h=C;let I=document.querySelector("#boardNote");I&&(I.innerHTML=v())}async function N(){if(!c)return;let C=c;if(Ni&&f())return P({kind:""});let I=await Qo();if(c!==C)return;if(!I)return P(!Ni||bl()?{text:(Ni?"Log in to add ":"Add your name for ")+C.worth+" leaderboard points",button:!0,kind:"join"}:{kind:""});P({text:"Adding your points\u2026"});let B=await Gr("score",{...I,...C.data});if(c!==C)return;if(B.error==="login"&&!Ni)return P({text:"Add your name for "+C.worth+" leaderboard points",button:!0,kind:"join"});if(B.error==="invalid"||B.error==="setup")return c=null,P({kind:""});if(B.error)return P({text:"Points not saved. Try again",button:!0,kind:"retry"});c=null,l={...B,at:performance.now()},e.open&&p();let{points:z,why:L}=B.award,O=B.day.me?.rank;P({text:z?"+"+z+" points"+(O?" \xB7 #"+O+" today":""):jg[L]||"",button:!!z,kind:"open"})}document.addEventListener("click",C=>{C.target.id==="boardAction"&&(h.kind==="retry"?N():M())});function F(C,I){c={worth:C,data:I},h={kind:""},N()}return{menu(){let C=g("Leaderboard",M);C.id="openBoard",C.insertAdjacentHTML("beforeend","<span>Today \xB7 Week</span>"),i.panel.querySelector(".onlineModes")?.append(C)},clear(){c=null,h={kind:""}},note:()=>'<div id="boardNote" role="status">'+v()+"</div>",beatBot:(C,I,B)=>F(Rf(C,B),{level:C,moves:I,helps:B}),solved:(C,I)=>F(tu,{puzzle:C,moves:I}),wonMatch:C=>F(eu,{match:C})}}var Ni,$g,bl,Zg,Jg,Qg,jg,Be=vl(()=>{nr();Cf();Ni=!!window.CROWN_PORTAL,$g="wss://crownfall-pages.utkarshhgupta24.workers.dev/play".replace(/^ws/,"http").replace(/play$/,"board"),bl=()=>{let i=window.crownSDK?.user;return i?.isUserAccountAvailable?i:null},Zg=i=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>e.toString(16).padStart(2,"0")).join("");Jg={name:"Use 2 to 16 letters, numbers, spaces, dots, dashes or underscores. Keep it friendly.",taken:"That name is taken. Try another one.",busy:"Too many tries. Wait a little and try again.",login:"Please log in and try again."},Qg=i=>Jg[i]||"The leaderboard is unavailable right now. Try again later.",jg={counted:"These points were already counted",limit:"You reached today's points limit",short:"Short matches don't earn points"}});function _t(i){let e=!!window.CROWN_PORTAL,t=window.crownSDK,n=t?.game,s=null;function r({roomName:h}={}){if(!(!h||h===s?.room))if(i.busy()||s){let d=document.createElement("dialog");d.innerHTML='<h2>Leave this game?</h2><p>Joining your friend will close your current game.</p><form method="dialog"><button value="stay">Stay</button> <button value="join">Join friend</button></form>',d.onclose=()=>{d.remove(),d.returnValue==="join"&&c("join",h)},document.body.append(d),d.showModal()}else c("join",h)}function o(){let h=new URLSearchParams(location.hash.slice(1)).get("invite");h!==null&&(history.replaceState(history.state,"",location.pathname+location.search),r({roomName:h||"invalid"}))}function a(){if(!e)return window.addEventListener("hashchange",o),o();try{n?.addJoinRoomListener?.(r);let h=n?.inviteParams?.roomName||n?.getInviteParam?.("roomName");h?r({roomName:h}):n?.isInstantMultiplayer&&c("create")}catch(h){console.warn("Invites unavailable",h)}}function l(){let h=document.createElement("div");h.className="onlineModes",h.innerHTML='<button id="onlinePlay" type="button">Play online<span>'+Wr/1e3+'s, then a bot</span></button><button id="friendPlay" type="button">Invite friend<span>Private link</span></button>',h.firstChild.onclick=()=>c(),h.lastChild.onclick=()=>c("create"),i.panel.querySelector(".quickModes").after(h)}function c(h,d){let u=!!h,f=h==="create";s?.close(),i.menu();let g=Array.from(crypto.getRandomValues(new Uint8Array(24)),W=>W.toString(16).padStart(2,"0")).join(""),y=document.createElement("dialog");y.id="searchMatch",y.setAttribute("aria-labelledby","searchTitle");let m=f?"Invite a friend":u?"Joining your friend":"Finding an opponent";y.innerHTML="<small>"+(u?"PRIVATE":"ONLINE")+' \xB7 5 MIN EACH</small><h2 id="searchTitle">'+m+"</h2>"+(u?'<div id="shareRoom" hidden><input readonly aria-label="Private invite link"><button class="primary">Copy link</button></div>':'<div class="countdown"><strong>'+Wr/1e3+"</strong></div>")+'<p role="status">Connecting\u2026</p><div class="nextBot"></div><button class="cancel">'+(u?"Cancel":"Cancel search")+"</button>";let p=y.querySelector(".nextBot"),b=y.querySelector("p"),x=y.querySelector("#shareRoom");p.textContent=u?"":"No match in "+Wr/1e3+"s? Play "+i.botName()+" (bot).",document.body.append(y);let _,w,T,S,E,M,v=0,P=!1,N=!1,F="",C=!1,I=!1,B={},z="",L=performance.now()+Wr,O=()=>Math.max(0,Math.ceil(L-performance.now())),G="",se=mt().then(W=>{G=W}).catch(()=>{}),pe=s={side:"",room:d,label:u?"Friend":"Online opponent",offer:"",claim:u?"":g,get ready(){return P&&!C},resign(){return fe({resign:!0})},draw(W){return fe({draw:W})},get rematchLabel(){return z==="closed"?u?"New invite":"Find new match":z==="sent"?"Waiting\u2026":z==="requested"?"Accept rematch":"Rematch"},rematch(){if(z==="closed")return c(u?"create":void 0);!C||z==="sent"||(z=fe({again:!0})?"sent":"closed",i.ui())},canMove:W=>P&&!N&&W===pe.side,submit(W,j){N=fe({move:W,ply:j})},render(W){let j=pe.side==="w"?"White":"Black";Ml("#turn small").textContent=(u?"Friends":"Online")+" \xB7 You play "+j;for(let te of["w","b"]){let ce=Ml("#team"+te.toUpperCase()+" .faction");ce&&B[te]&&(ce.textContent=ce.title=B[te],ce.classList.add("onlineName"))}if(F&&!W){let te=document.createElement("span");te.setAttribute("role","status"),te.textContent=F,Ml("#outcome").prepend(te)}},close:ye};function _e(W,j){if(pe.room=W,!(!n||!W))try{n.updateRoom?.({roomId:W,isJoinable:j,...j?{inviteParams:{roomName:W}}:{}}),I=!0}catch{}}function Ae(){if(I)try{n.leftRoom?.()}catch{}I=!1}async function Re(W){_e(W,!0),b.textContent="Waiting for your friend\u2026",p.textContent="Share this link and keep this tab open. The first person to join gets Black. Link expires in 15 minutes.";try{let j=e?await n?.inviteLink?.({roomName:W}):location.origin+location.pathname+"#invite="+W;if(!j)throw Error();let te=x.querySelector("input"),ce=x.querySelector("button");te.value=j,te.onclick=()=>te.select(),ce.onclick=async()=>{try{await navigator.clipboard.writeText(j),ce.textContent="Copied!"}catch{te.focus(),te.select(),b.textContent="Copy the selected link to share it."}},x.hidden=!1,ce.focus()}catch{p.textContent="Invite links are unavailable here. Try the CrazyGames Friends menu."}}function J(){ye(),y.innerHTML='<h2 id="searchTitle">Room unavailable</h2><p>This invitation has expired, the room is full, or the host has left.</p><button>Back to menu</button>',y.oncancel=null,y.onclose=()=>{y.open||y.remove()},y.querySelector("button").onclick=()=>y.close(),document.body.append(y),y.showModal()}function Y(){clearInterval(w),clearTimeout(S),clearTimeout(E),y.close(),y.remove()}function fe(W){return _?.readyState!==1?!1:(_.send(JSON.stringify(W)),!0)}function ye(){s===pe&&(s=null,Y(),clearTimeout(T),clearTimeout(M),Ae(),fe({leave:!0}),_?.close())}function we(){if(u||s!==pe||pe.side)return;ye(),i.fallback();let W=document.createElement("div");W.id="botNotice",W.setAttribute("role","status"),W.textContent="No opponent found \xB7 Playing "+i.botName()+" (bot)",Ml("#outcome").append(W),setTimeout(()=>W.remove(),3500)}function oe(W,j,te){C||(C=!0,F=j,clearTimeout(T),clearTimeout(M),i.end(W,j,te))}function Pe(){if(s!==pe||C)return;if(!u&&!pe.side&&!O())return we();let W;try{W=_=new WebSocket("wss://crownfall-pages.utkarshhgupta24.workers.dev/play")}catch{return U()}W.onopen=async()=>{if(G||await Promise.race([se,new Promise(j=>setTimeout(j,1200))]),s!==pe||_!==W)return W.close();fe({token:g,resume:!!pe.side,remaining:O(),action:h,room:u?pe.room:void 0,ticket:G,portal:e})},W.onmessage=j=>{if(s!==pe||_!==W)return;let te=JSON.parse(j.data);if(P=!0,v=0,te.unavailable)return J();if(te.room)return Re(te.room);if(te.ended)return z="closed",Ae(),oe("Match ended","Unable to resume");if(te.rematch)return z=te.rematch,z==="closed"&&Ae(),i.ui();if(!(C&&!te.side)){if(te.feedback)return i.notify(te.feedback);if("offer"in te&&(pe.offer=te.offer),te.waiting){y.querySelector("p").textContent="Looking for another player\u2026";return}if(te.fallback)return we();if(te.side&&(Y(),clearTimeout(M),M=null,C=!1,z="",B=te.names||{},_e(te.roomId,!1),pe.side=te.side,N=!1,F=te.notice||"",i.begin(pe,te.moves)),te.clock&&i.resetClock(te.clock,te.pause),te.move&&(N=!1,i.apply(te.move)),te.result)return oe(te.result,te.notice,te.winner);"notice"in te&&(F=te.notice),i.ui()}},W.onclose=()=>{s!==pe||_!==W||(C?(z="closed",Ae(),i.ui()):U())}}function U(){P=!1,pe.side?(F="Reconnecting\u2026",i.ui(),M??=setTimeout(()=>{z="closed",Ae(),_?.close(),oe("Disconnected","Match closed")},32e3)):y.querySelector("p").textContent="Reconnecting\u2026",T=setTimeout(Pe,Math.min(4e3,500*2**v++))}if(y.oncancel=W=>{W.preventDefault(),ye()},y.querySelector(".cancel").onclick=ye,y.showModal(),u)return Pe();let le=y.querySelector("strong"),re=y.querySelector(".countdown");w=setInterval(()=>{let W=O();le.textContent=Math.ceil(W/1e3),re.style.setProperty("--left",W/Wr*360+"deg")},150),S=setTimeout(()=>{if(!fe({check:!0}))return we();E=setTimeout(we,2e3)},Wr),Pe()}return window.addEventListener("pagehide",()=>{s&&(s.close(),i.menu())}),{menu:l,init:a}}var Wr,Ml,Fe=vl(()=>{Be();Wr=9e3,Ml=i=>document.querySelector(i)});var Lh=Gg((oE,Vs)=>{Fe();Be();Vs.exports=function(e,t){return Math.round(({r:660,p:300,n:535,b:330,k:450,q:320}[e]||400)+t*({r:272,p:138,n:83,b:78,k:153,q:82}[e]||100))};var Ab={common:3650,important:4850,major:6100,mate:7600};Vs.exports.battle=(i,e=!1,t=1)=>{let n=Ab[i]*(e?.5:1)/Math.max(.75,Math.min(2,t));return Math.round(n)};Vs.exports.tier=(i,e,t,n=!1)=>"qk".includes(e)||i===e&&"rn".includes(i)?"major":n||"rkbq".includes(i)||e==="r"||t>4?"important":"common";Vs.exports.preview=i=>Vs.exports.battle(Vs.exports.tier(i[0],i[1],Math.SQRT2));Vs.exports.approach=(i,e,t=1)=>{let n={p:620,n:1080,b:820,r:1050,q:790,k:800}[i],s={p:125,n:110,b:148,r:255,q:145,k:175}[i],r=Math.min(2650,n+s*Math.max(0,e-1));return Math.round(r*t)}});Fe();Be();Fe();Be();Fe();Be();Fe();Be();var _p=0,qu=1,yp=2;var Ya=1,vp=2,ki=3,ji=0,nn=1,Zt=2,ls=0,cr=1,Dn=2,Xu=3,Ku=4,xp=5,Ds=100,bp=101,Mp=102,Sp=103,wp=104,Tp=200,Ep=201,Ap=202,Pp=203,jl=204,ec=205,Rp=206,Cp=207,Ip=208,Lp=209,Dp=210,Np=211,Up=212,Bp=213,Fp=214,Ac=0,Pc=1,Rc=2,hr=3,Cc=4,Ic=5,Lc=6,Dc=7,Yu=0,kp=1,Op=2,cs=0,zp=1,Vp=2,Hp=3,Gp=4,Wp=5,qp=6,Xp=7,Iu="attached",Kp="detached",$u=300,xr=301,br=302,Nc=303,Uc=304,$a=306,tc=1e3,Ls=1001,nc=1002,kn=1003,Yp=1004;var Za=1005;var Yn=1006,Bc=1007;var Us=1008;var Ei=1009,Zu=1010,Ju=1011,To=1012,Fc=1013,Bs=1014,hi=1015,Eo=1016,kc=1017,Oc=1018,Ao=1020,Qu=35902,ju=35899,ed=1021,td=1022,ei=1023,ho=1026,Po=1027,zc=1028,Vc=1029,nd=1030,Hc=1031;var Gc=1033,Ja=33776,Qa=33777,ja=33778,el=33779,Wc=35840,qc=35841,Xc=35842,Kc=35843,Yc=36196,$c=37492,Zc=37496,Jc=37808,Qc=37809,jc=37810,eh=37811,th=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,hh=37821,uh=36492,dh=36494,fh=36495,ph=36283,mh=36284,gh=36285,_h=36286;var pa=2300,ic=2301,Jl=2302,Lu=2400,Du=2401,Nu=2402,$p=2500;var Zp=3200,Jp=3201;var id=0,Qp=1,hs="",kt="srgb",ur="srgb-linear",ma="linear",It="srgb";var ar=7680;var Uu=519,jp=512,em=513,tm=514,sd=515,nm=516,im=517,sm=518,rm=519,sc=35044,tl=35048;var rd="300 es",vi=2e3,ga=2001;var es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,ha=Math.PI/180,uo=180/Math.PI;function li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function od(i,e){return(i%e+e)%e}function e1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t1(i,e,t){return i!==e?(t-i)/(e-i):0}function ua(i,e,t){return(1-t)*i+t*e}function n1(i,e,t,n){return ua(i,e,1-Math.exp(-t*n))}function i1(i,e=1){return e-Math.abs(od(i,e*2)-e)}function s1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function a1(i,e){return i+Math.random()*(e-i)}function l1(i){return i*(.5-Math.random())}function c1(i){i!==void 0&&(If=i);let e=If+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h1(i){return i*ha}function u1(i){return i*uo}function d1(i){return(i&i-1)===0&&i!==0}function f1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function p1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zt={DEG2RAD:ha,RAD2DEG:uo,generateUUID:li,clamp:dt,euclideanModulo:od,mapLinear:e1,inverseLerp:t1,lerp:ua,damp:n1,pingpong:i1,smoothstep:s1,smootherstep:r1,randInt:o1,randFloat:a1,randFloatSpread:l1,seededRandom:c1,degToRad:h1,radToDeg:u1,isPowerOfTwo:d1,ceilPowerOfTwo:f1,floorPowerOfTwo:p1,setQuaternionFromProperEuler:m1,normalize:Ct,denormalize:yi},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*y,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),T=Math.atan2(w,p*b);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let _=a*b;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+y*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new k,Lf=new bn,ht=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],x=s[4],_=s[7],w=s[2],T=s[5],S=s[8];return r[0]=o*y+a*b+l*w,r[3]=o*m+a*x+l*T,r[6]=o*p+a*_+l*S,r[1]=c*y+h*b+d*w,r[4]=c*m+h*x+d*T,r[7]=c*p+h*_+d*S,r[2]=u*y+f*b+g*w,r[5]=u*m+f*x+g*T,r[8]=u*p+f*_+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(iu.makeScale(e,t)),this}rotate(e){return this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new ht;function ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function om(){let i=fo("canvas");return i.style.display="block",i}var Df={};function po(i){i in Df||(Df[i]=!0,console.warn(i))}function am(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nf=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g1(){let i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var wt=g1();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qr===void 0&&(qr=fo("canvas")),qr.width=e.width,qr.height=e.height;let s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_1=0,mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var y1=0,ru=new k,Mn=class i extends es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ls,s=Ls,r=Yn,o=Us,a=ei,l=Ei,c=i.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=li(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tc:e.x=e.x-Math.floor(e.x);break;case Ls:e.x=e.x<0?0:1;break;case nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tc:e.y=e.y-Math.floor(e.y);break;case Ls:e.y=e.y<0?0:1;break;case nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=$u;Mn.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(f+1)/2,w=(p+1)/2,T=(h+u)/4,S=(d+y)/4,E=(g+m)/4;return x>_&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=S/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=S/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Mn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),wl.subVectors(this.max,jo),Xr.subVectors(e.a,jo),Kr.subVectors(e.b,jo),Yr.subVectors(e.c,jo),Es.subVectors(Kr,Xr),As.subVectors(Yr,Kr),ir.subVectors(Xr,Yr);let t=[0,-Es.z,Es.y,0,-As.z,As.y,0,-ir.z,ir.y,Es.z,0,-Es.x,As.z,0,-As.x,ir.z,0,-ir.x,-Es.y,Es.x,0,-As.y,As.x,0,-ir.y,ir.x,0];return!ou(t,Xr,Kr,Yr,wl)||(t=[1,0,0,0,1,0,0,0,1],!ou(t,Xr,Kr,Yr,wl))?!1:(Tl.crossVectors(Es,As),t=[Tl.x,Tl.y,Tl.z],ou(t,Xr,Kr,Yr,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new k,new k,new k,new k,new k,new k,new k,new k],mi=new k,Sl=new xi,Xr=new k,Kr=new k,Yr=new k,Es=new k,As=new k,ir=new k,jo=new k,wl=new k,Tl=new k,sr=new k;function ou(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var v1=new xi,ea=new k,au=new k,bi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):v1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(au)),this.expandByPoint(ea.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ki=new k,lu=new k,El=new k,Ps=new k,cu=new k,Al=new k,hu=new k,dr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lu.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(El),a=Ps.dot(this.direction),l=-Ps.dot(El),c=Ps.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lu).addScaledVector(El,u),f}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,s,r){cu.subVectors(t,e),Al.subVectors(n,e),hu.crossVectors(cu,Al);let o=this.direction.dot(hu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,e);let l=a*this.direction.dot(Al.crossVectors(Ps,Al));if(l<0)return null;let c=a*this.direction.dot(cu.cross(Ps));if(c<0||l+c>o)return null;let h=-a*Ps.dot(hu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x1,e,b1)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Rs.crossVectors(n,Xn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Rs.crossVectors(n,Xn)),Rs.normalize(),Pl.crossVectors(Xn,Rs),s[0]=Rs.x,s[4]=Pl.x,s[8]=Xn.x,s[1]=Rs.y,s[5]=Pl.y,s[9]=Xn.y,s[2]=Rs.z,s[6]=Pl.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],x=n[7],_=n[11],w=n[15],T=s[0],S=s[4],E=s[8],M=s[12],v=s[1],P=s[5],N=s[9],F=s[13],C=s[2],I=s[6],B=s[10],z=s[14],L=s[3],O=s[7],G=s[11],se=s[15];return r[0]=o*T+a*v+l*C+c*L,r[4]=o*S+a*P+l*I+c*O,r[8]=o*E+a*N+l*B+c*G,r[12]=o*M+a*F+l*z+c*se,r[1]=h*T+d*v+u*C+f*L,r[5]=h*S+d*P+u*I+f*O,r[9]=h*E+d*N+u*B+f*G,r[13]=h*M+d*F+u*z+f*se,r[2]=g*T+y*v+m*C+p*L,r[6]=g*S+y*P+m*I+p*O,r[10]=g*E+y*N+m*B+p*G,r[14]=g*M+y*F+m*z+p*se,r[3]=b*T+x*v+_*C+w*L,r[7]=b*S+x*P+_*I+w*O,r[11]=b*E+x*N+_*B+w*G,r[15]=b*M+x*F+_*z+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+y*(+t*l*f-t*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*d+t*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=d*m*c-y*u*c+y*l*f-a*m*f-d*l*p+a*u*p,x=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,_=h*y*c-g*d*c+g*a*f-o*y*f-h*a*p+o*d*p,w=g*d*l-h*y*l-g*a*u+o*y*u+h*a*m-o*d*m,T=t*b+n*x+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=b*S,e[1]=(y*u*r-d*m*r-y*s*f+n*m*f+d*s*p-n*u*p)*S,e[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*S,e[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*S,e[4]=x*S,e[5]=(h*m*r-g*u*r+g*s*f-t*m*f-h*s*p+t*u*p)*S,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*S,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*f+t*l*f)*S,e[8]=_*S,e[9]=(g*d*r-h*y*r-g*n*f+t*y*f+h*n*p-t*d*p)*S,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*f-t*a*f)*S,e[12]=w*S,e[13]=(h*y*s-g*d*s+g*n*u-t*y*u-h*n*m+t*d*m)*S,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*m-t*a*m)*S,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*u+t*a*u)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,y=o*h,m=o*d,p=a*d,b=l*c,x=l*h,_=l*d,w=n.x,T=n.y,S=n.z;return s[0]=(1-(y+p))*w,s[1]=(f+_)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(u+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+x)*S,s[9]=(m-b)*S,s[10]=(1-(u+y))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),a=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gi.copy(this);let c=1/r,h=1/o,d=1/a;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,t.setFromRotationMatrix(gi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===vi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ga)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===vi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===ga)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$r=new k,gi=new ct,x1=new k(0,0,0),b1=new k(1,1,1),Rs=new k,Pl=new k,Xn=new k,Bf=new ct,Ff=new bn,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M1=0,kf=new k,Zr=new bn,Yi=new ct,Rl=new k,ta=new k,S1=new k,w1=new bn,Of=new k(1,0,0),zf=new k(0,1,0),Vf=new k(0,0,1),Hf={type:"added"},T1={type:"removed"},Jr={type:"childadded",child:null},uu={type:"childremoved",child:null},Nt=class i extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new $n,n=new bn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ht}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(zf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(zf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rl.copy(e):Rl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ta,Rl,this.up):Yi.lookAt(Rl,ta,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hf),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T1),uu.child=e,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hf),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,S1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,w1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new k(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new k,$i=new k,du=new k,Zi=new k,Qr=new k,jr=new k,Gf=new k,fu=new k,pu=new k,mu=new k,gu=new At,_u=new At,yu=new At,Ji=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),$i.subVectors(n,t),du.subVectors(e,t);let o=_i.dot(_i),a=_i.dot($i),l=_i.dot(du),c=$i.dot($i),h=$i.dot(du),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return gu.setScalar(0),_u.setScalar(0),yu.setScalar(0),gu.fromBufferAttribute(e,t),_u.fromBufferAttribute(e,n),yu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(yu,r.z),o}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),$i.subVectors(e,t),_i.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qr.subVectors(s,n),jr.subVectors(r,n),fu.subVectors(e,n);let l=Qr.dot(fu),c=jr.dot(fu);if(l<=0&&c<=0)return t.copy(n);pu.subVectors(e,s);let h=Qr.dot(pu),d=jr.dot(pu);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Qr,o);mu.subVectors(e,r);let f=Qr.dot(mu),g=jr.dot(mu);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(jr,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Gf.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Gf,a);let p=1/(m+y+u);return o=y*p,a=u*p,t.copy(n).addScaledVector(Qr,o).addScaledVector(jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function vu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=od(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vu(o,r,e+1/3),this.g=vu(o,r,e),this.b=vu(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return wt.workingToColorSpace(xn.copy(this),e),Math.round(dt(xn.r*255,0,255))*65536+Math.round(dt(xn.g*255,0,255))*256+Math.round(dt(xn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=kt){wt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(Cl);let n=ua(Cs.h,Cl.h,t),s=ua(Cs.s,Cl.s,t),r=ua(Cs.l,Cl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new st;st.NAMES=lm;var E1=0,Fi=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=li(),this.name="",this.type="Material",this.blending=cr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=ec,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jl&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==Ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mt=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new k,Il=new be,A1=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sc&&(e.usage=this.usage),e}};var ya=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var va=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},P1=0,ai=new ct,xu=new Nt,eo=new k,Kn=new xi,na=new xi,un=new k,Rt=class i extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?va:ya)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return xu.lookAt(e),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Kn.min,na.min),Kn.expandByPoint(un),un.addVectors(Kn.max,na.max),Kn.expandByPoint(un)):(Kn.expandByPoint(na.min),Kn.expandByPoint(na.max))}Kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(e,c),un.add(eo)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new k,l[E]=new k;let c=new k,h=new k,d=new k,u=new be,f=new be,g=new be,y=new k,m=new k;function p(E,M,v){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[E].add(y),a[M].add(y),a[v].add(y),l[E].add(m),l[M].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,M=b.length;E<M;++E){let v=b[E],P=v.start,N=v.count;for(let F=P,C=P+N;F<C;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new k,_=new k,w=new k,T=new k;function S(E){w.fromBufferAttribute(s,E),T.copy(w);let M=a[E];x.copy(M),x.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(T,M);let P=_.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,P)}for(let E=0,M=b.length;E<M;++E){let v=b[E],P=v.start,N=v.count;for(let F=P,C=P+N;F<C;F+=3)S(e.getX(F+0)),S(e.getX(F+1)),S(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,d=new k;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Ot(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new ct,rr=new dr,Ll=new bi,qf=new k,Dl=new k,Nl=new k,Ul=new k,bu=new k,Bl=new k,Xf=new k,Fl=new k,tt=class extends Nt{constructor(e=new Rt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(bu.fromBufferAttribute(d,e),o?Bl.addScaledVector(bu,h):Bl.addScaledVector(bu.sub(t),h))}t.add(Bl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(Ll.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Ll,qf)===null||rr.origin.distanceToSquared(qf)>(e.far-e.near)**2))&&(Wf.copy(r).invert(),rr.copy(e.ray).applyMatrix4(Wf),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,w=x;_<w;_+=3){let T=a.getX(_),S=a.getX(_+1),E=a.getX(_+2);s=kl(this,p,e,n,c,h,d,T,S,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=kl(this,o,e,n,c,h,d,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,w=x;_<w;_+=3){let T=_,S=_+1,E=_+2;s=kl(this,p,e,n,c,h,d,T,S,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,x=m+1,_=m+2;s=kl(this,o,e,n,c,h,d,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function R1(i,e,t,n,s,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ji,a),l===null)return null;Fl.copy(a),Fl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fl);return c<t.near||c>t.far?null:{distance:c,point:Fl.clone(),object:i}}function kl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Dl),i.getVertexPosition(l,Nl),i.getVertexPosition(c,Ul);let h=R1(i,e,t,n,Dl,Nl,Ul,Xf);if(h){let d=new k;Ji.getBarycoord(Xf,Dl,Nl,Ul,d),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,d,new be)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,d,new be)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};Ji.getNormal(Dl,Nl,Ul,u.normal),h.face=u,h.barycoord=d}return h}var On=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(d,2));function g(y,m,p,b,x,_,w,T,S,E,M){let v=_/S,P=w/E,N=_/2,F=w/2,C=T/2,I=S+1,B=E+1,z=0,L=0,O=new k;for(let G=0;G<B;G++){let se=G*P-F;for(let pe=0;pe<I;pe++){let _e=pe*v-N;O[y]=_e*b,O[m]=se*x,O[p]=C,c.push(O.x,O.y,O.z),O[y]=0,O[m]=0,O[p]=T>0?1:-1,h.push(O.x,O.y,O.z),d.push(pe/S),d.push(1-G/E),z+=1}}for(let G=0;G<E;G++)for(let se=0;se<S;se++){let pe=u+se+I*G,_e=u+se+I*(G+1),Ae=u+(se+1)+I*(G+1),Re=u+(se+1)+I*G;l.push(pe,_e,Re),l.push(_e,Ae,Re),L+=6}a.addGroup(f,L,M),f+=L,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function C1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var cm={clone:Mr,merge:Sn},I1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=C1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xa=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new k,Kf=new be,Yf=new be,_n=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Yf),t.subVectors(Yf,Kf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},to=-90,no=1,lc=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(to,no,e,t);s.layers=this.layers,this.add(s);let r=new _n(to,no,e,t);r.layers=this.layers,this.add(r);let o=new _n(to,no,e,t);o.layers=this.layers,this.add(o);let a=new _n(to,no,e,t);a.layers=this.layers,this.add(a);let l=new _n(to,no,e,t);l.layers=this.layers,this.add(l);let c=new _n(to,no,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ba=class extends Mn{constructor(e=[],t=xr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ls});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===Us&&(t.minFilter=Yn),new lc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},vt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},D1={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ma=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new k,Sa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ci=class extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},io,ia=new k,so=new k,ro=new k,oo=new be,sa=new be,hm=new ct,Ol=new k,ra=new k,zl=new k,$f=new be,Mu=new be,Zf=new be,Si=class extends Nt{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hc(t,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Sa(n,3,0,!1)),io.setAttribute("uv",new Sa(n,2,3,!1))}this.geometry=io,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),hm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Vl(Ol.set(-.5,-.5,0),ro,o,so,s,r),Vl(ra.set(.5,-.5,0),ro,o,so,s,r),Vl(zl.set(.5,.5,0),ro,o,so,s,r),$f.set(0,0),Mu.set(1,0),Zf.set(1,1);let a=e.ray.intersectTriangle(Ol,ra,zl,!1,ia);if(a===null&&(Vl(ra.set(-.5,.5,0),ro,o,so,s,r),Mu.set(0,1),a=e.ray.intersectTriangle(Ol,zl,ra,!1,ia),a===null))return;let l=e.ray.origin.distanceTo(ia);l<e.near||l>e.far||t.push({distance:l,point:ia.clone(),uv:Ji.getInterpolation(ia,Ol,ra,zl,$f,Mu,Zf,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Vl(i,e,t,n,s,r){oo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(sa.x=r*oo.x-s*oo.y,sa.y=s*oo.x+r*oo.y):sa.copy(oo),i.copy(e),i.x+=sa.x,i.y+=sa.y,i.applyMatrix4(hm)}var Jf=new k,Qf=new At,jf=new At,N1=new k,ep=new ct,Hl=new k,Su=new bi,tp=new ct,wu=new dr,wa=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hl),this.boundingBox.expandByPoint(Hl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hl),this.boundingSphere.expandByPoint(Hl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Su.copy(this.boundingSphere),Su.applyMatrix4(s),e.ray.intersectsSphere(Su)!==!1&&(tp.copy(s).invert(),wu.copy(e.ray).applyMatrix4(tp),!(this.boundingBox!==null&&wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Qf.fromBufferAttribute(s.attributes.skinIndex,e),jf.fromBufferAttribute(s.attributes.skinWeight,e),Jf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=jf.getComponent(r);if(o!==0){let a=Qf.getComponent(r);ep.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(N1.copy(Jf).applyMatrix4(ep),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},yo=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ts=class extends Mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=kn,h=kn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},np=new ct,U1=new ct,Ta=class i{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:U1;np.multiplyMatrices(a,t[r]),np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ts(t,e,e,ei,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new yo),this.bones.push(o),this.boneInverses.push(new ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ea=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ao=new ct,ip=new ct,Gl=[],sp=new xi,B1=new ct,oa=new tt,aa=new bi,Ln=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,B1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),sp.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(sp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),aa.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),e.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),ip.multiplyMatrices(n,ao),oa.matrixWorld=ip,oa.raycast(e,Gl);for(let o=0,a=Gl.length;o<a;o++){let l=Gl[o];l.instanceId=r,l.object=this,t.push(l)}Gl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(s*this.count),s,this.count,zc,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tu=new k,F1=new k,k1=new ht,Ui=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tu.subVectors(n,t).cross(F1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||k1.getNormalMatrix(e),s=this.coplanarPoint(Tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new bi,O1=new be(.5,.5),Wl=new k,vo=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],x=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,p-g,w-b).normalize(),s[1].setComponents(c+o,f+h,p+g,w+b).normalize(),s[2].setComponents(c+a,f+d,p+y,w+x).normalize(),s[3].setComponents(c-a,f-d,p-y,w-x).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,p-m,w-_).normalize();else if(s[4].setComponents(c-l,f-u,p-m,w-_).normalize(),t===vi)s[5].setComponents(c+l,f+u,p+m,w+_).normalize();else if(t===ga)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=O1.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wl.x=s.normal.x>0?e.max.x:e.min.x,Wl.y=s.normal.y>0?e.max.y:e.min.y,Wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rp=new ct,Bu=new dr,ql=new bi,Xl=new k,pr=class extends Nt{constructor(e=new Rt,t=new Ns){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,e.ray.intersectsSphere(ql)===!1)return;rp.copy(s).invert(),Bu.copy(e.ray).applyMatrix4(rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,y=f;g<y;g++){let m=c.getX(g);Xl.fromBufferAttribute(d,m),op(Xl,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,y=f;g<y;g++)Xl.fromBufferAttribute(d,g),op(Xl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function op(i,e,t,n,s,r,o){let a=Bu.distanceSqToPoint(i);if(a<t){let l=new k;Bu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zn=class extends Mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Aa=class extends Mn{constructor(e,t,n=Bs,s,r,o,a=kn,l=kn,c,h=ho,d=1){if(h!==ho&&h!==Po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pa=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var wi=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new k,h=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dn=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=n/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(f,2));function b(){let _=new k,w=new k,T=0,S=(t-e)/n;for(let E=0;E<=r;E++){let M=[],v=E/r,P=v*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,C=F*l+a,I=Math.sin(C),B=Math.cos(C);w.x=P*I,w.y=-v*n+m,w.z=P*B,d.push(w.x,w.y,w.z),_.set(I,S,B).normalize(),u.push(_.x,_.y,_.z),f.push(F,1-v),M.push(g++)}y.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let v=y[M][E],P=y[M+1][E],N=y[M+1][E+1],F=y[M][E+1];(e>0||M!==0)&&(h.push(v,P,F),T+=3),(t>0||M!==r-1)&&(h.push(P,N,F),T+=3)}c.addGroup(p,T,0),p+=T}function x(_){let w=g,T=new be,S=new k,E=0,M=_===!0?e:t,v=_===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let C=N/s*l+a,I=Math.cos(C),B=Math.sin(C);S.x=M*B,S.y=m*v,S.z=M*I,d.push(S.x,S.y,S.z),u.push(0,v,0),T.x=I*.5+.5,T.y=B*.5*v+.5,f.push(T.x,T.y),g++}for(let N=0;N<s;N++){let F=w+N,C=P+N;_===!0?h.push(C,C+1,F):h.push(C+1,C,F),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class i extends dn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ca=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new k,_=new k,w=new k;for(let T=0;T<t.length;T+=3)f(t[T+0],x),f(t[T+1],_),f(t[T+2],w),l(x,_,w,b)}function l(b,x,_,w){let T=w+1,S=[];for(let E=0;E<=T;E++){S[E]=[];let M=b.clone().lerp(_,E/T),v=x.clone().lerp(_,E/T),P=T-E;for(let N=0;N<=P;N++)N===0&&E===T?S[E][N]=M:S[E][N]=M.clone().lerp(v,N/P)}for(let E=0;E<T;E++)for(let M=0;M<2*(T-E)-1;M++){let v=Math.floor(M/2);M%2===0?(u(S[E][v+1]),u(S[E+1][v]),u(S[E][v])):(u(S[E][v+1]),u(S[E+1][v+1]),u(S[E+1][v]))}}function c(b){let x=new k;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(b),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let b=new k;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let _=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;o.push(_,1-w)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){let x=o[b+0],_=o[b+2],w=o[b+4],T=Math.max(x,_,w),S=Math.min(x,_,w);T>.9&&S<.1&&(x<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,x){let _=b*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){let b=new k,x=new k,_=new k,w=new k,T=new be,S=new be,E=new be;for(let M=0,v=0;M<r.length;M+=9,v+=6){b.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(o[v+0],o[v+1]),S.set(o[v+2],o[v+3]),E.set(o[v+4],o[v+5]),w.copy(b).add(x).add(_).divideScalar(3);let P=m(w);y(T,v+0,b,P),y(S,v+2,x,P),y(E,v+4,_,P)}}function y(b,x,_,w){w<0&&b.x===1&&(o[x]=b.x-1),_.x===0&&_.z===0&&(o[x]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xo=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends xo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Kl=new k,Eu=new cd,Au=new cd,Pu=new cd,dc=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Kl.subVectors(s[0],s[1]).add(s[0]),c=Kl);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Eu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),Au.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),Pu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Eu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Au.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Pu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Eu.calc(l),Au.calc(l),Pu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ap(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function z1(i,e){let t=1-i;return t*t*e}function V1(i,e){return 2*(1-i)*i*e}function H1(i,e){return i*i*e}function da(i,e,t,n){return z1(i,e)+V1(i,t)+H1(i,n)}function G1(i,e){let t=1-i;return t*t*t*e}function W1(i,e){let t=1-i;return 3*t*t*i*e}function q1(i,e){return 3*(1-i)*i*i*e}function X1(i,e){return i*i*i*e}function fa(i,e,t,n,s){return G1(i,e)+W1(i,t)+q1(i,n)+X1(i,s)}var Ia=class extends Jn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fa(e,s.x,r.x,o.x,a.x),fa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends Jn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fa(e,s.x,r.x,o.x,a.x),fa(e,s.y,r.y,o.y,a.y),fa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends Jn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends Jn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Jn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(da(e,s.x,r.x,o.x),da(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends Jn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(da(e,s.x,r.x,o.x),da(e,s.y,r.y,o.y),da(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ap(a,l.x,c.x,h.x,d.x),ap(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Fu=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:dc,CubicBezierCurve:Ia,CubicBezierCurve3:fc,EllipseCurve:xo,LineCurve:La,LineCurve3:pc,QuadraticBezierCurve:Da,QuadraticBezierCurve3:mc,SplineCurve:Na}),gc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fu[s.type]().fromJSON(s))}return this}},Ua=class extends gc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new La(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Da(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ia(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new xo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bo=class extends Ua{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ua().fromJSON(s))}return this}};function K1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=um(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Q1(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ba(r,o,t,a,l,c,0),o}function um(i,e,t,n,s){let r;if(s===c_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=lp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=lp(o/n|0,i[o],i[o+1],r);return r&&Mo(r,r.next)&&(ka(r),r=r.next),r}function mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mo(t,t.next)||qt(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ba(i,e,t,n,s,r,o){if(!i)return;!o&&r&&i_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$1(i,n,s,r):Y1(i)){e.push(l.i,i.i,c.i),ka(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Z1(mr(i),e),Ba(i,e,t,n,s,r,2)):o===2&&J1(i,e,t,n,s,r):Ba(mr(i),e,t,n,s,r,1);break}}}function Y1(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&ca(s,a,r,l,o,c,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),y=Math.max(a,l,c),m=Math.max(h,d,u),p=ku(f,g,e,t,n),b=ku(y,m,e,t,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=b;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ca(a,h,l,d,c,u,x.x,x.y)&&qt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ca(a,h,l,d,c,u,_.x,_.y)&&qt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ca(a,h,l,d,c,u,x.x,x.y)&&qt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ca(a,h,l,d,c,u,_.x,_.y)&&qt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Z1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mo(n,s)&&fm(n,t,t.next,s)&&Fa(n,s)&&Fa(s,n)&&(e.push(n.i,t.i,s.i),ka(t),ka(t.next),t=i=s),t=t.next}while(t!==i);return mr(t)}function J1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o_(o,a)){let l=pm(o,a);o=mr(o,o.next),l=mr(l,l.next),Ba(o,e,t,n,s,r,0),Ba(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Q1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=um(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(r_(c))}s.sort(j1);for(let r=0;r<s.length;r++)t=e_(s[r],t);return t}function j1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function e_(i,e){let t=t_(i,e);if(!t)return e;let n=pm(t,i);return mr(n,n.next),mr(t,t.next)}function t_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Mo(i,t))return t;do{if(Mo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Fa(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&n_(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function n_(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function i_(i,e,t,n){let s=i;do s.z===0&&(s.z=ku(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,s_(s)}function s_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ku(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function r_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ca(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&dm(i,e,t,n,s,r,o,a)}function o_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!a_(i,e)&&(Fa(i,e)&&Fa(e,i)&&l_(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Mo(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mo(i,e){return i.x===e.x&&i.y===e.y}function fm(i,e,t,n){let s=$l(qt(i,e,t)),r=$l(qt(i,e,n)),o=$l(qt(t,n,i)),a=$l(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Yl(i,t,e)||r===0&&Yl(i,n,e)||o===0&&Yl(t,i,n)||a===0&&Yl(t,e,n))}function Yl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $l(i){return i>0?1:i<0?-1:0}function a_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&fm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fa(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function l_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pm(i,e){let t=Ou(i.i,i.x,i.y),n=Ou(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lp(i,e,t,n){let s=Ou(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ou(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zu=class{static triangulate(e,t,n=2){return K1(e,t,n)}},lr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];cp(e),hp(n,e);let o=e.length;t.forEach(cp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,hp(n,t[l]);let a=zu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oa=class i extends Rt{constructor(e=new bo([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:h_,x,_=!1,w,T,S,E;p&&(x=p.getSpacedPoints(h),_=!0,u=!1,w=p.computeFrenetFrames(h,!1),T=new k,S=new k,E=new k),u||(m=0,f=0,g=0,y=0);let M=a.extractPoints(c),v=M.shape,P=M.holes;if(!lr.isClockWise(v)){v=v.reverse();for(let le=0,re=P.length;le<re;le++){let W=P[le];lr.isClockWise(W)&&(P[le]=W.reverse())}}function F(le){let W=10000000000000001e-36,j=le[0];for(let te=1;te<=le.length;te++){let ce=te%le.length,Me=le[ce],Qe=Me.x-j.x,Oe=Me.y-j.y,D=Qe*Qe+Oe*Oe,A=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(j.x),Math.abs(j.y)),K=W*A*A;if(D<=K){le.splice(ce,1),te--;continue}j=Me}}F(v),P.forEach(F);let C=P.length,I=v;for(let le=0;le<C;le++){let re=P[le];v=v.concat(re)}function B(le,re,W){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,W)}let z=v.length;function L(le,re,W){let j,te,ce,Me=le.x-re.x,Qe=le.y-re.y,Oe=W.x-le.x,D=W.y-le.y,A=Me*Me+Qe*Qe,K=Me*D-Qe*Oe;if(Math.abs(K)>Number.EPSILON){let ie=Math.sqrt(A),ue=Math.sqrt(Oe*Oe+D*D),ae=re.x-Qe/ie,Ke=re.y+Me/ie,Se=W.x-D/ue,Ge=W.y+Oe/ue,We=((Se-ae)*D-(Ge-Ke)*Oe)/(Me*D-Qe*Oe);j=ae+Me*We-le.x,te=Ke+Qe*We-le.y;let me=j*j+te*te;if(me<=2)return new be(j,te);ce=Math.sqrt(me/2)}else{let ie=!1;Me>Number.EPSILON?Oe>Number.EPSILON&&(ie=!0):Me<-Number.EPSILON?Oe<-Number.EPSILON&&(ie=!0):Math.sign(Qe)===Math.sign(D)&&(ie=!0),ie?(j=-Qe,te=Me,ce=Math.sqrt(A)):(j=Me,te=Qe,ce=Math.sqrt(A/2))}return new be(j/ce,te/ce)}let O=[];for(let le=0,re=I.length,W=re-1,j=le+1;le<re;le++,W++,j++)W===re&&(W=0),j===re&&(j=0),O[le]=L(I[le],I[W],I[j]);let G=[],se,pe=O.concat();for(let le=0,re=C;le<re;le++){let W=P[le];se=[];for(let j=0,te=W.length,ce=te-1,Me=j+1;j<te;j++,ce++,Me++)ce===te&&(ce=0),Me===te&&(Me=0),se[j]=L(W[j],W[ce],W[Me]);G.push(se),pe=pe.concat(se)}let _e;if(m===0)_e=lr.triangulateShape(I,P);else{let le=[],re=[];for(let W=0;W<m;W++){let j=W/m,te=f*Math.cos(j*Math.PI/2),ce=g*Math.sin(j*Math.PI/2)+y;for(let Me=0,Qe=I.length;Me<Qe;Me++){let Oe=B(I[Me],O[Me],ce);ye(Oe.x,Oe.y,-te),j===0&&le.push(Oe)}for(let Me=0,Qe=C;Me<Qe;Me++){let Oe=P[Me];se=G[Me];let D=[];for(let A=0,K=Oe.length;A<K;A++){let ie=B(Oe[A],se[A],ce);ye(ie.x,ie.y,-te),j===0&&D.push(ie)}j===0&&re.push(D)}}_e=lr.triangulateShape(le,re)}let Ae=_e.length,Re=g+y;for(let le=0;le<z;le++){let re=u?B(v[le],pe[le],Re):v[le];_?(S.copy(w.normals[0]).multiplyScalar(re.x),T.copy(w.binormals[0]).multiplyScalar(re.y),E.copy(x[0]).add(S).add(T),ye(E.x,E.y,E.z)):ye(re.x,re.y,0)}for(let le=1;le<=h;le++)for(let re=0;re<z;re++){let W=u?B(v[re],pe[re],Re):v[re];_?(S.copy(w.normals[le]).multiplyScalar(W.x),T.copy(w.binormals[le]).multiplyScalar(W.y),E.copy(x[le]).add(S).add(T),ye(E.x,E.y,E.z)):ye(W.x,W.y,d/h*le)}for(let le=m-1;le>=0;le--){let re=le/m,W=f*Math.cos(re*Math.PI/2),j=g*Math.sin(re*Math.PI/2)+y;for(let te=0,ce=I.length;te<ce;te++){let Me=B(I[te],O[te],j);ye(Me.x,Me.y,d+W)}for(let te=0,ce=P.length;te<ce;te++){let Me=P[te];se=G[te];for(let Qe=0,Oe=Me.length;Qe<Oe;Qe++){let D=B(Me[Qe],se[Qe],j);_?ye(D.x,D.y+x[h-1].y,x[h-1].x+W):ye(D.x,D.y,d+W)}}}J(),Y();function J(){let le=s.length/3;if(u){let re=0,W=z*re;for(let j=0;j<Ae;j++){let te=_e[j];we(te[2]+W,te[1]+W,te[0]+W)}re=h+m*2,W=z*re;for(let j=0;j<Ae;j++){let te=_e[j];we(te[0]+W,te[1]+W,te[2]+W)}}else{for(let re=0;re<Ae;re++){let W=_e[re];we(W[2],W[1],W[0])}for(let re=0;re<Ae;re++){let W=_e[re];we(W[0]+z*h,W[1]+z*h,W[2]+z*h)}}n.addGroup(le,s.length/3-le,0)}function Y(){let le=s.length/3,re=0;fe(I,re),re+=I.length;for(let W=0,j=P.length;W<j;W++){let te=P[W];fe(te,re),re+=te.length}n.addGroup(le,s.length/3-le,1)}function fe(le,re){let W=le.length;for(;--W>=0;){let j=W,te=W-1;te<0&&(te=le.length-1);for(let ce=0,Me=h+m*2;ce<Me;ce++){let Qe=z*ce,Oe=z*(ce+1),D=re+j+Qe,A=re+te+Qe,K=re+te+Oe,ie=re+j+Oe;oe(D,A,K,ie)}}}function ye(le,re,W){l.push(le),l.push(re),l.push(W)}function we(le,re,W){Pe(le),Pe(re),Pe(W);let j=s.length/3,te=b.generateTopUV(n,s,j-3,j-2,j-1);U(te[0]),U(te[1]),U(te[2])}function oe(le,re,W,j){Pe(le),Pe(re),Pe(j),Pe(re),Pe(W),Pe(j);let te=s.length/3,ce=b.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);U(ce[0]),U(ce[1]),U(ce[3]),U(ce[1]),U(ce[2]),U(ce[3])}function Pe(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function U(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return u_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fu[s.type]().fromJSON(s)),new i(n,e.options)}},h_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,o),new be(a,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-d),new be(u,1-g),new be(y,1-p)]:[new be(a,1-l),new be(h,1-d),new be(f,1-g),new be(m,1-p)]}};function u_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var za=class i extends Ca{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Qn=class i extends Ca{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ns=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-o;for(let x=0;x<c;x++){let _=x*d-r;g.push(_,-b,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,_=b+c*(p+1),w=b+1+c*(p+1),T=b+1+c*p;f.push(x,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gr=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new k,g=new be;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let b=p+m,x=b,_=b+n+1,w=b+n+2,T=b+1;a.push(x,_,T),a.push(_,w,T)}}this.setIndex(a),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ti=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new k,d=new k,u=new k;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(y,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jn=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _c=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function f_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function up(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function mm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var _r=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends _r{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Du:r=e,a=2*t-n;break;case Nu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:o=e,l=2*n-t;break;case Nu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,x=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+b*o[c+w]+x*o[l+w]+_*o[d+w];return r}},xc=class extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},bc=class extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zl(t,this.TimeBufferType),this.values=Zl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zl(e.times,Array),values:Zl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pa:t=this.InterpolantFactoryMethodDiscrete;break;case ic:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&d_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ic;var is=class extends zn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=pa;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="color";var yr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};yr.prototype.ValueTypeName="number";var Mc=class extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ss=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends zn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=pa;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};vr.prototype.ValueTypeName="vector";var Ha=class{constructor(e="",t=-1,n=[],s=$p){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(m_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=f_(l);l=up(l,1,h),c=up(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new yr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,g,y){if(f.length!==0){let m=[],p=[];mm(f,m,p,g),m.length!==0&&y.push(new d(u,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let y=0;y<u[g].morphTargets.length;y++)f[u[g].morphTargets[y]]=-1;for(let y in f){let m=[],p=[];for(let b=0;b!==u[g].morphTargets.length;++b){let x=u[g];m.push(x.time),p.push(x.morphTarget===y?1:0)}s.push(new yr(".morphTargetInfluence["+y+"]",m,p))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n(vr,f+".position",u,"pos",s),n(ss,f+".quaternion",u,"rot",s),n(vr,f+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function p_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yr;case"vector":case"vector2":case"vector3":case"vector4":return vr;case"color":return Va;case"quaternion":return ss;case"bool":case"boolean":return is;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p_(i.type);if(i.times===void 0){let t=[],n=[];mm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ql={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gm=new Sc,So=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=new WeakMap,wc=class extends So{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ql.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=lo.get(o);d===void 0&&(d=[],lo.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=fo("img");function l(){h(),t&&t(this);let d=lo.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}lo.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ql.remove(`image:${e}`);let u=lo.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}lo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ql.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ga=class extends So{constructor(e){super(e)}load(e,t,n,s){let r=new Mn,o=new wc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wo=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wa=class extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ru=new ct,dp=new k,fp=new k,Tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(dp),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),Ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pp=new ct,la=new k,Cu=new k,Vu=class extends Tc{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),la.setFromMatrixPosition(e.matrixWorld),n.position.copy(la),Cu.copy(n.position),Cu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cu),n.updateMatrixWorld(),s.makeTranslation(-la.x,-la.y,-la.z),pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp,n.coordinateSystem,n.reversedDepth)}},os=class extends wo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qa=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hu=class extends Tc{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Hu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ec=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hd="\\[\\]\\.:\\/",g_=new RegExp("["+hd+"]","g"),ud="[^"+hd+"]",__="[^"+hd.replace("\\.","")+"]",y_=/((?:WC+[\/:])*)/.source.replace("WC",ud),v_=/(WCOD+)?/.source.replace("WCOD",__),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),M_=new RegExp("^"+y_+v_+x_+b_+"$"),S_=["material","materials","bones","map"],Gu=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g_,"")}static parseTrackName(e){let t=M_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Gu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iS=new Float32Array(1);var mp=new ct,Xa=class{constructor(e,t,n=0,s=1/0){this.ray=new dr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(e,t=!0,n=[]){return Wu(e,this,n,t),n.sort(gp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Wu(e[s],this,n,t);return n.sort(gp),n}};function gp(i,e){return i.distance-e.distance}function Wu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wu(r[o],e,t,!0)}}var Ka=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function dd(i,e,t,n){let s=w_(n);switch(t){case ed:return i*e;case zc:return i*e/s.components*s.byteLength;case Vc:return i*e/s.components*s.byteLength;case nd:return i*e*2/s.components*s.byteLength;case Hc:return i*e*2/s.components*s.byteLength;case td:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Gc:return i*e*4/s.components*s.byteLength;case Ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case Kc:return Math.max(i,16)*Math.max(e,8)/4;case Wc:case Xc:return Math.max(i,8)*Math.max(e,8)/2;case Yc:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uh:case dh:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ph:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gh:case _h:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w_(i){switch(i){case Ei:case Zu:return{byteLength:1,components:1};case To:case Ju:case Eo:return{byteLength:2,components:1};case kc:case Oc:return{byteLength:2,components:4};case Bs:case Fc:case hi:return{byteLength:4,components:1};case Qu:case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function E_(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var A_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P_=`#ifdef USE_ALPHAHASH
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
#endif`,R_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D_=`#ifdef USE_AOMAP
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
#endif`,N_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z_=`#ifdef USE_IRIDESCENCE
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
#endif`,V_=`#ifdef USE_BUMPMAP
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z_=`#define PI 3.141592653589793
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
} // validated`,J_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q_=`vec3 transformedNormal = objectNormal;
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
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ry=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,py=`#ifdef USE_GRADIENTMAP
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
}`,my=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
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
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,xy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,My=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wy=`PhysicalMaterial material;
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
#endif`,Ty=`struct PhysicalMaterial {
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
}`,Ey=`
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,By=`#if defined( USE_POINTS_UV )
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
#endif`,Fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`#ifdef USE_MORPHTARGETS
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
#endif`,Gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$y=`#ifdef USE_NORMALMAP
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
#endif`,Zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Av=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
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
}`,Dv=`#if DEPTH_PACKING == 3200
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
}`,Nv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Hv=`#define LAMBERT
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define MATCAP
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
}`,qv=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,Yv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Zv=`#define STANDARD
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
}`,Jv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,jv=`#define TOON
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
}`,ex=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:A_,alphahash_pars_fragment:P_,alphamap_fragment:R_,alphamap_pars_fragment:C_,alphatest_fragment:I_,alphatest_pars_fragment:L_,aomap_fragment:D_,aomap_pars_fragment:N_,batching_pars_vertex:U_,batching_vertex:B_,begin_vertex:F_,beginnormal_vertex:k_,bsdfs:O_,iridescence_fragment:z_,bumpmap_pars_fragment:V_,clipping_planes_fragment:H_,clipping_planes_pars_fragment:G_,clipping_planes_pars_vertex:W_,clipping_planes_vertex:q_,color_fragment:X_,color_pars_fragment:K_,color_pars_vertex:Y_,color_vertex:$_,common:Z_,cube_uv_reflection_fragment:J_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:j_,displacementmap_vertex:ey,emissivemap_fragment:ty,emissivemap_pars_fragment:ny,colorspace_fragment:iy,colorspace_pars_fragment:sy,envmap_fragment:ry,envmap_common_pars_fragment:oy,envmap_pars_fragment:ay,envmap_pars_vertex:ly,envmap_physical_pars_fragment:vy,envmap_vertex:cy,fog_vertex:hy,fog_pars_vertex:uy,fog_fragment:dy,fog_pars_fragment:fy,gradientmap_pars_fragment:py,lightmap_pars_fragment:my,lights_lambert_fragment:gy,lights_lambert_pars_fragment:_y,lights_pars_begin:yy,lights_toon_fragment:xy,lights_toon_pars_fragment:by,lights_phong_fragment:My,lights_phong_pars_fragment:Sy,lights_physical_fragment:wy,lights_physical_pars_fragment:Ty,lights_fragment_begin:Ey,lights_fragment_maps:Ay,lights_fragment_end:Py,logdepthbuf_fragment:Ry,logdepthbuf_pars_fragment:Cy,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Ly,map_fragment:Dy,map_pars_fragment:Ny,map_particle_fragment:Uy,map_particle_pars_fragment:By,metalnessmap_fragment:Fy,metalnessmap_pars_fragment:ky,morphinstance_vertex:Oy,morphcolor_vertex:zy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Hy,morphtarget_vertex:Gy,normal_fragment_begin:Wy,normal_fragment_maps:qy,normal_pars_fragment:Xy,normal_pars_vertex:Ky,normal_vertex:Yy,normalmap_pars_fragment:$y,clearcoat_normal_fragment_begin:Zy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:jy,opaque_fragment:ev,packing:tv,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:sv,dithering_pars_fragment:rv,roughnessmap_fragment:ov,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:cv,shadowmap_vertex:hv,shadowmask_pars_fragment:uv,skinbase_vertex:dv,skinning_pars_vertex:fv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:_v,tonemapping_fragment:yv,tonemapping_pars_fragment:vv,transmission_fragment:xv,transmission_pars_fragment:bv,uv_pars_fragment:Mv,uv_pars_vertex:Sv,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Ev,background_frag:Av,backgroundCube_vert:Pv,backgroundCube_frag:Rv,cube_vert:Cv,cube_frag:Iv,depth_vert:Lv,depth_frag:Dv,distanceRGBA_vert:Nv,distanceRGBA_frag:Uv,equirect_vert:Bv,equirect_frag:Fv,linedashed_vert:kv,linedashed_frag:Ov,meshbasic_vert:zv,meshbasic_frag:Vv,meshlambert_vert:Hv,meshlambert_frag:Gv,meshmatcap_vert:Wv,meshmatcap_frag:qv,meshnormal_vert:Xv,meshnormal_frag:Kv,meshphong_vert:Yv,meshphong_frag:$v,meshphysical_vert:Zv,meshphysical_frag:Jv,meshtoon_vert:Qv,meshtoon_frag:jv,points_vert:ex,points_frag:tx,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},Le={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Oi={basic:{uniforms:Sn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Sn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new st(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Sn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Sn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Sn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new st(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Sn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Sn([Le.points,Le.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Sn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Sn([Le.common,Le.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Sn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Sn([Le.sprite,Le.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Sn([Le.common,Le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Sn([Le.lights,Le.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Oi.physical={uniforms:Sn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var yh={r:0,b:0,g:0},Sr=new $n,ox=new ct;function ax(i,e,t,n,s,r,o){let a=new st(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,w=g(x);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===$a)?(h===void 0&&(h=new tt(new On(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Mr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Sr.copy(_.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(Sr)),h.material.toneMapped=wt.getTransfer(w.colorSpace)!==It,(d!==w||u!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new tt(new ns(2,2),new Mi({name:"BackgroundMaterial",uniforms:Mr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=wt.getTransfer(w.colorSpace)!==It,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(yh,ld(i)),n.buffers.color.setClear(yh.r,yh.g,yh.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:y,addToRenderList:m,dispose:b}}function lx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,P,N,F,C){let I=!1,B=d(F,N,P);r!==B&&(r=B,c(r.object)),I=f(v,F,N,C),I&&g(v,F,N,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,_(v,P,N,F),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,P,N){let F=N.wireframe===!0,C=n[v.id];C===void 0&&(C={},n[v.id]=C);let I=C[P.id];I===void 0&&(I={},C[P.id]=I);let B=I[F];return B===void 0&&(B=u(l()),I[F]=B),B}function u(v){let P=[],N=[],F=[];for(let C=0;C<t;C++)P[C]=0,N[C]=0,F[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,P,N,F){let C=r.attributes,I=P.attributes,B=0,z=N.getAttributes();for(let L in z)if(z[L].location>=0){let G=C[L],se=I[L];if(se===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),G===void 0||G.attribute!==se||se&&G.data!==se.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(v,P,N,F){let C={},I=P.attributes,B=0,z=N.getAttributes();for(let L in z)if(z[L].location>=0){let G=I[L];G===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(G=v.instanceColor));let se={};se.attribute=G,G&&G.data&&(se.data=G.data),C[L]=se,B++}r.attributes=C,r.attributesNum=B,r.index=F}function y(){let v=r.newAttributes;for(let P=0,N=v.length;P<N;P++)v[P]=0}function m(v){p(v,0)}function p(v,P){let N=r.newAttributes,F=r.enabledAttributes,C=r.attributeDivisors;N[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),C[v]!==P&&(i.vertexAttribDivisor(v,P),C[v]=P)}function b(){let v=r.newAttributes,P=r.enabledAttributes;for(let N=0,F=P.length;N<F;N++)P[N]!==v[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function x(v,P,N,F,C,I,B){B===!0?i.vertexAttribIPointer(v,P,N,C,I):i.vertexAttribPointer(v,P,N,F,C,I)}function _(v,P,N,F){y();let C=F.attributes,I=N.getAttributes(),B=P.defaultAttributeValues;for(let z in I){let L=I[z];if(L.location>=0){let O=C[z];if(O===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),O!==void 0){let G=O.normalized,se=O.itemSize,pe=e.get(O);if(pe===void 0)continue;let _e=pe.buffer,Ae=pe.type,Re=pe.bytesPerElement,J=Ae===i.INT||Ae===i.UNSIGNED_INT||O.gpuType===Fc;if(O.isInterleavedBufferAttribute){let Y=O.data,fe=Y.stride,ye=O.offset;if(Y.isInstancedInterleavedBuffer){for(let we=0;we<L.locationSize;we++)p(L.location+we,Y.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let we=0;we<L.locationSize;we++)m(L.location+we);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let we=0;we<L.locationSize;we++)x(L.location+we,se/L.locationSize,Ae,G,fe*Re,(ye+se/L.locationSize*we)*Re,J)}else{if(O.isInstancedBufferAttribute){for(let Y=0;Y<L.locationSize;Y++)p(L.location+Y,O.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Y=0;Y<L.locationSize;Y++)m(L.location+Y);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Y=0;Y<L.locationSize;Y++)x(L.location+Y,se/L.locationSize,Ae,G,se*Re,se/L.locationSize*Y*Re,J)}}else if(B!==void 0){let G=B[z];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(L.location,G);break;case 3:i.vertexAttrib3fv(L.location,G);break;case 4:i.vertexAttrib4fv(L.location,G);break;default:i.vertexAttrib1fv(L.location,G)}}}}b()}function w(){E();for(let v in n){let P=n[v];for(let N in P){let F=P[N];for(let C in F)h(F[C].object),delete F[C];delete P[N]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let N in P){let F=P[N];for(let C in F)h(F[C].object),delete F[C];delete P[N]}delete n[v.id]}function S(v){for(let P in n){let N=n[P];if(N[v.id]===void 0)continue;let F=N[v.id];for(let C in F)h(F[C].object),delete F[C];delete N[v.id]}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function cx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ei&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===Eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ei&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==hi&&!E)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function ux(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ui,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,_=p.clippingState||null;l.value=_,_=h(g,u,x,f);for(let w=0;w!==x;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==y;++x,_+=4)o.copy(d[x]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function dx(i){let e=new WeakMap;function t(o,a){return a===Nc?o.mapping=xr:a===Uc&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nc||a===Uc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Co=4,_m=[.125,.215,.35,.446,.526,.582],Er=20,fd=new qa,ym=new st,pd=null,md=0,gd=0,_d=!1,Tr=(1+Math.sqrt(5))/2,Ro=1/Tr,vm=[new k(-Tr,Ro,0),new k(Tr,Ro,0),new k(-Ro,0,Tr),new k(Ro,0,Tr),new k(0,Tr,-Ro),new k(0,Tr,Ro),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],fx=new k,bh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=fx}=r;pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pd,md,gd),this._renderer.xr.enabled=_d,e.scissorTest=!1,vh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Eo,format:ei,colorSpace:ur,depthBuffer:!1},s=xm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=px(r)),this._blurMaterial=mx(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,fd)}_sceneToCubeUV(e,t,n,s,r){let l=new _n(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(ym),d.toneMapping=cs,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let y=new Mt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new tt(new On,y),p=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,p=!0):(y.color.copy(ym),p=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let w=this._cubeSize;vh(s,_*w,x>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xr||e.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;vh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vm[(s-r-1)%vm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new tt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Er-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Er;m>Er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let p=[],b=0;for(let S=0;S<Er;++S){let E=S/y,M=Math.exp(-E*E/2);p.push(M),S===0?b+=M:S<m&&(b+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let _=this._sizeLods[s],w=3*_*(s>x-Co?s-x+Co:0),T=4*(this._cubeSize-_);vh(t,w,T,3*_,2*_),l.setRenderTarget(t),l.render(d,fd)}};function px(i){let e=[],t=[],n=[],s=i,r=i-Co+1+_m.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Co?l=_m[o-i+Co-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){let S=T%3*2/3-1,E=T>2?0:-1,M=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];b.set(M,y*g*T),x.set(u,m*g*T);let v=[T,T,T,T,T,T];_.set(v,p*g*T)}let w=new Rt;w.setAttribute("position",new Ot(b,y)),w.setAttribute("uv",new Ot(x,m)),w.setAttribute("faceIndex",new Ot(_,p)),e.push(w),s>Co&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xm(i,e,t){let n=new Bi(i,e,t);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mx(i,e,t){let n=new Float32Array(Er),s=new k(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function bm(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Mm(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Ad(){return`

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
	`}function gx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Nc||l===Uc,h=l===xr||l===br;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new bh(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new bh(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function _x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yx(i,e,t,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let b=f.array;y=f.version;for(let x=0,_=b.length;x<_;x+=3){let w=b[x+0],T=b[x+1],S=b[x+2];u.push(w,T,T,S,S,w)}}else if(g!==void 0){let b=g.array;y=g.version;for(let x=0,_=b.length/3-1;x<_;x+=3){let w=x+0,T=x+1,S=x+2;u.push(w,T,T,S,S,w)}}else return;let m=new(ad(u)?va:ya)(u,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function vx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,y,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*y[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function xx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bx(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*w*4*d),S=new _a(T,_,w,d);S.type=hi,S.needsUpdate=!0;let E=x*4;for(let v=0;v<d;v++){let P=m[v],N=p[v],F=b[v],C=_*w*4*v;for(let I=0;I<P.count;I++){let B=I*E;f===!0&&(s.fromBufferAttribute(P,I),T[C+B+0]=s.x,T[C+B+1]=s.y,T[C+B+2]=s.z,T[C+B+3]=0),g===!0&&(s.fromBufferAttribute(N,I),T[C+B+4]=s.x,T[C+B+5]=s.y,T[C+B+6]=s.z,T[C+B+7]=0),y===!0&&(s.fromBufferAttribute(F,I),T[C+B+8]=s.x,T[C+B+9]=s.y,T[C+B+10]=s.z,T[C+B+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new be(_,w)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Mx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Vm=new Mn,Sm=new Aa(1,1),Hm=new _a,Gm=new ac,Wm=new ba,wm=[],Tm=[],Em=new Float32Array(16),Am=new Float32Array(9),Pm=new Float32Array(4);function Lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wm[s];if(r===void 0&&(r=new Float32Array(s),wm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sh(i,e){let t=Tm[e];t===void 0&&(t=new Int32Array(e),Tm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Pm.set(n),i.uniformMatrix2fv(this.addr,!1,Pm),rn(t,n)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Am.set(n),i.uniformMatrix3fv(this.addr,!1,Am),rn(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Em.set(n),i.uniformMatrix4fv(this.addr,!1,Em),rn(t,n)}}function Cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sm.compareFunction=sd,r=Sm):r=Vm,t.setTexture2D(e||r,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gm,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wm,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hm,s)}function Hx(i){switch(i){case 5126:return Sx;case 35664:return wx;case 35665:return Tx;case 35666:return Ex;case 35674:return Ax;case 35675:return Px;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Bx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Gx(i,e){i.uniform1fv(this.addr,e)}function Wx(i,e){let t=Lo(e,this.size,2);i.uniform2fv(this.addr,t)}function qx(i,e){let t=Lo(e,this.size,3);i.uniform3fv(this.addr,t)}function Xx(i,e){let t=Lo(e,this.size,4);i.uniform4fv(this.addr,t)}function Kx(i,e){let t=Lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yx(i,e){let t=Lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $x(i,e){let t=Lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zx(i,e){i.uniform1iv(this.addr,e)}function Jx(i,e){i.uniform2iv(this.addr,e)}function Qx(i,e){i.uniform3iv(this.addr,e)}function jx(i,e){i.uniform4iv(this.addr,e)}function e2(i,e){i.uniform1uiv(this.addr,e)}function t2(i,e){i.uniform2uiv(this.addr,e)}function n2(i,e){i.uniform3uiv(this.addr,e)}function i2(i,e){i.uniform4uiv(this.addr,e)}function s2(i,e,t){let n=this.cache,s=e.length,r=Sh(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vm,r[o])}function r2(i,e,t){let n=this.cache,s=e.length,r=Sh(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gm,r[o])}function o2(i,e,t){let n=this.cache,s=e.length,r=Sh(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wm,r[o])}function a2(i,e,t){let n=this.cache,s=e.length,r=Sh(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hm,r[o])}function l2(i){switch(i){case 5126:return Gx;case 35664:return Wx;case 35665:return qx;case 35666:return Xx;case 35674:return Kx;case 35675:return Yx;case 35676:return $x;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return Qx;case 35669:case 35673:return jx;case 5125:return e2;case 36294:return t2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return a2}}var vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hx(t.type)}},xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l2(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},yd=/(\w+)(\])?(\[|\.)?/g;function Rm(i,e){i.seq.push(e),i.map[e.id]=e}function c2(i,e,t){let n=i.name,s=n.length;for(yd.lastIndex=0;;){let r=yd.exec(n),o=yd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rm(t,c===void 0?new vd(a,i,e):new xd(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new bd(a),Rm(t,d)),t=d}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);c2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Cm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var h2=37297,u2=0;function d2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Im=new ht;function f2(i){wt._getMatrix(Im,wt.workingColorSpace,i);let e=`mat3( ${Im.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case ma:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+d2(i.getShaderSource(e),a)}else return r}function p2(i,e){let t=f2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function m2(i,e){let t;switch(e){case zp:t="Linear";break;case Vp:t="Reinhard";break;case Hp:t="Cineon";break;case Gp:t="ACESFilmic";break;case qp:t="AgX";break;case Xp:t="Neutral";break;case Wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xh=new k;function g2(){wt.getLuminanceCoefficients(xh);let i=xh.x.toFixed(4),e=xh.y.toFixed(4),t=xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function y2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function nl(i){return i!==""}function Dm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(x2,M2)}var b2=new Map;function M2(i,e){let t=ft[e];if(t===void 0){let n=b2.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Md(t)}var S2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(i){return i.replace(S2,w2)}function w2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function T2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ya?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function E2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case br:e="ENVMAP_TYPE_CUBE";break;case $a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function A2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===br&&(e="ENVMAP_MODE_REFRACTION"),e}function P2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yu:e="ENVMAP_BLENDING_MULTIPLY";break;case kp:e="ENVMAP_BLENDING_MIX";break;case Op:e="ENVMAP_BLENDING_ADD";break}return e}function R2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function C2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=T2(t),c=E2(t),h=A2(t),d=P2(t),u=R2(t),f=_2(t),g=y2(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nl).join(`
`),p.length>0&&(p+=`
`)):(m=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),p=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?ft.tonemapping_pars_fragment:"",t.toneMapping!==cs?m2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,p2("linearToOutputTexel",t.outputColorSpace),g2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nl).join(`
`)),o=Md(o),o=Dm(o,t),o=Nm(o,t),a=Md(a),a=Dm(a,t),a=Nm(a,t),o=Um(o),a=Um(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+o,_=b+p+a,w=Cm(s,s.VERTEX_SHADER,x),T=Cm(s,s.FRAGMENT_SHADER,_);s.attachShader(y,w),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",F=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(T)||"",I=N.trim(),B=F.trim(),z=C.trim(),L=!0,O=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,T);else{let G=Lm(s,w,"vertex"),se=Lm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+G+`
`+se)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(B===""||z==="")&&(O=!1);O&&(P.diagnostics={runnable:L,programLog:I,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(w),s.deleteShader(T),E=new Io(s,y),M=v2(s,y)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,h2)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=T,this}var I2=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wd(e),t.set(e,n)),n}},wd=class{constructor(e){this.id=I2++,this.code=e,this.usedTimes=0}};function L2(i,e,t,n,s,r,o){let a=new go,l=new Sd,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,P,N,F){let C=N.fog,I=F.geometry,B=M.isMeshStandardMaterial?N.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),L=z&&z.mapping===$a?z.image.height:null,O=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=G!==void 0?G.length:0,pe=0;I.morphAttributes.position!==void 0&&(pe=1),I.morphAttributes.normal!==void 0&&(pe=2),I.morphAttributes.color!==void 0&&(pe=3);let _e,Ae,Re,J;if(O){let Et=Oi[O];_e=Et.vertexShader,Ae=Et.fragmentShader}else _e=M.vertexShader,Ae=M.fragmentShader,l.update(M),Re=l.getVertexShaderID(M),J=l.getFragmentShaderID(M);let Y=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ye=F.isInstancedMesh===!0,we=F.isBatchedMesh===!0,oe=!!M.map,Pe=!!M.matcap,U=!!z,le=!!M.aoMap,re=!!M.lightMap,W=!!M.bumpMap,j=!!M.normalMap,te=!!M.displacementMap,ce=!!M.emissiveMap,Me=!!M.metalnessMap,Qe=!!M.roughnessMap,Oe=M.anisotropy>0,D=M.clearcoat>0,A=M.dispersion>0,K=M.iridescence>0,ie=M.sheen>0,ue=M.transmission>0,ae=Oe&&!!M.anisotropyMap,Ke=D&&!!M.clearcoatMap,Se=D&&!!M.clearcoatNormalMap,Ge=D&&!!M.clearcoatRoughnessMap,We=K&&!!M.iridescenceMap,me=K&&!!M.iridescenceThicknessMap,Ne=ie&&!!M.sheenColorMap,et=ie&&!!M.sheenRoughnessMap,Ye=!!M.specularMap,Ce=!!M.specularColorMap,lt=!!M.specularIntensityMap,V=ue&&!!M.transmissionMap,xe=ue&&!!M.thicknessMap,Te=!!M.gradientMap,Ve=!!M.alphaMap,ge=M.alphaTest>0,he=!!M.alphaHash,qe=!!M.extensions,ot=cs;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Lt={shaderID:O,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:Ae,defines:M.defines,customVertexShaderID:Re,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:we,batchingColor:we&&F._colorsTexture!==null,instancing:ye,instancingColor:ye&&F.instanceColor!==null,instancingMorph:ye&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ur,alphaToCoverage:!!M.alphaToCoverage,map:oe,matcap:Pe,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:L,aoMap:le,lightMap:re,bumpMap:W,normalMap:j,displacementMap:u&&te,emissiveMap:ce,normalMapObjectSpace:j&&M.normalMapType===Qp,normalMapTangentSpace:j&&M.normalMapType===id,metalnessMap:Me,roughnessMap:Qe,anisotropy:Oe,anisotropyMap:ae,clearcoat:D,clearcoatMap:Ke,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ge,dispersion:A,iridescence:K,iridescenceMap:We,iridescenceThicknessMap:me,sheen:ie,sheenColorMap:Ne,sheenRoughnessMap:et,specularMap:Ye,specularColorMap:Ce,specularIntensityMap:lt,transmission:ue,transmissionMap:V,thicknessMap:xe,gradientMap:Te,opaque:M.transparent===!1&&M.blending===cr&&M.alphaToCoverage===!1,alphaMap:Ve,alphaTest:ge,alphaHash:he,combine:M.combine,mapUv:oe&&y(M.map.channel),aoMapUv:le&&y(M.aoMap.channel),lightMapUv:re&&y(M.lightMap.channel),bumpMapUv:W&&y(M.bumpMap.channel),normalMapUv:j&&y(M.normalMap.channel),displacementMapUv:te&&y(M.displacementMap.channel),emissiveMapUv:ce&&y(M.emissiveMap.channel),metalnessMapUv:Me&&y(M.metalnessMap.channel),roughnessMapUv:Qe&&y(M.roughnessMap.channel),anisotropyMapUv:ae&&y(M.anisotropyMap.channel),clearcoatMapUv:Ke&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Se&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:et&&y(M.sheenRoughnessMap.channel),specularMapUv:Ye&&y(M.specularMap.channel),specularColorMapUv:Ce&&y(M.specularColorMap.channel),specularIntensityMapUv:lt&&y(M.specularIntensityMap.channel),transmissionMapUv:V&&y(M.transmissionMap.channel),thicknessMapUv:xe&&y(M.thicknessMap.channel),alphaMapUv:Ve&&y(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(j||Oe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(oe||Ve),fog:!!C,useFog:M.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:F.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:pe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:oe&&M.map.isVideoTexture===!0&&wt.getTransfer(M.map.colorSpace)===It,decodeVideoTextureEmissive:ce&&M.emissiveMap.isVideoTexture===!0&&wt.getTransfer(M.emissiveMap.colorSpace)===It,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zt,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)v.push(P),v.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(b(v,M),x(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function x(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let v=g[M.type],P;if(v){let N=Oi[v];P=cm.clone(N.uniforms)}else P=M.uniforms;return P}function w(M,v){let P;for(let N=0,F=h.length;N<F;N++){let C=h[N];if(C.cacheKey===v){P=C,++P.usedTimes;break}}return P===void 0&&(P=new C2(i,v,M,r),h.push(P)),P}function T(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function S(M){l.remove(M)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:S,programs:h,dispose:E}}function D2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function km(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,u,f,g,y,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function a(d,u,f,g,y,m){let p=o(d,u,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,y,m){let p=o(d,u,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||N2),n.length>1&&n.sort(u||Fm),s.length>1&&s.sort(u||Fm)}function h(){for(let d=e,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function U2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new km,i.set(n,[o])):s>=r.length?(o=new km,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new st};break;case"SpotLight":t={position:new k,direction:new k,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function F2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k2=0;function O2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z2(i){let e=new B2,t=F2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new ct,o=new ct;function a(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,b=0,x=0,_=0,w=0,T=0,S=0;c.sort(O2);for(let M=0,v=c.length;M<v;M++){let P=c[M],N=P.color,F=P.intensity,C=P.distance,I=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*F,d+=N.g*F,u+=N.b*F;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],F);S++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,L=t.get(P);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=I,n.directionalShadowMatrix[f]=P.shadow.matrix,b++}n.directional[f]=B,f++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(N).multiplyScalar(F),B.distance=C,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[y]=B;let z=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,z.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[y]=z.matrix,P.castShadow){let L=t.get(P);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,n.spotShadow[y]=L,n.spotShadowMap[y]=I,_++}y++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(N).multiplyScalar(F),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let z=P.shadow,L=t.get(P);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,L.shadowCameraNear=z.camera.near,L.shadowCameraFar=z.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(F),B.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==x||E.numSpotShadows!==_||E.numSpotMaps!==w||E.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,E.directionalLength=f,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=x,E.numSpotShadows=_,E.numSpotMaps=w,E.numLightProbes=S,n.version=k2++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Om(i){let e=new z2(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function V2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Om(i),e.set(s,[a])):r>=o.length?(a=new Om(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G2=`uniform sampler2D shadow_pass;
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
}`;function W2(i,e,t){let n=new vo,s=new be,r=new be,o=new At,a=new _c({depthPacking:Jp}),l=new yc,c={},h=t.maxTextureSize,d={[ji]:nn,[nn]:ji,[Zt]:Zt},u=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:H2,fragmentShader:G2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new tt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let p=this.type;this.render=function(T,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ls),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=p!==ki&&this.type===ki,C=p===ki&&this.type!==ki;for(let I=0,B=T.length;I<B;I++){let z=T[I],L=z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let O=L.getFrameExtents();if(s.multiply(O),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,L.mapSize.y=r.y)),L.map===null||F===!0||C===!0){let se=this.type!==ki?{minFilter:kn,magFilter:kn}:{};L.map!==null&&L.map.dispose(),L.map=new Bi(s.x,s.y,se),L.map.texture.name=z.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let G=L.getViewportCount();for(let se=0;se<G;se++){let pe=L.getViewport(se);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),N.viewport(o),L.updateMatrices(z,se),n=L.getFrustum(),_(S,E,L.camera,z,this.type)}L.isPointLightShadow!==!0&&this.type===ki&&b(L,E),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,P)};function b(T,S){let E=e.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bi(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,E,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,E,f,y,null)}function x(T,S,E,M){let v=null,P=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)v=P;else if(v=E.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let N=v.uuid,F=S.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let I=C[F];I===void 0&&(I=v.clone(),C[F]=I,S.addEventListener("dispose",w)),v=I}if(v.visible=S.visible,v.wireframe=S.wireframe,M===ki?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:d[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=E}return v}function _(T,S,E,M,v){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===ki)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let F=e.update(T),C=T.material;if(Array.isArray(C)){let I=F.groups;for(let B=0,z=I.length;B<z;B++){let L=I[B],O=C[L.materialIndex];if(O&&O.visible){let G=x(T,O,M,v);T.onBeforeShadow(i,T,S,E,F,G,L),i.renderBufferDirect(E,null,F,G,T,L),T.onAfterShadow(i,T,S,E,F,G,L)}}}else if(C.visible){let I=x(T,C,M,v);T.onBeforeShadow(i,T,S,E,F,I,null),i.renderBufferDirect(E,null,F,I,T,null),T.onAfterShadow(i,T,S,E,F,I,null)}}let N=T.children;for(let F=0,C=N.length;F<C;F++)_(N[F],S,E,M,v)}function w(T){T.target.removeEventListener("dispose",w);for(let E in c){let M=c[E],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var q2={[Ac]:Pc,[Rc]:Lc,[Cc]:Dc,[hr]:Ic,[Pc]:Ac,[Lc]:Rc,[Dc]:Cc,[Ic]:hr};function X2(i,e){function t(){let V=!1,xe=new At,Te=null,Ve=new At(0,0,0,0);return{setMask:function(ge){Te!==ge&&!V&&(i.colorMask(ge,ge,ge,ge),Te=ge)},setLocked:function(ge){V=ge},setClear:function(ge,he,qe,ot,Lt){Lt===!0&&(ge*=ot,he*=ot,qe*=ot),xe.set(ge,he,qe,ot),Ve.equals(xe)===!1&&(i.clearColor(ge,he,qe,ot),Ve.copy(xe))},reset:function(){V=!1,Te=null,Ve.set(-1,0,0,0)}}}function n(){let V=!1,xe=!1,Te=null,Ve=null,ge=null;return{setReversed:function(he){if(xe!==he){let qe=e.get("EXT_clip_control");he?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),xe=he;let ot=ge;ge=null,this.setClear(ot)}},getReversed:function(){return xe},setTest:function(he){he?Y(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(he){Te!==he&&!V&&(i.depthMask(he),Te=he)},setFunc:function(he){if(xe&&(he=q2[he]),Ve!==he){switch(he){case Ac:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Rc:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=he}},setLocked:function(he){V=he},setClear:function(he){ge!==he&&(xe&&(he=1-he),i.clearDepth(he),ge=he)},reset:function(){V=!1,Te=null,Ve=null,ge=null,xe=!1}}}function s(){let V=!1,xe=null,Te=null,Ve=null,ge=null,he=null,qe=null,ot=null,Lt=null;return{setTest:function(Et){V||(Et?Y(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Et){xe!==Et&&!V&&(i.stencilMask(Et),xe=Et)},setFunc:function(Et,Q,mn){(Te!==Et||Ve!==Q||ge!==mn)&&(i.stencilFunc(Et,Q,mn),Te=Et,Ve=Q,ge=mn)},setOp:function(Et,Q,mn){(he!==Et||qe!==Q||ot!==mn)&&(i.stencilOp(Et,Q,mn),he=Et,qe=Q,ot=mn)},setLocked:function(Et){V=Et},setClear:function(Et){Lt!==Et&&(i.clearStencil(Et),Lt=Et)},reset:function(){V=!1,xe=null,Te=null,Ve=null,ge=null,he=null,qe=null,ot=null,Lt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,b=null,x=null,_=null,w=null,T=null,S=new st(0,0,0),E=0,M=!1,v=null,P=null,N=null,F=null,C=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=z>=2);let O=null,G={},se=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),_e=new At().fromArray(se),Ae=new At().fromArray(pe);function Re(V,xe,Te,Ve){let ge=new Uint8Array(4),he=i.createTexture();i.bindTexture(V,he),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<Te;qe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(xe+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return he}let J={};J[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(hr),W(!1),j(qu),Y(i.CULL_FACE),le(ls);function Y(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function fe(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ye(V,xe){return d[V]!==xe?(i.bindFramebuffer(V,xe),d[V]=xe,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function we(V,xe){let Te=f,Ve=!1;if(V){Te=u.get(xe),Te===void 0&&(Te=[],u.set(xe,Te));let ge=V.textures;if(Te.length!==ge.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let he=0,qe=ge.length;he<qe;he++)Te[he]=i.COLOR_ATTACHMENT0+he;Te.length=ge.length,Ve=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(Te)}function oe(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let Pe={[Ds]:i.FUNC_ADD,[bp]:i.FUNC_SUBTRACT,[Mp]:i.FUNC_REVERSE_SUBTRACT};Pe[Sp]=i.MIN,Pe[wp]=i.MAX;let U={[Tp]:i.ZERO,[Ep]:i.ONE,[Ap]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Rp]:i.DST_ALPHA,[Pp]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[Lp]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Np]:i.CONSTANT_COLOR,[Up]:i.ONE_MINUS_CONSTANT_COLOR,[Bp]:i.CONSTANT_ALPHA,[Fp]:i.ONE_MINUS_CONSTANT_ALPHA};function le(V,xe,Te,Ve,ge,he,qe,ot,Lt,Et){if(V===ls){y===!0&&(fe(i.BLEND),y=!1);return}if(y===!1&&(Y(i.BLEND),y=!0),V!==xp){if(V!==m||Et!==M){if((p!==Ds||_!==Ds)&&(i.blendEquation(i.FUNC_ADD),p=Ds,_=Ds),Et)switch(V){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,x=null,w=null,T=null,S.set(0,0,0),E=0,m=V,M=Et}return}ge=ge||xe,he=he||Te,qe=qe||Ve,(xe!==p||ge!==_)&&(i.blendEquationSeparate(Pe[xe],Pe[ge]),p=xe,_=ge),(Te!==b||Ve!==x||he!==w||qe!==T)&&(i.blendFuncSeparate(U[Te],U[Ve],U[he],U[qe]),b=Te,x=Ve,w=he,T=qe),(ot.equals(S)===!1||Lt!==E)&&(i.blendColor(ot.r,ot.g,ot.b,Lt),S.copy(ot),E=Lt),m=V,M=!1}function re(V,xe){V.side===Zt?fe(i.CULL_FACE):Y(i.CULL_FACE);let Te=V.side===nn;xe&&(Te=!Te),W(Te),V.blending===cr&&V.transparent===!1?le(ls):le(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ve=V.stencilWrite;a.setTest(Ve),Ve&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ce(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function j(V){V!==_p?(Y(i.CULL_FACE),V!==P&&(V===qu?i.cullFace(i.BACK):V===yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),P=V}function te(V){V!==N&&(B&&i.lineWidth(V),N=V)}function ce(V,xe,Te){V?(Y(i.POLYGON_OFFSET_FILL),(F!==xe||C!==Te)&&(i.polygonOffset(xe,Te),F=xe,C=Te)):fe(i.POLYGON_OFFSET_FILL)}function Me(V){V?Y(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Qe(V){V===void 0&&(V=i.TEXTURE0+I-1),O!==V&&(i.activeTexture(V),O=V)}function Oe(V,xe,Te){Te===void 0&&(O===null?Te=i.TEXTURE0+I-1:Te=O);let Ve=G[Te];Ve===void 0&&(Ve={type:void 0,texture:void 0},G[Te]=Ve),(Ve.type!==V||Ve.texture!==xe)&&(O!==Te&&(i.activeTexture(Te),O=Te),i.bindTexture(V,xe||J[V]),Ve.type=V,Ve.texture=xe)}function D(){let V=G[O];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ge(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function We(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(V){_e.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),_e.copy(V))}function et(V){Ae.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Ae.copy(V))}function Ye(V,xe){let Te=c.get(xe);Te===void 0&&(Te=new WeakMap,c.set(xe,Te));let Ve=Te.get(V);Ve===void 0&&(Ve=i.getUniformBlockIndex(xe,V.name),Te.set(V,Ve))}function Ce(V,xe){let Ve=c.get(xe).get(V);l.get(xe)!==Ve&&(i.uniformBlockBinding(xe,Ve,V.__bindingPointIndex),l.set(xe,Ve))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,G={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,b=null,x=null,_=null,w=null,T=null,S=new st(0,0,0),E=0,M=!1,v=null,P=null,N=null,F=null,C=null,_e.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:fe,bindFramebuffer:ye,drawBuffers:we,useProgram:oe,setBlending:le,setMaterial:re,setFlipSided:W,setCullFace:j,setLineWidth:te,setPolygonOffset:ce,setScissorTest:Me,activeTexture:Qe,bindTexture:Oe,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:K,texImage2D:We,texImage3D:me,updateUBOMapping:Ye,uniformBlockBinding:Ce,texStorage2D:Se,texStorage3D:Ge,texSubImage2D:ie,texSubImage3D:ue,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ke,scissor:Ne,viewport:et,reset:lt}}function K2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return f?new OffscreenCanvas(D,A):fo("canvas")}function y(D,A,K){let ie=1,ue=Oe(D);if((ue.width>K||ue.height>K)&&(ie=K/Math.max(ue.width,ue.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ae=Math.floor(ie*ue.width),Ke=Math.floor(ie*ue.height);d===void 0&&(d=g(ae,Ke));let Se=A?g(ae,Ke):d;return Se.width=ae,Se.height=Ke,Se.getContext("2d").drawImage(D,0,0,ae,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Ke+")."),Se}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(D,A,K,ie,ue=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae=A;if(A===i.RED&&(K===i.FLOAT&&(ae=i.R32F),K===i.HALF_FLOAT&&(ae=i.R16F),K===i.UNSIGNED_BYTE&&(ae=i.R8)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.R8UI),K===i.UNSIGNED_SHORT&&(ae=i.R16UI),K===i.UNSIGNED_INT&&(ae=i.R32UI),K===i.BYTE&&(ae=i.R8I),K===i.SHORT&&(ae=i.R16I),K===i.INT&&(ae=i.R32I)),A===i.RG&&(K===i.FLOAT&&(ae=i.RG32F),K===i.HALF_FLOAT&&(ae=i.RG16F),K===i.UNSIGNED_BYTE&&(ae=i.RG8)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RG8UI),K===i.UNSIGNED_SHORT&&(ae=i.RG16UI),K===i.UNSIGNED_INT&&(ae=i.RG32UI),K===i.BYTE&&(ae=i.RG8I),K===i.SHORT&&(ae=i.RG16I),K===i.INT&&(ae=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),K===i.UNSIGNED_INT&&(ae=i.RGB32UI),K===i.BYTE&&(ae=i.RGB8I),K===i.SHORT&&(ae=i.RGB16I),K===i.INT&&(ae=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),K===i.UNSIGNED_INT&&(ae=i.RGBA32UI),K===i.BYTE&&(ae=i.RGBA8I),K===i.SHORT&&(ae=i.RGBA16I),K===i.INT&&(ae=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),A===i.RGBA){let Ke=ue?ma:wt.getTransfer(ie);K===i.FLOAT&&(ae=i.RGBA32F),K===i.HALF_FLOAT&&(ae=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ae=Ke===It?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(D,A){let K;return D?A===null||A===Bs||A===Ao?K=i.DEPTH24_STENCIL8:A===hi?K=i.DEPTH32F_STENCIL8:A===To&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Bs||A===Ao?K=i.DEPTH_COMPONENT24:A===hi?K=i.DEPTH_COMPONENT32F:A===To&&(K=i.DEPTH_COMPONENT16),K}function w(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==kn&&D.minFilter!==Yn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){let A=D.target;A.removeEventListener("dispose",T),E(A),A.isVideoTexture&&h.delete(A)}function S(D){let A=D.target;A.removeEventListener("dispose",S),v(A)}function E(D){let A=n.get(D);if(A.__webglInit===void 0)return;let K=D.source,ie=u.get(K);if(ie){let ue=ie[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(D),Object.keys(ie).length===0&&u.delete(K)}n.remove(D)}function M(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let K=D.source,ie=u.get(K);delete ie[A.__cacheKey],o.memory.textures--}function v(D){let A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let ue=0;ue<A.__webglFramebuffer[ie].length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[ie][ue]);else i.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)i.deleteFramebuffer(A.__webglFramebuffer[ie]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let K=D.textures;for(let ie=0,ue=K.length;ie<ue;ie++){let ae=n.get(K[ie]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(K[ie])}n.remove(D)}let P=0;function N(){P=0}function F(){let D=P;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function C(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function I(D,A){let K=n.get(D);if(D.isVideoTexture&&Me(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(K,D,A);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function B(D,A){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){J(K,D,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function z(D,A){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){J(K,D,A);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function L(D,A){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Y(K,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}let O={[tc]:i.REPEAT,[Ls]:i.CLAMP_TO_EDGE,[nc]:i.MIRRORED_REPEAT},G={[kn]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[Za]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[Bc]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},se={[jp]:i.NEVER,[rm]:i.ALWAYS,[em]:i.LESS,[sd]:i.LEQUAL,[tm]:i.EQUAL,[sm]:i.GEQUAL,[nm]:i.GREATER,[im]:i.NOTEQUAL};function pe(D,A){if(A.type===hi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Yn||A.magFilter===Bc||A.magFilter===Za||A.magFilter===Us||A.minFilter===Yn||A.minFilter===Bc||A.minFilter===Za||A.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,O[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,O[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,O[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,G[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,G[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,se[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===kn||A.minFilter!==Za&&A.minFilter!==Us||A.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function _e(D,A){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",T));let ie=A.source,ue=u.get(ie);ue===void 0&&(ue={},u.set(ie,ue));let ae=C(A);if(ae!==D.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ue[ae].usedTimes++;let Ke=ue[D.__cacheKey];Ke!==void 0&&(ue[D.__cacheKey].usedTimes--,Ke.usedTimes===0&&M(A)),D.__cacheKey=ae,D.__webglTexture=ue[ae].texture}return K}function Ae(D,A,K){return Math.floor(Math.floor(D/K)/A)}function Re(D,A,K,ie){let ae=D.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,ie,A.data);else{ae.sort((me,Ne)=>me.start-Ne.start);let Ke=0;for(let me=1;me<ae.length;me++){let Ne=ae[Ke],et=ae[me],Ye=Ne.start+Ne.count,Ce=Ae(et.start,A.width,4),lt=Ae(Ne.start,A.width,4);et.start<=Ye+1&&Ce===lt&&Ae(et.start+et.count-1,A.width,4)===Ce?Ne.count=Math.max(Ne.count,et.start+et.count-Ne.start):(++Ke,ae[Ke]=et)}ae.length=Ke+1;let Se=i.getParameter(i.UNPACK_ROW_LENGTH),Ge=i.getParameter(i.UNPACK_SKIP_PIXELS),We=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let me=0,Ne=ae.length;me<Ne;me++){let et=ae[me],Ye=Math.floor(et.start/4),Ce=Math.ceil(et.count/4),lt=Ye%A.width,V=Math.floor(Ye/A.width),xe=Ce,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,lt,V,xe,Te,K,ie,A.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,We)}}function J(D,A,K){let ie=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=i.TEXTURE_3D);let ue=_e(D,A),ae=A.source;t.bindTexture(ie,D.__webglTexture,i.TEXTURE0+K);let Ke=n.get(ae);if(ae.version!==Ke.__version||ue===!0){t.activeTexture(i.TEXTURE0+K);let Se=wt.getPrimaries(wt.workingColorSpace),Ge=A.colorSpace===hs?null:wt.getPrimaries(A.colorSpace),We=A.colorSpace===hs||Se===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let me=y(A.image,!1,s.maxTextureSize);me=Qe(A,me);let Ne=r.convert(A.format,A.colorSpace),et=r.convert(A.type),Ye=x(A.internalFormat,Ne,et,A.colorSpace,A.isVideoTexture);pe(ie,A);let Ce,lt=A.mipmaps,V=A.isVideoTexture!==!0,xe=Ke.__version===void 0||ue===!0,Te=ae.dataReady,Ve=w(A,me);if(A.isDepthTexture)Ye=_(A.format===Po,A.type),xe&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ye,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ye,me.width,me.height,0,Ne,et,null));else if(A.isDataTexture)if(lt.length>0){V&&xe&&t.texStorage2D(i.TEXTURE_2D,Ve,Ye,lt[0].width,lt[0].height);for(let ge=0,he=lt.length;ge<he;ge++)Ce=lt[ge],V?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Ne,et,Ce.data):t.texImage2D(i.TEXTURE_2D,ge,Ye,Ce.width,Ce.height,0,Ne,et,Ce.data);A.generateMipmaps=!1}else V?(xe&&t.texStorage2D(i.TEXTURE_2D,Ve,Ye,me.width,me.height),Te&&Re(A,me,Ne,et)):t.texImage2D(i.TEXTURE_2D,0,Ye,me.width,me.height,0,Ne,et,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Ye,lt[0].width,lt[0].height,me.depth);for(let ge=0,he=lt.length;ge<he;ge++)if(Ce=lt[ge],A.format!==ei)if(Ne!==null)if(V){if(Te)if(A.layerUpdates.size>0){let qe=dd(Ce.width,Ce.height,A.format,A.type);for(let ot of A.layerUpdates){let Lt=Ce.data.subarray(ot*qe/Ce.data.BYTES_PER_ELEMENT,(ot+1)*qe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,ot,Ce.width,Ce.height,1,Ne,Lt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ce.width,Ce.height,me.depth,Ne,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Ye,Ce.width,Ce.height,me.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ce.width,Ce.height,me.depth,Ne,et,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Ye,Ce.width,Ce.height,me.depth,0,Ne,et,Ce.data)}else{V&&xe&&t.texStorage2D(i.TEXTURE_2D,Ve,Ye,lt[0].width,lt[0].height);for(let ge=0,he=lt.length;ge<he;ge++)Ce=lt[ge],A.format!==ei?Ne!==null?V?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Ne,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Ye,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Ne,et,Ce.data):t.texImage2D(i.TEXTURE_2D,ge,Ye,Ce.width,Ce.height,0,Ne,et,Ce.data)}else if(A.isDataArrayTexture)if(V){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Ye,me.width,me.height,me.depth),Te)if(A.layerUpdates.size>0){let ge=dd(me.width,me.height,A.format,A.type);for(let he of A.layerUpdates){let qe=me.data.subarray(he*ge/me.data.BYTES_PER_ELEMENT,(he+1)*ge/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,me.width,me.height,1,Ne,et,qe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ne,et,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,me.width,me.height,me.depth,0,Ne,et,me.data);else if(A.isData3DTexture)V?(xe&&t.texStorage3D(i.TEXTURE_3D,Ve,Ye,me.width,me.height,me.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ne,et,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,me.width,me.height,me.depth,0,Ne,et,me.data);else if(A.isFramebufferTexture){if(xe)if(V)t.texStorage2D(i.TEXTURE_2D,Ve,Ye,me.width,me.height);else{let ge=me.width,he=me.height;for(let qe=0;qe<Ve;qe++)t.texImage2D(i.TEXTURE_2D,qe,Ye,ge,he,0,Ne,et,null),ge>>=1,he>>=1}}else if(lt.length>0){if(V&&xe){let ge=Oe(lt[0]);t.texStorage2D(i.TEXTURE_2D,Ve,Ye,ge.width,ge.height)}for(let ge=0,he=lt.length;ge<he;ge++)Ce=lt[ge],V?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ne,et,Ce):t.texImage2D(i.TEXTURE_2D,ge,Ye,Ne,et,Ce);A.generateMipmaps=!1}else if(V){if(xe){let ge=Oe(me);t.texStorage2D(i.TEXTURE_2D,Ve,Ye,ge.width,ge.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,et,me)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Ne,et,me);m(A)&&p(ie),Ke.__version=ae.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Y(D,A,K){if(A.image.length!==6)return;let ie=_e(D,A),ue=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let ae=n.get(ue);if(ue.version!==ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+K);let Ke=wt.getPrimaries(wt.workingColorSpace),Se=A.colorSpace===hs?null:wt.getPrimaries(A.colorSpace),Ge=A.colorSpace===hs||Ke===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let We=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,Ne=[];for(let he=0;he<6;he++)!We&&!me?Ne[he]=y(A.image[he],!0,s.maxCubemapSize):Ne[he]=me?A.image[he].image:A.image[he],Ne[he]=Qe(A,Ne[he]);let et=Ne[0],Ye=r.convert(A.format,A.colorSpace),Ce=r.convert(A.type),lt=x(A.internalFormat,Ye,Ce,A.colorSpace),V=A.isVideoTexture!==!0,xe=ae.__version===void 0||ie===!0,Te=ue.dataReady,Ve=w(A,et);pe(i.TEXTURE_CUBE_MAP,A);let ge;if(We){V&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,lt,et.width,et.height);for(let he=0;he<6;he++){ge=Ne[he].mipmaps;for(let qe=0;qe<ge.length;qe++){let ot=ge[qe];A.format!==ei?Ye!==null?V?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,0,0,ot.width,ot.height,Ye,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,lt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,0,0,ot.width,ot.height,Ye,Ce,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,lt,ot.width,ot.height,0,Ye,Ce,ot.data)}}}else{if(ge=A.mipmaps,V&&xe){ge.length>0&&Ve++;let he=Oe(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,lt,he.width,he.height)}for(let he=0;he<6;he++)if(me){V?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ne[he].width,Ne[he].height,Ye,Ce,Ne[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,lt,Ne[he].width,Ne[he].height,0,Ye,Ce,Ne[he].data);for(let qe=0;qe<ge.length;qe++){let Lt=ge[qe].image[he].image;V?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,0,0,Lt.width,Lt.height,Ye,Ce,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,lt,Lt.width,Lt.height,0,Ye,Ce,Lt.data)}}else{V?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ye,Ce,Ne[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,lt,Ye,Ce,Ne[he]);for(let qe=0;qe<ge.length;qe++){let ot=ge[qe];V?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,0,0,Ye,Ce,ot.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,lt,Ye,Ce,ot.image[he])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),ae.__version=ue.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function fe(D,A,K,ie,ue,ae){let Ke=r.convert(K.format,K.colorSpace),Se=r.convert(K.type),Ge=x(K.internalFormat,Ke,Se,K.colorSpace),We=n.get(A),me=n.get(K);if(me.__renderTarget=A,!We.__hasExternalTextures){let Ne=Math.max(1,A.width>>ae),et=Math.max(1,A.height>>ae);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Ge,Ne,et,A.depth,0,Ke,Se,null):t.texImage2D(ue,ae,Ge,Ne,et,0,Ke,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ue,me.__webglTexture,0,te(A)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ue,me.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(D,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let ie=A.depthTexture,ue=ie&&ie.isDepthTexture?ie.type:null,ae=_(A.stencilBuffer,ue),Ke=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=te(A);ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ae,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ke,i.RENDERBUFFER,D)}else{let ie=A.textures;for(let ue=0;ue<ie.length;ue++){let ae=ie[ue],Ke=r.convert(ae.format,ae.colorSpace),Se=r.convert(ae.type),Ge=x(ae.internalFormat,Ke,Se,ae.colorSpace),We=te(A);K&&ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Ge,A.width,A.height):ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,Ge,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(A.depthTexture);ie.__renderTarget=A,(!ie.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),I(A.depthTexture,0);let ue=ie.__webglTexture,ae=te(A);if(A.depthTexture.format===ho)ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(A.depthTexture.format===Po)ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function oe(D){let A=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ie=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",ue)};ie.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=ie}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ie=D.texture.mipmaps;ie&&ie.length>0?we(A.__webglFramebuffer[0],D):we(A.__webglFramebuffer,D)}else if(K){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=i.createRenderbuffer(),ye(A.__webglDepthbuffer[ie],D,!1);else{let ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ae)}}else{let ie=D.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ye(A.__webglDepthbuffer,D,!1);else{let ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(D,A,K){let ie=n.get(D);A!==void 0&&fe(ie.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&oe(D)}function U(D){let A=D.texture,K=n.get(D),ie=n.get(A);D.addEventListener("dispose",S);let ue=D.textures,ae=D.isWebGLCubeRenderTarget===!0,Ke=ue.length>1;if(Ke||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=A.version,o.memory.textures++),ae){K.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[Se]=[];for(let Ge=0;Ge<A.mipmaps.length;Ge++)K.__webglFramebuffer[Se][Ge]=i.createFramebuffer()}else K.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let Se=0;Se<A.mipmaps.length;Se++)K.__webglFramebuffer[Se]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ke)for(let Se=0,Ge=ue.length;Se<Ge;Se++){let We=n.get(ue[Se]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ce(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Se=0;Se<ue.length;Se++){let Ge=ue[Se];K.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Se]);let We=r.convert(Ge.format,Ge.colorSpace),me=r.convert(Ge.type),Ne=x(Ge.internalFormat,We,me,Ge.colorSpace,D.isXRRenderTarget===!0),et=te(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Ne,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,K.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),pe(i.TEXTURE_CUBE_MAP,A);for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ge=0;Ge<A.mipmaps.length;Ge++)fe(K.__webglFramebuffer[Se][Ge],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ge);else fe(K.__webglFramebuffer[Se],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let Se=0,Ge=ue.length;Se<Ge;Se++){let We=ue[Se],me=n.get(We),Ne=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ne=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,me.__webglTexture),pe(Ne,We),fe(K.__webglFramebuffer,D,We,i.COLOR_ATTACHMENT0+Se,Ne,0),m(We)&&p(Ne)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Se=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ie.__webglTexture),pe(Se,A),A.mipmaps&&A.mipmaps.length>0)for(let Ge=0;Ge<A.mipmaps.length;Ge++)fe(K.__webglFramebuffer[Ge],D,A,i.COLOR_ATTACHMENT0,Se,Ge);else fe(K.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,Se,0);m(A)&&p(Se),t.unbindTexture()}D.depthBuffer&&oe(D)}function le(D){let A=D.textures;for(let K=0,ie=A.length;K<ie;K++){let ue=A[K];if(m(ue)){let ae=b(D),Ke=n.get(ue).__webglTexture;t.bindTexture(ae,Ke),p(ae),t.unbindTexture()}}}let re=[],W=[];function j(D){if(D.samples>0){if(ce(D)===!1){let A=D.textures,K=D.width,ie=D.height,ue=i.COLOR_BUFFER_BIT,ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ke=n.get(D),Se=A.length>1;if(Se)for(let We=0;We<A.length;We++)t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer);let Ge=D.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let We=0;We<A.length;We++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ke.__webglColorRenderbuffer[We]);let me=n.get(A[We]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,K,ie,0,0,K,ie,ue,i.NEAREST),l===!0&&(re.length=0,W.length=0,re.push(i.COLOR_ATTACHMENT0+We),D.depthBuffer&&D.resolveDepthBuffer===!1&&(re.push(ae),W.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let We=0;We<A.length;We++){t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,Ke.__webglColorRenderbuffer[We]);let me=n.get(A[We]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function te(D){return Math.min(s.maxSamples,D.samples)}function ce(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Me(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Qe(D,A){let K=D.colorSpace,ie=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==ur&&K!==hs&&(wt.getTransfer(K)===It?(ie!==ei||ue!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}function Oe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=I,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=L,this.rebindTextures=Pe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ce}function Y2(i,e){function t(n,s=hs){let r,o=wt.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return i.BYTE;if(n===Ju)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===Bs)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Eo)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===td)return i.RGB;if(n===ei)return i.RGBA;if(n===ho)return i.DEPTH_COMPONENT;if(n===Po)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===nd)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===Ja||n===Qa||n===ja||n===el)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===qc||n===Xc||n===Kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===$c||n===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===$c)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jc||n===Qc||n===jc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===th)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uh||n===dh||n===fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uh)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ph||n===mh||n===gh||n===_h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ao?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z2=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mi({vertexShader:$2,fragmentShader:Z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends es{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Td,p={},b=t.getContextAttributes(),x=null,_=null,w=[],T=[],S=new be,E=null,M=new _n;M.viewport=new At;let v=new _n;v.viewport=new At;let P=[M,v],N=new Ec,F=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Y=w[J];return Y===void 0&&(Y=new _o,w[J]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(J){let Y=w[J];return Y===void 0&&(Y=new _o,w[J]=Y),Y.getGripSpace()},this.getHand=function(J){let Y=w[J];return Y===void 0&&(Y=new _o,w[J]=Y),Y.getHandSpace()};function I(J){let Y=T.indexOf(J.inputSource);if(Y===-1)return;let fe=w[Y];fe!==void 0&&(fe.update(J.inputSource,J.frame,c||o),fe.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",z);for(let J=0;J<w.length;J++){let Y=T[J];Y!==null&&(T[J]=null,w[J].disconnect(Y))}F=null,C=null,m.reset();for(let J in p)delete p[J];e.setRenderTarget(x),f=null,u=null,d=null,s=null,_=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ye=null,we=null;b.depth&&(we=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=b.stencil?Po:ho,ye=b.stencil?Ao:Bs);let oe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Bi(u.textureWidth,u.textureHeight,{format:ei,type:Ei,depthTexture:new Aa(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Bi(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(J){for(let Y=0;Y<J.removed.length;Y++){let fe=J.removed[Y],ye=T.indexOf(fe);ye>=0&&(T[ye]=null,w[ye].disconnect(fe))}for(let Y=0;Y<J.added.length;Y++){let fe=J.added[Y],ye=T.indexOf(fe);if(ye===-1){for(let oe=0;oe<w.length;oe++)if(oe>=T.length){T.push(fe),ye=oe;break}else if(T[oe]===null){T[oe]=fe,ye=oe;break}if(ye===-1)break}let we=w[ye];we&&we.connect(fe)}}let L=new k,O=new k;function G(J,Y,fe){L.setFromMatrixPosition(Y.matrixWorld),O.setFromMatrixPosition(fe.matrixWorld);let ye=L.distanceTo(O),we=Y.projectionMatrix.elements,oe=fe.projectionMatrix.elements,Pe=we[14]/(we[10]-1),U=we[14]/(we[10]+1),le=(we[9]+1)/we[5],re=(we[9]-1)/we[5],W=(we[8]-1)/we[0],j=(oe[8]+1)/oe[0],te=Pe*W,ce=Pe*j,Me=ye/(-W+j),Qe=Me*-W;if(Y.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Qe),J.translateZ(Me),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(Y.projectionMatrix),J.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Oe=Pe+Me,D=U+Me,A=te-Qe,K=ce+(ye-Qe),ie=le*U/D*Oe,ue=re*U/D*Oe;J.projectionMatrix.makePerspective(A,K,ie,ue,Oe,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function se(J,Y){Y===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Y.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Y=J.near,fe=J.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),N.near=v.near=M.near=Y,N.far=v.far=M.far=fe,(F!==N.near||C!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,C=N.far),N.layers.mask=J.layers.mask|6,M.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;let ye=J.parent,we=N.cameras;se(N,ye);for(let oe=0;oe<we.length;oe++)se(we[oe],ye);we.length===2?G(N,M,v):N.projectionMatrix.copy(M.projectionMatrix),pe(J,N,ye)};function pe(J,Y,fe){fe===null?J.matrix.copy(Y.matrixWorld):(J.matrix.copy(fe.matrixWorld),J.matrix.invert(),J.matrix.multiply(Y.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Y.projectionMatrix),J.projectionMatrixInverse.copy(Y.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=uo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let _e=null;function Ae(J,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ye=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,ye=!0);for(let U=0;U<fe.length;U++){let le=fe[U],re=null;if(f!==null)re=f.getViewport(le);else{let j=d.getViewSubImage(u,le);re=j.viewport,U===0&&(e.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(_))}let W=P[U];W===void 0&&(W=new _n,W.layers.enable(U),W.viewport=new At,P[U]=W),W.matrix.fromArray(le.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(le.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(re.x,re.y,re.width,re.height),U===0&&(N.matrix.copy(W.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ye===!0&&N.cameras.push(W)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let U=d.getDepthInformation(fe[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(we&&we.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let U=0;U<fe.length;U++){let le=fe[U].camera;if(le){let re=p[le];re||(re=new Pa,p[le]=re);let W=d.getCameraImage(le);re.sourceTexture=W}}}}for(let fe=0;fe<w.length;fe++){let ye=T[fe],we=w[fe];ye!==null&&we!==void 0&&we.update(ye,Y,c||o)}_e&&_e(J,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Re=new zm;Re.setAnimationLoop(Ae),this.setAnimationLoop=function(J){_e=J},this.dispose=function(){}}},wr=new $n,J2=new ct;function Q2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ld(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,_=b.envMapRotation;x&&(m.envMap.value=x,wr.copy(_),wr.x*=-1,wr.y*=-1,wr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),m.envMapRotation.value.setFromMatrix4(J2.makeRotationFromEuler(wr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let _=x.program;n.uniformBlockBinding(b,_)}function c(b,x){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));let w=x.program;n.updateUBOMapping(b,w);let T=e.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let x=d();b.__bindingPointIndex=x;let _=i.createBuffer(),w=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let x=s[b.id],_=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,S=_.length;T<S;T++){let E=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,v=E.length;M<v;M++){let P=E[M];if(f(P,T,M,w)===!0){let N=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],C=0;for(let I=0;I<F.length;I++){let B=F[I],z=y(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+C,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,x,_,w){let T=b.value,S=x+"_"+_;if(w[S]===void 0)return typeof T=="number"||typeof T=="boolean"?w[S]=T:w[S]=T.clone(),!0;{let E=w[S];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return w[S]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(b){let x=b.uniforms,_=0,w=16;for(let S=0,E=x.length;S<E;S++){let M=Array.isArray(x[S])?x[S]:[x[S]];for(let v=0,P=M.length;v<P;v++){let N=M[v],F=Array.isArray(N.value)?N.value:[N.value];for(let C=0,I=F.length;C<I;C++){let B=F[C],z=y(B),L=_%w,O=L%z.boundary,G=L+O;_+=O,G!==0&&w-G<z.storage&&(_+=w-G),N.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=z.storage}}}let T=_%w;return T>0&&(_+=w-T),b.__size=_,b.__cache={},this}function y(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Mh=class{constructor(e={}){let{canvas:t=om(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=kt;let T=0,S=0,E=null,M=-1,v=null,P=new At,N=new At,F=null,C=new st(0),I=0,B=t.width,z=t.height,L=1,O=null,G=null,se=new At(0,0,B,z),pe=new At(0,0,B,z),_e=!1,Ae=new vo,Re=!1,J=!1,Y=new ct,fe=new k,ye=new At,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Pe(){return E===null?L:1}let U=n;function le(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){let q="webgl2";if(U=le(q,R),U===null)throw le(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,W,j,te,ce,Me,Qe,Oe,D,A,K,ie,ue,ae,Ke,Se,Ge,We,me,Ne,et,Ye,Ce,lt;function V(){re=new _x(U),re.init(),Ye=new Y2(U,re),W=new hx(U,re,e,Ye),j=new X2(U,re),W.reversedDepthBuffer&&u&&j.buffers.depth.setReversed(!0),te=new xx(U),ce=new D2,Me=new K2(U,re,j,ce,W,Ye,te),Qe=new dx(_),Oe=new gx(_),D=new E_(U),Ce=new lx(U,D),A=new yx(U,D,te,Ce),K=new Mx(U,A,D,te),me=new bx(U,W,Me),Se=new ux(ce),ie=new L2(_,Qe,Oe,re,W,Ce,Se),ue=new Q2(_,ce),ae=new U2,Ke=new V2(re),We=new ax(_,Qe,Oe,j,K,f,l),Ge=new W2(_,K,W),lt=new j2(U,te,W,j),Ne=new cx(U,re,te),et=new vx(U,re,te),te.programs=ie.programs,_.capabilities=W,_.extensions=re,_.properties=ce,_.renderLists=ae,_.shadowMap=Ge,_.state=j,_.info=te}V();let xe=new Ed(_,U);this.xr=xe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(R){R!==void 0&&(L=R,this.setSize(B,z,!1))},this.getSize=function(R){return R.set(B,z)},this.setSize=function(R,q,ee=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,z=q,t.width=Math.floor(R*L),t.height=Math.floor(q*L),ee===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(B*L,z*L).floor()},this.setDrawingBufferSize=function(R,q,ee){B=R,z=q,L=ee,t.width=Math.floor(R*ee),t.height=Math.floor(q*ee),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(se)},this.setViewport=function(R,q,ee,ne){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,q,ee,ne),j.viewport(P.copy(se).multiplyScalar(L).round())},this.getScissor=function(R){return R.copy(pe)},this.setScissor=function(R,q,ee,ne){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,q,ee,ne),j.scissor(N.copy(pe).multiplyScalar(L).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(R){j.setScissorTest(_e=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ee=!0){let ne=0;if(R){let X=!1;if(E!==null){let ve=E.texture.format;X=ve===Gc||ve===Hc||ve===Vc}if(X){let ve=E.texture.type,De=ve===Ei||ve===Bs||ve===To||ve===Ao||ve===kc||ve===Oc,He=We.getClearColor(),ke=We.getClearAlpha(),je=He.r,nt=He.g,Ze=He.b;De?(g[0]=je,g[1]=nt,g[2]=Ze,g[3]=ke,U.clearBufferuiv(U.COLOR,0,g)):(y[0]=je,y[1]=nt,y[2]=Ze,y[3]=ke,U.clearBufferiv(U.COLOR,0,y))}else ne|=U.COLOR_BUFFER_BIT}q&&(ne|=U.DEPTH_BUFFER_BIT),ee&&(ne|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),We.dispose(),ae.dispose(),Ke.dispose(),ce.dispose(),Qe.dispose(),Oe.dispose(),K.dispose(),Ce.dispose(),lt.dispose(),ie.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",mn),xe.removeEventListener("sessionend",Bn),si.stop()};function Te(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=te.autoReset,q=Ge.enabled,ee=Ge.autoUpdate,ne=Ge.needsUpdate,X=Ge.type;V(),te.autoReset=R,Ge.enabled=q,Ge.autoUpdate=ee,Ge.needsUpdate=ne,Ge.type=X}function ge(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let q=R.target;q.removeEventListener("dispose",he),qe(q)}function qe(R){ot(R),ce.remove(R)}function ot(R){let q=ce.get(R).programs;q!==void 0&&(q.forEach(function(ee){ie.releaseProgram(ee)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ee,ne,X,ve){q===null&&(q=we);let De=X.isMesh&&X.matrixWorld.determinant()<0,He=$e(R,q,ee,ne,X);j.setMaterial(ne,De);let ke=ee.index,je=1;if(ne.wireframe===!0){if(ke=A.getWireframeAttribute(ee),ke===void 0)return;je=2}let nt=ee.drawRange,Ze=ee.attributes.position,pt=nt.start*je,at=(nt.start+nt.count)*je;ve!==null&&(pt=Math.max(pt,ve.start*je),at=Math.min(at,(ve.start+ve.count)*je)),ke!==null?(pt=Math.max(pt,0),at=Math.min(at,ke.count)):Ze!=null&&(pt=Math.max(pt,0),at=Math.min(at,Ze.count));let H=at-pt;if(H<0||H===1/0)return;Ce.setup(X,ne,He,ee,ke);let Z,$=Ne;if(ke!==null&&(Z=D.get(ke),$=et,$.setIndex(Z)),X.isMesh)ne.wireframe===!0?(j.setLineWidth(ne.wireframeLinewidth*Pe()),$.setMode(U.LINES)):$.setMode(U.TRIANGLES);else if(X.isLine){let de=ne.linewidth;de===void 0&&(de=1),j.setLineWidth(de*Pe()),X.isLineSegments?$.setMode(U.LINES):X.isLineLoop?$.setMode(U.LINE_LOOP):$.setMode(U.LINE_STRIP)}else X.isPoints?$.setMode(U.POINTS):X.isSprite&&$.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))$.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let de=X._multiDrawStarts,Ie=X._multiDrawCounts,Xe=X._multiDrawCount,$t=ke?D.get(ke).bytesPerElement:1,pi=ce.get(ne).currentProgram.getUniforms();for(let qn=0;qn<Xe;qn++)pi.setValue(U,"_gl_DrawID",qn),$.render(de[qn]/$t,Ie[qn])}else if(X.isInstancedMesh)$.renderInstances(pt,H,X.count);else if(ee.isInstancedBufferGeometry){let de=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ie=Math.min(ee.instanceCount,de);$.renderInstances(pt,H,Ie)}else $.render(pt,H)};function Lt(R,q,ee){R.transparent===!0&&R.side===Zt&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,gn(R,q,ee),R.side=ji,R.needsUpdate=!0,gn(R,q,ee),R.side=Zt):gn(R,q,ee)}this.compile=function(R,q,ee=null){ee===null&&(ee=R),p=Ke.get(ee),p.init(q),x.push(p),ee.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==ee&&R.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let ne=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let De=0;De<ve.length;De++){let He=ve[De];Lt(He,ee,X),ne.add(He)}else Lt(ve,ee,X),ne.add(ve)}),p=x.pop(),ne},this.compileAsync=function(R,q,ee=null){let ne=this.compile(R,q,ee);return new Promise(X=>{function ve(){if(ne.forEach(function(De){ce.get(De).currentProgram.isReady()&&ne.delete(De)}),ne.size===0){X(R);return}setTimeout(ve,10)}re.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Et=null;function Q(R){Et&&Et(R)}function mn(){si.stop()}function Bn(){si.start()}let si=new zm;si.setAnimationLoop(Q),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(R){Et=R,xe.setAnimationLoop(R),R===null?si.stop():si.start()},xe.addEventListener("sessionstart",mn),xe.addEventListener("sessionend",Bn),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(q),q=xe.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,q,E),p=Ke.get(R,x.length),p.init(q),x.push(p),Y.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ae.setFromProjectionMatrix(Y,vi,q.reversedDepth),J=this.localClippingEnabled,Re=Se.init(this.clippingPlanes,J),m=ae.get(R,b.length),m.init(),b.push(m),xe.enabled===!0&&xe.isPresenting===!0){let ve=_.xr.getDepthSensingMesh();ve!==null&&Ee(ve,q,-1/0,_.sortObjects)}Ee(R,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,G),oe=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,oe&&We.addToRenderList(m,R),this.info.render.frame++,Re===!0&&Se.beginShadows();let ee=p.state.shadowsArray;Ge.render(ee,R,q),Re===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,X=m.transmissive;if(p.setupLights(),q.isArrayCamera){let ve=q.cameras;if(X.length>0)for(let De=0,He=ve.length;De<He;De++){let ke=ve[De];Yt(ne,X,R,ke)}oe&&We.render(R);for(let De=0,He=ve.length;De<He;De++){let ke=ve[De];ws(m,R,ke,ke.viewport)}}else X.length>0&&Yt(ne,X,R,q),oe&&We.render(R),ws(m,R,q);E!==null&&S===0&&(Me.updateMultisampleRenderTarget(E),Me.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,q),Ce.resetDefaultState(),M=-1,v=null,x.pop(),x.length>0?(p=x[x.length-1],Re===!0&&Se.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ee(R,q,ee,ne){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ae.intersectsSprite(R)){ne&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Y);let De=K.update(R),He=R.material;He.visible&&m.push(R,De,He,ee,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ae.intersectsObject(R))){let De=K.update(R),He=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ye.copy(De.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(Y)),Array.isArray(He)){let ke=De.groups;for(let je=0,nt=ke.length;je<nt;je++){let Ze=ke[je],pt=He[Ze.materialIndex];pt&&pt.visible&&m.push(R,De,pt,ee,ye.z,Ze)}}else He.visible&&m.push(R,De,He,ee,ye.z,null)}}let ve=R.children;for(let De=0,He=ve.length;De<He;De++)Ee(ve[De],q,ee,ne)}function ws(R,q,ee,ne){let X=R.opaque,ve=R.transmissive,De=R.transparent;p.setupLightsView(ee),Re===!0&&Se.setGlobalState(_.clippingPlanes,ee),ne&&j.viewport(P.copy(ne)),X.length>0&&Rn(X,q,ee),ve.length>0&&Rn(ve,q,ee),De.length>0&&Rn(De,q,ee),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Yt(R,q,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Bi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Eo:Ei,minFilter:Us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let ve=p.state.transmissionRenderTarget[ne.id],De=ne.viewport||P;ve.setSize(De.z*_.transmissionResolutionScale,De.w*_.transmissionResolutionScale);let He=_.getRenderTarget(),ke=_.getActiveCubeFace(),je=_.getActiveMipmapLevel();_.setRenderTarget(ve),_.getClearColor(C),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear(),oe&&We.render(ee);let nt=_.toneMapping;_.toneMapping=cs;let Ze=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),Re===!0&&Se.setGlobalState(_.clippingPlanes,ne),Rn(R,ee,ne),Me.updateMultisampleRenderTarget(ve),Me.updateRenderTargetMipmap(ve),re.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let at=0,H=q.length;at<H;at++){let Z=q[at],$=Z.object,de=Z.geometry,Ie=Z.material,Xe=Z.group;if(Ie.side===Zt&&$.layers.test(ne.layers)){let $t=Ie.side;Ie.side=nn,Ie.needsUpdate=!0,gl($,ee,ne,de,Ie,Xe),Ie.side=$t,Ie.needsUpdate=!0,pt=!0}}pt===!0&&(Me.updateMultisampleRenderTarget(ve),Me.updateRenderTargetMipmap(ve))}_.setRenderTarget(He,ke,je),_.setClearColor(C,I),Ze!==void 0&&(ne.viewport=Ze),_.toneMapping=nt}function Rn(R,q,ee){let ne=q.isScene===!0?q.overrideMaterial:null;for(let X=0,ve=R.length;X<ve;X++){let De=R[X],He=De.object,ke=De.geometry,je=De.group,nt=De.material;nt.allowOverride===!0&&ne!==null&&(nt=ne),He.layers.test(ee.layers)&&gl(He,q,ee,ke,nt,je)}}function gl(R,q,ee,ne,X,ve){R.onBeforeRender(_,q,ee,ne,X,ve),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(_,q,ee,ne,R,ve),X.transparent===!0&&X.side===Zt&&X.forceSinglePass===!1?(X.side=nn,X.needsUpdate=!0,_.renderBufferDirect(ee,q,ne,X,R,ve),X.side=ji,X.needsUpdate=!0,_.renderBufferDirect(ee,q,ne,X,R,ve),X.side=Zt):_.renderBufferDirect(ee,q,ne,X,R,ve),R.onAfterRender(_,q,ee,ne,X,ve)}function gn(R,q,ee){q.isScene!==!0&&(q=we);let ne=ce.get(R),X=p.state.lights,ve=p.state.shadowsArray,De=X.state.version,He=ie.getParameters(R,X.state,ve,q,ee),ke=ie.getProgramCacheKey(He),je=ne.programs;ne.environment=R.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(R.isMeshStandardMaterial?Oe:Qe).get(R.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",he),je=new Map,ne.programs=je);let nt=je.get(ke);if(nt!==void 0){if(ne.currentProgram===nt&&ne.lightsStateVersion===De)return $o(R,He),nt}else He.uniforms=ie.getUniforms(R),R.onBeforeCompile(He,_),nt=ie.acquireProgram(He,ke),je.set(ke,nt),ne.uniforms=He.uniforms;let Ze=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ze.clippingPlanes=Se.uniform),$o(R,He),ne.needsLights=_l(R),ne.lightsStateVersion=De,ne.needsLights&&(Ze.ambientLightColor.value=X.state.ambient,Ze.lightProbe.value=X.state.probe,Ze.directionalLights.value=X.state.directional,Ze.directionalLightShadows.value=X.state.directionalShadow,Ze.spotLights.value=X.state.spot,Ze.spotLightShadows.value=X.state.spotShadow,Ze.rectAreaLights.value=X.state.rectArea,Ze.ltc_1.value=X.state.rectAreaLTC1,Ze.ltc_2.value=X.state.rectAreaLTC2,Ze.pointLights.value=X.state.point,Ze.pointLightShadows.value=X.state.pointShadow,Ze.hemisphereLights.value=X.state.hemi,Ze.directionalShadowMap.value=X.state.directionalShadowMap,Ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ze.spotShadowMap.value=X.state.spotShadowMap,Ze.spotLightMatrix.value=X.state.spotLightMatrix,Ze.spotLightMap.value=X.state.spotLightMap,Ze.pointShadowMap.value=X.state.pointShadowMap,Ze.pointShadowMatrix.value=X.state.pointShadowMatrix),ne.currentProgram=nt,ne.uniformsList=null,nt}function Yo(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Io.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function $o(R,q){let ee=ce.get(R);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function $e(R,q,ee,ne,X){q.isScene!==!0&&(q=we),Me.resetTextureUnits();let ve=q.fog,De=ne.isMeshStandardMaterial?q.environment:null,He=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ur,ke=(ne.isMeshStandardMaterial?Oe:Qe).get(ne.envMap||De),je=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,nt=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ze=!!ee.morphAttributes.position,pt=!!ee.morphAttributes.normal,at=!!ee.morphAttributes.color,H=cs;ne.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(H=_.toneMapping);let Z=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,$=Z!==void 0?Z.length:0,de=ce.get(ne),Ie=p.state.lights;if(Re===!0&&(J===!0||R!==v)){let Cn=R===v&&ne.id===M;Se.setState(ne,R,Cn)}let Xe=!1;ne.version===de.__version?(de.needsLights&&de.lightsStateVersion!==Ie.state.version||de.outputColorSpace!==He||X.isBatchedMesh&&de.batching===!1||!X.isBatchedMesh&&de.batching===!0||X.isBatchedMesh&&de.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&de.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&de.instancing===!1||!X.isInstancedMesh&&de.instancing===!0||X.isSkinnedMesh&&de.skinning===!1||!X.isSkinnedMesh&&de.skinning===!0||X.isInstancedMesh&&de.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&de.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&de.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&de.instancingMorph===!1&&X.morphTexture!==null||de.envMap!==ke||ne.fog===!0&&de.fog!==ve||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==Se.numPlanes||de.numIntersection!==Se.numIntersection)||de.vertexAlphas!==je||de.vertexTangents!==nt||de.morphTargets!==Ze||de.morphNormals!==pt||de.morphColors!==at||de.toneMapping!==H||de.morphTargetsCount!==$)&&(Xe=!0):(Xe=!0,de.__version=ne.version);let $t=de.currentProgram;Xe===!0&&($t=gn(ne,q,X));let pi=!1,qn=!1,Zo=!1,Gt=$t.getUniforms(),ri=de.uniforms;if(j.useProgram($t.program)&&(pi=!0,qn=!0,Zo=!0),ne.id!==M&&(M=ne.id,qn=!0),pi||v!==R){j.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Gt.setValue(U,"projectionMatrix",R.projectionMatrix),Gt.setValue(U,"viewMatrix",R.matrixWorldInverse);let Fn=Gt.map.cameraPosition;Fn!==void 0&&Fn.setValue(U,fe.setFromMatrixPosition(R.matrixWorld)),W.logarithmicDepthBuffer&&Gt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Gt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,qn=!0,Zo=!0)}if(X.isSkinnedMesh){Gt.setOptional(U,X,"bindMatrix"),Gt.setOptional(U,X,"bindMatrixInverse");let Cn=X.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Gt.setValue(U,"boneTexture",Cn.boneTexture,Me))}X.isBatchedMesh&&(Gt.setOptional(U,X,"batchingTexture"),Gt.setValue(U,"batchingTexture",X._matricesTexture,Me),Gt.setOptional(U,X,"batchingIdTexture"),Gt.setValue(U,"batchingIdTexture",X._indirectTexture,Me),Gt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Gt.setValue(U,"batchingColorTexture",X._colorsTexture,Me));let oi=ee.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&me.update(X,ee,$t),(qn||de.receiveShadow!==X.receiveShadow)&&(de.receiveShadow=X.receiveShadow,Gt.setValue(U,"receiveShadow",X.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(ri.envMap.value=ke,ri.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(ri.envMapIntensity.value=q.environmentIntensity),qn&&(Gt.setValue(U,"toneMappingExposure",_.toneMappingExposure),de.needsLights&&$h(ri,Zo),ve&&ne.fog===!0&&ue.refreshFogUniforms(ri,ve),ue.refreshMaterialUniforms(ri,ne,L,z,p.state.transmissionRenderTarget[R.id]),Io.upload(U,Yo(de),ri,Me)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Io.upload(U,Yo(de),ri,Me),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Gt.setValue(U,"center",X.center),Gt.setValue(U,"modelViewMatrix",X.modelViewMatrix),Gt.setValue(U,"normalMatrix",X.normalMatrix),Gt.setValue(U,"modelMatrix",X.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Cn=ne.uniformsGroups;for(let Fn=0,Qh=Cn.length;Fn<Qh;Fn++){let tr=Cn[Fn];lt.update(tr,$t),lt.bind(tr,$t)}}return $t}function $h(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function _l(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,q,ee){let ne=ce.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ce.get(R.texture).__webglTexture=q,ce.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let ee=ce.get(R);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0};let Zh=U.createFramebuffer();this.setRenderTarget=function(R,q=0,ee=0){E=R,T=q,S=ee;let ne=!0,X=null,ve=!1,De=!1;if(R){let ke=ce.get(R);if(ke.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(U.FRAMEBUFFER,null),ne=!1;else if(ke.__webglFramebuffer===void 0)Me.setupRenderTarget(R);else if(ke.__hasExternalTextures)Me.rebindTextures(R,ce.get(R.texture).__webglTexture,ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(ke.__boundDepthTexture!==Ze){if(Ze!==null&&ce.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(R)}}let je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(De=!0);let nt=ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(nt[q])?X=nt[q][ee]:X=nt[q],ve=!0):R.samples>0&&Me.useMultisampledRTT(R)===!1?X=ce.get(R).__webglMultisampledFramebuffer:Array.isArray(nt)?X=nt[ee]:X=nt,P.copy(R.viewport),N.copy(R.scissor),F=R.scissorTest}else P.copy(se).multiplyScalar(L).floor(),N.copy(pe).multiplyScalar(L).floor(),F=_e;if(ee!==0&&(X=Zh),j.bindFramebuffer(U.FRAMEBUFFER,X)&&ne&&j.drawBuffers(R,X),j.viewport(P),j.scissor(N),j.setScissorTest(F),ve){let ke=ce.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+q,ke.__webglTexture,ee)}else if(De){let ke=q;for(let je=0;je<R.textures.length;je++){let nt=ce.get(R.textures[je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+je,nt.__webglTexture,ee,ke)}}else if(R!==null&&ee!==0){let ke=ce.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ke.__webglTexture,ee)}M=-1},this.readRenderTargetPixels=function(R,q,ee,ne,X,ve,De,He=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke){j.bindFramebuffer(U.FRAMEBUFFER,ke);try{let je=R.textures[He],nt=je.format,Ze=je.type;if(!W.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ne&&ee>=0&&ee<=R.height-X&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+He),U.readPixels(q,ee,ne,X,Ye.convert(nt),Ye.convert(Ze),ve))}finally{let je=E!==null?ce.get(E).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,q,ee,ne,X,ve,De,He=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke)if(q>=0&&q<=R.width-ne&&ee>=0&&ee<=R.height-X){j.bindFramebuffer(U.FRAMEBUFFER,ke);let je=R.textures[He],nt=je.format,Ze=je.type;if(!W.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.bufferData(U.PIXEL_PACK_BUFFER,ve.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+He),U.readPixels(q,ee,ne,X,Ye.convert(nt),Ye.convert(Ze),0);let at=E!==null?ce.get(E).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,at);let H=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await am(U,H,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ve),U.deleteBuffer(pt),U.deleteSync(H),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ee=0){let ne=Math.pow(2,-ee),X=Math.floor(R.image.width*ne),ve=Math.floor(R.image.height*ne),De=q!==null?q.x:0,He=q!==null?q.y:0;Me.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,ee,0,0,De,He,X,ve),j.unbindTexture()};let yl=U.createFramebuffer(),Jh=U.createFramebuffer();this.copyTextureToTexture=function(R,q,ee=null,ne=null,X=0,ve=null){ve===null&&(X!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=X,X=0):ve=0);let De,He,ke,je,nt,Ze,pt,at,H,Z=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(ee!==null)De=ee.max.x-ee.min.x,He=ee.max.y-ee.min.y,ke=ee.isBox3?ee.max.z-ee.min.z:1,je=ee.min.x,nt=ee.min.y,Ze=ee.isBox3?ee.min.z:0;else{let oi=Math.pow(2,-X);De=Math.floor(Z.width*oi),He=Math.floor(Z.height*oi),R.isDataArrayTexture?ke=Z.depth:R.isData3DTexture?ke=Math.floor(Z.depth*oi):ke=1,je=0,nt=0,Ze=0}ne!==null?(pt=ne.x,at=ne.y,H=ne.z):(pt=0,at=0,H=0);let $=Ye.convert(q.format),de=Ye.convert(q.type),Ie;q.isData3DTexture?(Me.setTexture3D(q,0),Ie=U.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Me.setTexture2DArray(q,0),Ie=U.TEXTURE_2D_ARRAY):(Me.setTexture2D(q,0),Ie=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,q.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,q.unpackAlignment);let Xe=U.getParameter(U.UNPACK_ROW_LENGTH),$t=U.getParameter(U.UNPACK_IMAGE_HEIGHT),pi=U.getParameter(U.UNPACK_SKIP_PIXELS),qn=U.getParameter(U.UNPACK_SKIP_ROWS),Zo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Z.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Z.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,je),U.pixelStorei(U.UNPACK_SKIP_ROWS,nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);let Gt=R.isDataArrayTexture||R.isData3DTexture,ri=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let oi=ce.get(R),Cn=ce.get(q),Fn=ce.get(oi.__renderTarget),Qh=ce.get(Cn.__renderTarget);j.bindFramebuffer(U.READ_FRAMEBUFFER,Fn.__webglFramebuffer),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qh.__webglFramebuffer);for(let tr=0;tr<ke;tr++)Gt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ce.get(R).__webglTexture,X,Ze+tr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ce.get(q).__webglTexture,ve,H+tr)),U.blitFramebuffer(je,nt,De,He,pt,at,De,He,U.DEPTH_BUFFER_BIT,U.NEAREST);j.bindFramebuffer(U.READ_FRAMEBUFFER,null),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||ce.has(R)){let oi=ce.get(R),Cn=ce.get(q);j.bindFramebuffer(U.READ_FRAMEBUFFER,yl),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jh);for(let Fn=0;Fn<ke;Fn++)Gt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oi.__webglTexture,X,Ze+Fn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oi.__webglTexture,X),ri?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Cn.__webglTexture,ve,H+Fn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Cn.__webglTexture,ve),X!==0?U.blitFramebuffer(je,nt,De,He,pt,at,De,He,U.COLOR_BUFFER_BIT,U.NEAREST):ri?U.copyTexSubImage3D(Ie,ve,pt,at,H+Fn,je,nt,De,He):U.copyTexSubImage2D(Ie,ve,pt,at,je,nt,De,He);j.bindFramebuffer(U.READ_FRAMEBUFFER,null),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ri?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ie,ve,pt,at,H,De,He,ke,$,de,Z.data):q.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,ve,pt,at,H,De,He,ke,$,Z.data):U.texSubImage3D(Ie,ve,pt,at,H,De,He,ke,$,de,Z):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ve,pt,at,De,He,$,de,Z.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ve,pt,at,Z.width,Z.height,$,Z.data):U.texSubImage2D(U.TEXTURE_2D,ve,pt,at,De,He,$,de,Z);U.pixelStorei(U.UNPACK_ROW_LENGTH,Xe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$t),U.pixelStorei(U.UNPACK_SKIP_PIXELS,pi),U.pixelStorei(U.UNPACK_SKIP_ROWS,qn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Zo),ve===0&&q.generateMipmaps&&U.generateMipmap(Ie),j.unbindTexture()},this.initRenderTarget=function(R){ce.get(R).__webglFramebuffer===void 0&&Me.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Me.setTextureCube(R,0):R.isData3DTexture?Me.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Me.setTexture2DArray(R,0):Me.setTexture2D(R,0),j.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,j.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var qm=new ns(.98,.98),Xm={chosen:["#ffcb58","#fff1a7"],move:["#11dbba","#92fff2"],take:["#ff485d","#ffe0c7"],origin:["#8ca6ff","#bcd4ff"],land:["#6ca7ff","#c1e9ff"],hover:["#e3f6ff","#ffffff"],check:["#ff404e","#ffcfb5"],hint:["#ffe14a","#fffbd0"]};function eb(i){let[e,t]=Xm[i],n=document.createElement("canvas");n.width=n.height=192;let s=n.getContext("2d");s.translate(96,96),s.lineJoin=s.lineCap="round";let r=(d,u)=>{s.strokeStyle=d,s.lineWidth=u,s.stroke()},o=(d,u)=>{r("#061433d9",u+6),r(d,u)},a=d=>{s.beginPath(),s.arc(0,0,d,0,2*Math.PI)},l=i==="origin"||i==="land",c=i==="hover";if(s.fillStyle=e+(c?"1b":i==="origin"?"52":l?"90":i==="move"?"63":"9e"),s.fillRect(-96,-96,192,192),i==="move")a(29),s.fillStyle="#04293b",s.fill(),r(t,5),a(18),s.fillStyle=t,s.fill();else if(l||c)s.beginPath(),s.roundRect(-89,-89,178,178,10),i==="origin"&&s.setLineDash([14,13]),o(t,c?4:8);else{for(let d=0;d<4;d++)s.beginPath(),s.moveTo(-88,-48),s.lineTo(-88,-88),s.lineTo(-48,-88),o(t,9),i!=="chosen"&&(s.beginPath(),s.moveTo(-23,-87),s.lineTo(0,-63),s.lineTo(23,-87),s.closePath(),s.fillStyle=e,s.fill(),r("#fff7d6",4)),s.rotate(Math.PI/2);i==="chosen"&&(a(75),o("#ffe59b",5))}let h=new Zn(n);return h.colorSpace=kt,new Mt({map:h,transparent:!0,depthWrite:!1,fog:!1})}function Km(i,e){let t=new vt;i.add(t);let n=Object.fromEntries(Object.keys(Xm).map(l=>[l,eb(l)])),s=[],r=new Map;function o(l,c,h){if(!r.has(l)){let u=document.createElement("canvas");u.width=u.height=64;let f=u.getContext("2d");f.font="bold 52px Segoe UI",f.textAlign="center",f.textBaseline="middle",f.fillStyle="#ffdf9f",f.fillText(l,32,29);let g=new Zn(u);g.colorSpace=kt,r.set(l,new ci({map:g,depthWrite:!1,transparent:!0,fog:!1}))}let d=new Si(r.get(l));d.position.set(c,-.023,h),d.scale.setScalar(.244),t.add(d)}for(let l=0;l<8;l++)for(let c of[-1,1])o("ABCDEFGH"[l],l-3.5,c*4.135),o(String(l+1),c*4.135,3.5-l);let a=new tt(qm,n.hover);return a.rotation.x=-Math.PI/2,a.visible=!1,a.renderOrder=4,t.add(a),{layer:t,hover(l){a.visible=!!l,l&&(a.position.copy(e[l].position).y=.018)},mark(l,c,h,d,u){let f=new Map;h&&(f.set(h.from,"origin"),f.set(h.to,"land"));for(let y of c)f.set(y.to,y.captured?"take":"move");u&&(f.set(u.from,"hint"),f.set(u.to,"hint")),l&&f.set(l,"chosen"),d&&f.set(d,"check");let g=0;for(let[y,m]of f){if(!s[g]){let b=new tt(qm,n[m]);b.rotation.x=-Math.PI/2,b.renderOrder=1,t.add(b),s.push(b)}let p=s[g++];p.visible=!0,p.material=n[m],p.position.copy(e[y].position).y=.007}for(;g<s.length;)s[g++].visible=!1;a.visible=!1}}}Fe();Be();Fe();Be();var Pd=new Map,Rd=new jn({vertexColors:!0,roughness:.54,metalness:.24,flatShading:!0});function us(i,e){if(!Pd.has(e)){let t=[],n=[],s=new k;for(let o of i.children){if(!o.isMesh)continue;o.updateMatrix();let{index:a,attributes:{position:l}}=o.geometry;for(let c=0;c<(a||l).count;c++){s.fromBufferAttribute(l,a?a.getX(c):c).applyMatrix4(o.matrix),t.push(s.x,s.y,s.z);let h=o.material.color;n.push(h.r,h.g,h.b)}}let r=new Rt;r.setAttribute("position",new bt(t,3)),r.setAttribute("color",new bt(n,3)),r.computeVertexNormals(),Pd.set(e,r)}i.remove(...i.children.filter(t=>t.isMesh)),i.add(new tt(Pd.get(e),Rd))}function tb(){let i=document.createElement("canvas");i.width=i.height=1536;let e=i.getContext("2d");e.translate(768,768);let t="#746044",n=e.createRadialGradient(0,0,180,0,0,755);for(let[a,l]of[[0,"#050c20"],[.34,"#081023"],[.47,"#152741"],[.65,"#18243c"],[.94,"#0d172a"],[1,"#070e1d"]])n.addColorStop(a,l);e.fillStyle=n,e.fillRect(-768,-768,1536,1536);function s(a,l,c){e.strokeStyle=l,e.lineWidth=c,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke()}for(let a=0;a<8;a++){let l=322+a*54,c=a%2?48:64;s(l,"#060f20",4),s(l+3,"#40516b",1.25),e.save(),a%2&&e.rotate(.034);for(let h=0;h<c;h++)e.rotate(Math.PI*2/c),e.fillStyle="#0a1227",e.fillRect(l,0,54,3),e.fillStyle="#3d4d63",e.fillRect(l,3,54,1);e.restore()}for(let a of[378,466,475,521,530,645,656])s(a,"#060c1c",8),s(a,t,2),s(a+3,"#374759",1);for(let a=0;a<64;a++){e.rotate(Math.PI/32);let l=a%8===0;if(e.strokeStyle=l?"#a9875c":"#5f5343",e.lineWidth=2,e.beginPath(),e.moveTo(l?436:478,0),e.lineTo(498,19),e.lineTo(l?569:518,0),e.lineTo(498,-19),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(485,0),e.lineTo(498,6),e.lineTo(511,0),e.lineTo(498,-6),e.closePath(),e.fillStyle=l?"#cfb37b":a%4?"#486282":"#76acbf",e.fill(),a%4===0){let c=e.createRadialGradient(680,0,0,680,0,105);c.addColorStop(0,"#ed914b77"),c.addColorStop(.42,"#ff81283a"),c.addColorStop(1,"#ff9e4a00"),e.fillStyle=c,e.fillRect(565,-110,220,220)}}let r=new Zn(i);r.colorSpace=kt,r.anisotropy=2;let o=new tt(new wi(10.55,96),new Mt({map:r,fog:!1}));return o.rotation.x=-Math.PI/2,o.position.y=-1.46,o}function Ym(i,e){let r=new vt,o=new vt;i.add(r,o,tb());for(let a=0;a<32;a++){let u=function(f,g,y,m,p,b,x,_=0){let w=e(f===16759892?o:r,f,c*g+h*_,y,h*g-c*_,m,p,b,x);return w.rotation.y=l,w},l=(a+1)*Math.PI/16,c=Math.sin(l),h=Math.cos(l),d=a%4===0?1.46:.24;u(2109e3,10,-3.18,2.12,5,.74),u(1055540,10,-.69,2.14,.19,.88),u(10451015,9.55,-.77,2.02,.046,.065);for(let f=-2;f<=2;f++)u(2109e3,10,-.51,.23,.32,.67,void 0,f*.4);if(a%2){u(1055540,9.46,-.63,.62,1.53,.53,1);for(let f of[-.24,-1.2])u(10451015,9.46,f,.69,.075,.69,1);u(1055540,9.46,.025,.46,.42,.46,1),u(10451015,9.46,.24,.39,.12,.39,1),u(16759892,9.46,.48,.19,.42,.19,.1);continue}u(2109e3,10,d-4,1.58,8,1.58,1);for(let f of[0,-.28,-2.1])u(1055540,10,d+f,1.83,.15,1.83,1);u(10451015,10,d-.15,1.78,.05,1.78,1),u(1055540,10,d+.96,2,1.92,2,.095);for(let f of[.12,.67,1.34,1.94]){let g=2.13-.97*f;u(10451015,10,d+f,g,.052,g,1)}for(let f of[-1,1])u(10451015,9.49,d-1.13,.055,1.47,.055,void 0,.57*f);u(10451015,10,d+2.1,.065,.85,.065),u(h>0?2714524:7422849,10,d+2.34,.67,.28,.04,void 0,.34);for(let f of[-.29,0,.29])for(let g of[-.94,-2.83])u(1055540,9.26,d+g,.2,.66,.12,void 0,f),u(16759892,9.18,d+g,.087,.42,.05,void 0,f),u(10451015,9.16,d+g-.25,.15,.032,.05,void 0,f)}us(r,"castle"),us(o,"lights"),o.children[0].material=new Mt({color:16762477}),i.fog=new fr(3229283,.026),Rd.fog=!1,r.children[0].material=Rd.clone(),r.children[0].material.fog=!0}function wh(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Zn(n);return s.colorSpace=kt,s.anisotropy=4,s}var Cd=4431;function Ai(){return Cd=Cd*16807%2147483647,Cd/2147483647}function nb(i,e,t){let n=i.createLinearGradient(0,0,0,t);for(let[r,o]of[[0,"#05091d"],[.33,"#122546"],[.49,"#597ca4"],[.55,"#ffb691"],[.73,"#263756"],[1,"#0c1324"]])n.addColorStop(r,o);i.fillStyle=n,i.fillRect(0,0,e,t);for(let r=0;r<3500;r++)i.fillStyle="rgba(208,233,255,"+Ai()+")",i.fillRect(Ai()*e,Ai()*t*.47,Ai()*2,1);for(let r=0;r<4;r++){i.fillStyle=["#536883","#374e6d","#1b324e","#11233d"][r],i.beginPath(),i.moveTo(0,t);for(let o=0;o<=e;o+=2){let a=o*Math.PI*2/e;i.lineTo(o,485+36*r+37*Math.cos(a*16+r)+19*Math.sin(a*37+r*7)+9*Math.sin(a*92)+Ai()*6)}i.lineTo(e,t),i.fill()}let s=i.createLinearGradient(0,440,0,650);s.addColorStop(0,"#9cc7ff00"),s.addColorStop(.57,"#91b8dd77"),s.addColorStop(1,"#101a32"),i.fillStyle=s,i.fillRect(0,440,e,t)}function ib(i,e){let t=i.createRadialGradient(e/2,e/2,60,e/2,e/2,e*.48);t.addColorStop(0,"#505976"),t.addColorStop(.39,"#303951"),t.addColorStop(1,"#111426"),i.fillStyle=t,i.fillRect(0,0,e,e),i.translate(e/2,e/2);let n=(s,r,o)=>{i.lineWidth=o,i.strokeStyle=r,i.beginPath(),i.arc(0,0,s,0,Math.PI*2),i.stroke()};for(let s=0;s<9;s++){let r=143+116*s;n(r,"#080a19",4),n(r+2,"#8294b0",1),i.save();let o=10+s*6;for(let a=0;a<o;a++)i.rotate(2*Math.PI/o),i.fillStyle="#05091b",i.fillRect(r,0,116,2),i.fillStyle="#8392a3",i.fillRect(r,2,116,.7);i.restore()}for(let s of[101,143,378,390,465,476,739,870])n(s,"#141426",11),n(s,"#bd925e",4),n(s-2,"#e3ce9c",1);for(let s=0;s<72;s++)i.rotate(Math.PI/36),i.strokeStyle="#c4985d",i.lineWidth=2,i.beginPath(),i.moveTo(397,0),i.lineTo(427,15),i.lineTo(458,0),i.lineTo(427,-15),i.closePath(),i.stroke(),i.fillStyle=s%3?"#907b67":"#bbe7fd",i.fillRect(415,-2,24,4),s%9===0&&(i.beginPath(),i.moveTo(27,0),i.lineTo(127,20),i.lineTo(315,0),i.lineTo(127,-20),i.closePath(),i.stroke());for(let s=0;s<27e3;s++)i.fillStyle=Ai()>.47?"#d9daf61c":"#04051627",i.fillRect((Ai()-.5)*e,(Ai()-.5)*e,1+Ai()*5,Ai()*3)}function $m(i){let e=wh(256,256,(t,n)=>{let s=t.createLinearGradient(0,0,n,n);for(let[r,o]of[[0,"#eff5ff"],[.38,"#ffffff"],[1,"#e6e9f1"]])s.addColorStop(r,o);t.fillStyle=s,t.fillRect(0,0,n,n),t.lineWidth=1;for(let r=0;r<52;r++){t.strokeStyle=r%3?"#54617d0a":"#ffffff55",t.beginPath();for(let o=0;o<=n;o+=2){let a=27*Math.sin(.015*o+r*.027)+6*Math.sin(.043*o+r*.06)+o*.43-131+r*8;t.lineTo(o,a+Ai()*2)}t.stroke()}t.lineWidth=3,t.strokeStyle="#35415a66",t.strokeRect(1,1,n-2,n-2),t.lineWidth=1,t.strokeStyle="#ffffffee",t.strokeRect(4,4,n-8,n-8)});for(let t of new Set(Object.values(i).map(n=>n.base)))t.map=e,t.metalness=.27,t.roughness=.33}function sb(){let i=new vt,e=new tt(new wi(7.3,80),new jn({map:wh(1536,1536,ib),metalness:.26,roughness:.45}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0;let t=new tt(new dn(15,15,22,96,1,!0),new Mt({side:nn,map:wh(4096,1024,nb),fog:!1}));t.position.y=1.65,i.add(e,t);let n=new vt,s=new vt,r=2503761,o=11304266,a=1317940,l=new dn(1,1,1,10),c=new On,h=new Ra(1,1,8),d=wh(96,96,y=>{let m=y.createRadialGradient(48,48,1,48,48,48);m.addColorStop(0,"#ffecb3"),m.addColorStop(.14,"#ffb338aa"),m.addColorStop(.48,"#ff550035"),m.addColorStop(1,"#ff620000"),y.fillStyle=m,y.fillRect(0,0,96,96)}),u=new ci({map:d,blending:Dn,depthWrite:!1}),f=[];for(let y=0;y<20;y++){let x=function(w,T,S,E,M,v,P,N=0,F=n){let C=new tt(w,{color:new st(P)});return C.position.set(p*T+b*N,S,b*T-p*N),C.scale.set(E,M,v),C.rotation.y=m,F.add(C),C},m=y*Math.PI/10,p=Math.sin(m),b=Math.cos(m);x(c,6.6,-.13,2.18,.52,.37,r),x(c,6.6,.15,2.18,.074,.45,o),x(l,6.6,1.97,.18,4,.18,r);for(let w of[.22,.56,2.82,3.42])x(l,6.6,w,.29,.24,.29,a),x(l,6.6,w+.13,.3,.038,.3,o);for(let w of[-1,1])x(c,6.59,3,.19,1.8,.28,a,w*.54).rotation.z=-w*.72,x(c,6.43,3.03,.035,1.8,.03,o,w*.54).rotation.z=-w*.72;if(x(c,6.6,4,2.15,.69,.41,r),x(c,6.4,3.61,2.14,.031,.048,o),y%2===0){let w=y%4===0?1525096:4792664;x(c,6.33,2.59,.67,1.87,.03,w);for(let T of[-1,1])x(c,6.3,2.59,.019,1.85,.032,o,T*.272);x(c,6.33,1.658,.472,.472,.03,w).rotation.z=.785,x(c,6.3,1.68,.37,.37,.026,o).rotation.z=.785,x(c,6.278,1.68,.323,.323,.026,w).rotation.z=.785,x(c,6.25,2.21,.36,.054,.036,o);for(let T of[-1,1])x(c,6.25,2.34,.056,.28,.034,o,.145*T).rotation.z=-.41*T;x(c,6.25,2.38,.158,.158,.034,15253369).rotation.z=.785}x(l,5.95,.37,.13,.74,.13,a),x(l,5.95,.72,.223,.08,.223,o);for(let w=-1;w<=1;w++)x(h,5.95,.904,.075,.32-.085*Math.abs(w),.085,16768653,w*.075,s);let _=new Si(u);_.position.set(p*5.87,.94,b*5.87),f.push(_),i.add(_)}us(n,"duel-colonnade"),us(s,"duel-fire"),s.children[0].material=new Mt({color:16768664}),i.add(n,s);let g=new vt;return g.add(n,s,...f,t,e),i.add(g),{group:i,lamps:f,scenery:g}}function Zm(i,e,t){let n,s=new as(16766644,1.65);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-2.8,right:2.8,top:2.8,bottom:-2.8,near:.5,far:13}),s.shadow.normalBias=.009,s.shadow.bias=-32e-5,s.shadow.radius=2,e.shadowMap.type=Ya;let r=i.fog,o=new fr(4219282,.105),a=i.children.find(d=>d.isHemisphereLight),l=i.children.filter(d=>d.isDirectionalLight);function c(){n||(n=sb(),n.active=n.group.visible=!1,n.group.add(s,s.target),s.position.set(-2,4.5,2.7),i.add(n.group))}function h(d,u,f,g,y){if(d&&!n&&c(),!n)return;if(n.active!==!!d){n.active=n.group.visible=!!d,e.shadowMap.enabled=!!d&&y!=="low";for(let b of t)b.visible=!d;i.fog=d?o:r,a.intensity=d?1.02:1.7;for(let b of l)b.intensity=d?.85:2.4}if(!d)return;let m=Math.hypot(g.position.x-d.x,g.position.z-d.z),p=Math.max(1,1.18/g.aspect,m/5.24);n.scenery.scale.set(p,1,p),n.group.position.copy(d),n.group.position.y=0,n.group.rotation.y=f,n.lamps.forEach((b,x)=>{b.visible=y!=="low"||x%2===0,b.scale.setScalar(1.37+.09*Math.sin(.013*u+x*6.7))})}return h.prepare=c,h}Fe();Be();var ti={p:"Pawn",n:"Knight",r:"Rook",b:"Bishop",q:"Queen",k:"King"},ds=i=>i==="w"?"White":"Black",rb={p:'<path d="M14 34c.3-7 5-7 5-12-3-2-4.5-5-4.5-8.3a8.5 8.5 0 1 1 17 0c0 3.3-1.5 6.3-4.5 8.3 0 5 4.7 5 5 12Z"/><path d="M11 35q12-3 24 0l2 6H9Z"/><path class="cut" d="M18 23h10"/>',r:'<path d="M9 6h6v6h5V6h6v6h5V6h6v12l-5 4 1 11 4 3v5H9v-5l4-3 1-11-5-4Z"/><path class="cut" d="M10 18h26M14 22h18M13 33h20M10 37h26"/>',n:'<path d="M11 36c1-8 12-9 12-19-2 4-6 4-7 7l-5 3-5-5 7-10 6-3 1-6 6 5c10 2 14 13 10 28Z"/><path d="M10 35h26l2 6H8Z"/><path class="cut" d="M26 11c6 5 8 12 6 20M9 23l1-1"/><circle class="eye" cx="17" cy="15" r="1.9"/>',b:'<circle cx="23" cy="6" r="3"/><path d="M23 8q-19 13-8 21l-2 4h20l-2-4q11-8-8-21Z"/><path class="cut" d="M16 28h14M28 13l-6 9"/><path d="M14 33q-1 4-8 4l1 4q11 1 16-3 5 4 16 3l1-4q-7 0-8-4Z"/>',q:'<path d="m6 15 9 8-1-12 6 9 3-13 3 13 6-9-1 12 9-8-6 16 2 4 2 6H8l2-6 2-4Z"/><path class="cut" d="M11 29q12-4 24 0M12 33q11-3 22 0M10 37q13-3 26 0"/>'+[[6,14],[14,10],[23,6],[32,10],[40,14]].map(([i,e])=>'<circle cx="'+i+'" cy="'+e+'" r="2.5"/>').join(""),k:'<path d="M21 3h4v4h4v3h-4v6h-4v-6h-4V7h4Z"/><path d="M12 30C-2 16 13 9 20 20q-1-5 3-7 4 2 3 7 7-11 15 0 1 5-7 10l1 5 2 6H9l2-6Z"/><path class="cut" d="M20 20l3 6 3-6M12 30q11-4 22 0M11 35q12-4 24 0"/>'},Vi=i=>'<svg class="man '+i[0]+'" viewBox="0 0 46 46" aria-hidden="true">'+rb[i[1]]+"</svg>",ob={flag:'<path d="M5 21V4m0 1c6-5 8 4 15-1v10c-7 5-9-4-15 1"/>',draw:'<path d="M4 8h16M4 16h16"/>',flip:'<path d="M4 10a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6"/>',expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',contract:'<path d="M10 4v6H4m16 0h-6V4m0 16v-6h6M4 14h6v6"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M3 6h.5M3 12h.5M3 18h.5"/>',home:'<path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10"/>',undo:'<path d="M9 5 4 10l5 5M4 10h10a6 6 0 0 1 0 12h-3"/>',hint:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3Z"/>',more:'<path stroke-width="3" d="M5 12h.1M12 12h.1M19 12h.1"/>',board:'<path d="M3 3h18v18H3Z"/><path fill="currentColor" stroke="none" d="M3 3h9v9H3zm9 9h9v9h-9Z"/>'},zi=i=>'<svg class="lineIcon" aria-hidden="true" viewBox="0 0 24 24">'+ob[i]+"</svg>",Jm="abcdefgh",Id=i=>Jm[i%8]+(8-Math.floor(i/8)),Ld=i=>(8-Number(i[1]))*8+Jm.indexOf(i[0]),ab=matchMedia("(prefers-reduced-motion: reduce)");function Qm(i,{choose:e,canMove:t,hover:n,redraw:s,modal:r,undo:o,hint:a}){let l=document.querySelector("#turn"),c=document.createElement("div");c.id="classicBoard",c.setAttribute("role","group"),c.setAttribute("aria-label","Classic chessboard. Use arrows to navigate and Enter to select.");let h,d=!1,u=!1,f="",g="e2",y,m={};for(let L=0;L<64;L++){let O=Id(L),G=document.createElement("button");G.dataset.sq=O,G.className="cell "+((L+Math.floor(L/8))%2?"slate":"ivory"),G.tabIndex=O===g?0:-1,m[O]=G,c.append(G)}function p(L){m[g].tabIndex=-1,g=L,m[L].tabIndex=0}let b=null,x=!1,_="";c.onpointerdown=L=>{if(!L.isPrimary||L.button!==0)return;x=!1;let O=L.target.dataset.sq;!O||!t()||h.game.get(O)?.color!==h.game.turn()||(b={sq:O,x:L.clientX,y:L.clientY,id:L.pointerId,btn:m[O]},b.btn.setPointerCapture(L.pointerId))};function w(L){return document.elementFromPoint(L.clientX,L.clientY)?.dataset.sq||""}c.onpointermove=L=>{if(!b||b.id!==L.pointerId||!t())return;let O=L.clientX-b.x,G=L.clientY-b.y;if(!x&&Math.hypot(O,G)<6)return;x||(x=!0,p(b.sq),h.selected!==b.sq&&e(b.sq),b.btn.classList.add("dragging"));let se=b.btn.firstElementChild;se&&(se.style.transform="translate("+O+"px,"+G+"px)"),n(w(L))};function T(L){if(!b||b.id!==L.pointerId)return;let{btn:O}=b;if(b=null,O.classList.remove("dragging"),O.firstElementChild&&(O.firstElementChild.style.transform=""),!x||(n(""),L.type!=="pointerup"||!t()))return;let G=w(L);G&&h.options.some(se=>se.to===G)&&(_=G,e(G),_="")}c.onpointerup=c.onpointercancel=c.onlostpointercapture=T,c.onclick=L=>{if(x&&L.detail){x=!1;return}let O=L.target.closest("[data-sq]")?.dataset.sq;!O||!t()||(p(O),e(O))},c.onkeydown=L=>{let O=L.target.dataset.sq;if(!O||!h)return;if(L.key==="Escape"&&h.selected&&t()){e(h.selected);return}let G={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[L.key];if(!G)return;L.preventDefault();let se=Ld(O),pe=se+(d?-G:G);pe<0||pe>63||Math.abs(G)===1&&se>>3!==pe>>3||(p(Id(pe)),m[g].focus())};let S=L=>{L.pointerType!=="touch"&&L.target.dataset.sq&&n(L.target.dataset.sq)};c.onpointerover=S,c.onfocusin=L=>{L.target.matches(":focus-visible")&&S(L)},c.onfocusout=c.onpointerleave=()=>n("");function E(L){f&&m[f]?.classList.remove("linked"),f=L,f&&m[f]?.classList.add("linked"),M()}function M(){if(!h)return;let{game:L,selected:O,options:G,result:se,mode:pe}=h,_e=i.querySelector("#boardHint");if(!_e)return;let Ae=f||O,Re=Ae&&L.get(Ae),J=new Set(G.map(fe=>fe.to)),Y=h.goal||"Play on either board";se?Y=h.verdict||L.isCheckmate()?h.verdict||"Checkmate":se.replace("Frost","White").replace("Eclipse","Black"):pe==="pc"&&L.turn()==="b"?Y="Computer thinking\u2026":J.has(f)?Y=(G.find(fe=>fe.to===f).captured?"Capture":"Move to")+" "+f.toUpperCase()+(Re?" \xB7 "+ti[Re.type]:""):Re?Y=ds(Re.color)+" "+ti[Re.type]+" \xB7 "+Ae.toUpperCase():O&&L.get(O)?Y=ti[L.get(O).type]+" \xB7 "+O.toUpperCase():h.checked?Y="Check \xB7 Protect your king":h.hint?Y="Hint \xB7 "+ti[L.get(h.hint.from).type]+" "+h.hint.from.toUpperCase()+" \u2192 "+h.hint.to.toUpperCase():h.previous&&!h.goal&&(Y="Last move   "+h.previous.from.toUpperCase()+" \u2192 "+h.previous.to.toUpperCase()),_e.classList.toggle("inspecting",!!(Re||O||h.checked)),_e.textContent!==Y&&(_e.textContent=Y)}function v(L){h=L;let{game:O,previous:G,selected:se,options:pe,checked:_e,hint:Ae}=L,Re=new Map(pe.map(J=>[J.to,J]));for(let[J,Y]of Object.entries(m)){let fe=O.get(J),ye=fe?fe.color+fe.type:"",we=Re.get(J),oe=_e===J?"check":se===J?"chosen":Ae&&(Ae.to===J||Ae.from===J)?"hint":we?we.captured?"take":"go":J===G?.to||J===G?.from?"last":"";Y.dataset.mark!==oe&&(Y.dataset.mark=oe);let Pe=J.toUpperCase()+(fe?" \xB7 "+ds(fe.color)+" "+ti[fe.type]:"")+(we?we.captured?" \xB7 Capture":" \xB7 Legal move":"")+(_e===J?" \xB7 Check":"");Y.title!==Pe&&(Y.title=Pe,Y.setAttribute("aria-label",Pe)),Y.ariaPressed!==String(se===J)&&Y.setAttribute("aria-pressed",String(se===J)),Y.dataset.code!==ye&&(Y.dataset.code=ye,Y.innerHTML=ye?Vi(ye):"")}if(G&&y!==G&&G.to!==_&&!ab.matches){let J=(Y,fe)=>{let ye=(Ld(Y)%8-Ld(fe)%8)*(d?-100:100),we=(Number(fe[1])-Number(Y[1]))*(d?-100:100),oe=m[fe].firstElementChild;oe&&oe.animate([{transform:"translate("+ye+"%,"+we+"%)"},{transform:"translate(0,0)"}],{duration:225,easing:"cubic-bezier(.16,.6,.32,1)"})};J(G.from,G.to),G.isKingsideCastle()&&J("h"+G.to[1],"f"+G.to[1]),G.isQueensideCastle()&&J("a"+G.to[1],"d"+G.to[1])}y=G,M()}function P(){for(let L=0;L<64;L++){let O=Id(d?63-L:L),G=m[O];G.style.order=L,G.dataset.rank=L%8===0?O[1]:"",G.dataset.file=L>=56?O[0]:""}i.classList.toggle("black-near",d)}function N(){document.body.classList.toggle("classic-main",u);let L=i.querySelector("#swapBoard"),O=u?"Return to 3D board":"Play on the flat board";L.title=O,L.setAttribute("aria-label",O),L.setAttribute("aria-pressed",String(u)),L.innerHTML=zi(u?"contract":"expand")+(u?"3D view":""),s()}function F(){let L=h.game.history(),O="";for(let se=0;se<L.length;se+=2)O+="<div><span>"+(1+se/2)+".</span><strong>"+L[se]+"</strong><strong>"+(L[se+1]||"\u2026")+"</strong></div>";r.innerHTML='<div class="rail"><h2>Move list</h2><button>Close</button></div><div class="moves">'+(O||"<p>Choose a piece on either board, then choose a marked square.</p>")+'</div><div class="key"><span>Selected</span><span>Move</span><span>Capture</span><span>Last move</span></div>',r.querySelector("button").onclick=()=>r.close(),r.showModal();let G=r.querySelector(".moves");G.scrollTop=G.scrollHeight}function C(L){i.querySelector(".matchActions").classList.toggle("more",L),i.querySelector("#moreActions").setAttribute("aria-expanded",String(L))}function I(L){let{game:O,mode:G,level:se,result:pe,history:_e}=L,Ae=O.turn(),Re=pe.replace("Frost","White").replace("Eclipse","Black")||L.goal||ds(Ae)+(O.inCheck()?" in check":" to move"),J=L.label||(G==="pc"?"Bot \xB7 "+se:"Two players");l.dataset.team=L.winner||Ae,l.innerHTML=Vi((L.winner||Ae)+"k")+"<div><small>"+J+"</small><h1>"+Re+"</h1></div>",i.querySelector("#classicDock")||(i.innerHTML='<div class="boardTools"><h2>'+zi("board")+'Classic board</h2><button id="flipBoard" aria-label="Flip classic board" title="Flip classic board">'+zi("flip")+'</button><button id="swapBoard"></button></div><div id="classicDock"><div id="teamB" class="player"></div><div id="teamW" class="player"></div></div><output id="boardHint" aria-live="polite"></output><div class="matchActions"><button id="undoMove" class="help" title="Take back your last move">'+zi("undo")+'<em>Undo</em></button><button id="hintMove" class="help" title="Show a good move">'+zi("hint")+'<em>Hint</em></button><button id="moveLog" class="extra" aria-label="Moves" title="Moves">'+zi("list")+'<em>Moves</em></button><button id="drawOffer" class="extra">'+zi("draw")+'<em>Draw</em></button><button id="resign" class="extra">'+zi("flag")+'Resign</button><button id="showResult" class="primary" hidden>Result</button><button id="moreActions" aria-label="More actions" title="More actions" aria-expanded="false">'+zi("more")+'</button><button data-mode="" aria-label="Main menu" title="Main menu">'+zi("home")+'</button></div><div id="outcome" role="status"></div>',i.querySelector("#classicDock").append(c),i.querySelector("#flipBoard").onclick=()=>{d=!d,P()},i.querySelector("#swapBoard").onclick=()=>{u=!u,N()},i.querySelector("#moveLog").onclick=F,i.querySelector("#undoMove").onclick=o,i.querySelector("#hintMove").onclick=a,i.querySelector("#moreActions").onclick=ye=>C(!ye.currentTarget.parentElement.classList.contains("more")),P(),N());let Y={w:[],b:[]};for(let ye of _e)ye.captured&&Y[ye.color].push(ye.captured);for(let ye of["b","w"]){let we=i.querySelector(ye==="b"?"#teamB":"#teamW");we.classList.toggle("active",ye===Ae&&!pe),we.innerHTML='<div class="teamDot"></div>'+ds(ye)+'<span class="faction">'+(ye==="w"?"Frost":"Eclipse")+'</span><div class="pieces" aria-label="Captured '+(Y[ye].map(oe=>ti[oe]).join(", ")||"none")+'">'+Y[ye].map(oe=>Vi((ye==="w"?"b":"w")+oe)).join("")+'</div><strong id="time'+ye+'">\u221E</strong>'}i.querySelector("#outcome").replaceChildren();let fe=G==="pc"&&!pe;i.querySelector(".matchActions").classList.toggle("assist",fe),fe||C(!1),i.querySelector("#undoMove").disabled=!L.canUndo,v(L)}function B(L){b&&T({pointerId:b.id}),h=null,y=null,u=!1,d=L==="b",E(""),p(d?"e7":"e2"),document.body.classList.remove("classic-main"),P(),i.querySelector("#classicDock")&&(N(),C(!1))}function z(L){y=L}return{mount:I,update:v,inspect:E,reset:B,settle:z,get large(){return u}}}Fe();Be();var lb={win:'<path d="M-31-14-15-4 0-25 15-4 31-14 22 14H-22Z M-22 18H22V23H-22Z"/><path fill="#5d381c" d="M0-10 5 0 0 10-5 0Z"/>',loss:'<path d="M-31-14-15-4-3-21-8-1-3 3-11 14H-22ZM3-21 15-4 31-14 22 14H-4L4 2-1-3ZM-22 18H-10L-14 23H-22ZM-4 18H22V23H-8Z"/>',draw:'<path d="M-22-12H22V-5H-22ZM-22 5H22V12H-22Z"/>',resign:'<path d="M-17-23H-13V25H-17ZM-10-18C2-27 11-9 24-20V5C10 16 1-2-10 6Z"/>'};function cb(i){let e='<path fill="none" stroke="currentColor" stroke-width="1.4" d="M-16 47Q-68 34-57-16"/>'+Array.from({length:6},(t,n)=>'<path transform="rotate('+-n*14+' -6 -2)" d="M-57-12Q-67-16-61-30Q-54-21-57-12M-56-7Q-56-19-45-22Q-46-12-56-7"/>').join("");return`<svg class="crest" viewBox="-120 -62 240 124" aria-hidden="true">
 <defs><linearGradient id="enamel" x2="0" y2="1"><stop stop-color="#fffced"/><stop offset=".6" stop-color="currentColor"/><stop offset="1" stop-color="var(--shade)"/></linearGradient></defs>
 <g fill="url(#enamel)">${e}<g transform="scale(-1 1)">${e}</g>
 <path d="M0-58 4-51 0-44-4-51ZM-89-3l3 6 6 3-6 2-3 7-2-7-7-2 7-3ZM89-3l3 6 6 3-6 2-3 7-2-7-7-2 7-3Z"/>
 <circle r="40" stroke="currentColor" stroke-opacity=".65" fill="#0c162a"/><circle r="36" stroke="currentColor" stroke-opacity=".3" fill="none"/>
 ${lb[i]}</g></svg>`}function jm(i,{resign:e,draw:t,again:n,menu:s}){let r=document.createElement("dialog");r.id="verdict",r.setAttribute("aria-labelledby","verdictTitle");let o=document.createElement("div");o.id="matchToast",o.setAttribute("role","status"),document.body.append(r,o);let a,l="",c=!1,h,d=x=>i.querySelector("#"+x);function u(x){clearTimeout(a),o.textContent=x,a=setTimeout(()=>o.textContent="",3200)}function f(){r.close(),l="",c=!1,h=null,o.textContent=""}function g(x,_){r.dataset.tone=x,r.innerHTML=cb(x)+_,r.open||r.showModal()}function y(x){if(!h||h.result)return;let{controller:_,side:w,mode:T}=h,S=ds(w),E=x==="resign",M=!E&&_?.offer&&_.offer!==w,v=!_&&T==="local",P=E?"Resign as "+S+"?":M?"Draw offered":v?"Agree to a draw?":"Offer a draw?",N=E?v?S+" resigns. "+ds(w==="w"?"b":"w")+" wins.":"You will lose this game by resignation.":M?"Your opponent offers a draw. Playing a move declines it.":v?"Confirm only if both players agree to end the game.":"The game continues unless your opponent accepts.";g(E?"resign":"draw",`<h2 id="verdictTitle">${P}</h2><p>${N}</p>
   <div class="verdictButtons"><button id="cancelAction" autofocus>${M?"Decline":"Keep playing"}</button><button class="decide" id="confirmAction">${E?"Resign":M||v?"Accept draw":"Offer draw"}</button></div>`),r.querySelector("#cancelAction").onclick=()=>{r.close(),M&&t("decline")},r.querySelector("#confirmAction").onclick=()=>{r.close(),E?e(w):t(M?"accept":"offer")}}function m(){let{winner:x,reason:_,result:w,side:T,mode:S,controller:E,moves:M,finale:v}=h,P=!E&&S==="local",N=x?P||x===T?"win":"loss":"draw",F=x?P?ds(x)+" wins":N==="win"?"Victory":"Defeat":w,C=L=>P?ds(L):T===L?"You":E?"Opponent":"Computer",I=w==="Draw",B=L=>I?"\xBD":x===L?"1":"0",z=!v?.title&&(x||I)?`<div class="scoreLine">
    <div>${Vi("wk")}${C("w")}</div><b>${B("w")} <i>\u2013</i> ${B("b")}</b><div>${Vi("bk")}${C("b")}</div>
   </div>`:"";g(N,`<small>Game over</small><h2 id="verdictTitle">${v?.title||F}</h2>
    <p>${_} \xB7 ${Math.ceil(M/2)} ${M>0&&M<=2?"move":"moves"}</p>${v?.html||""}${z}
    ${v?.actions?.length?'<div class="verdictButtons lead">'+v.actions.map((L,O)=>'<button id="'+L.id+'" class="'+(O?"":"decide")+'">'+L.label+"</button>").join("")+"</div>":""}
    <div class="verdictButtons"><button id="reviewBoard">View board</button><button class="${v?.actions?.length?"":"decide"}" id="again">Rematch</button></div>
    <button id="resultMenu">Main menu</button>`),c=!0;for(let L of v?.actions||[])r.querySelector("#"+L.id).onclick=L.run;r.querySelector("#again").onclick=n,r.querySelector("#resultMenu").onclick=s,r.querySelector("#reviewBoard").onclick=()=>r.close(),p()}function p(){let x=r.querySelector("#again");if(!x)return;let _=h.controller?.rematchLabel||h.finale?.again||"Rematch";x.textContent=_,x.disabled=_==="Waiting\u2026"}function b(x){let{controller:_,result:w,animating:T,side:S}=x,E=_?.offer||"",M=!!E&&E!==S,v=!!_&&!_.ready;h=x;let P=d("drawOffer"),N=d("resign"),F=d("showResult");P.hidden=!!w||!!x.scenario,N.hidden=!!w,F.hidden=!w,F.disabled=T,F.textContent=_?.rematchLabel==="Accept rematch"?"Rematch?":"Result",i.querySelector(".matchActions [data-mode]").hidden=!!_&&!w,N.disabled=v,P.disabled=v||!!E&&!M,P.classList.toggle("incoming",M),P.querySelector("em").textContent=M?"Reply":E?"Sent":"Draw",P.title=M?"Respond to draw offer":E?"Draw offer sent":"Offer a draw",N.onclick=()=>y("resign"),P.onclick=()=>y("draw"),F.onclick=m,w?c?p():(r.close(),T||m()):E!==l&&!T&&(M&&!document.querySelector("dialog[open]")&&y("draw"),l&&r.dataset.tone==="draw"&&r.close(),l=E)}return{reset:f,sync:b,notify:u}}Fe();Be();var fs=document.querySelector("dialog");function e0(){fs.innerHTML=`<form><small>GAME SETTINGS</small><h2>Time per player</h2>
 <select id="minutes"><option value="0">Untimed</option><option value="3">3 minutes</option><option value="5">5 minutes</option><option value="10">10 minutes</option></select>
 <span>Applies to computer and two-player games.</span>
 <h2>Battle presentation</h2>
 <div class="fields">
 <label>Combat<select id="speed"><option value="smart">Full once, then quick</option><option value="6400">Always full</option><option value="3200">Fast</option><option value="0">Skip</option></select></label>
 <label>Playback<select id="playback"><option value=".75">0.75\xD7</option><option value="1">1\xD7</option><option value="1.25">1.25\xD7</option><option value="1.5">1.5\xD7</option><option value="2">2\xD7</option></select></label>
 <label>Graphics<select id="quality"><option value="auto">Balanced</option><option value="high">High</option><option value="low">Performance</option></select></label>
 <label>Effects<select id="effects"><option value="full">Full</option><option value="low">Reduced</option></select></label>
 </div>
 <span>Performance mode reduces effects and turns off arena shadows. Choose Skip to play without capture scenes.</span>
 <hr><button>Save settings</button> <button type="button">Cancel</button></form>`;let i=fs.querySelector("#minutes"),e=fs.querySelector("#speed");i.value=localStorage.minutes||"0",e.value={0:"0",2100:"3200",3200:"3200",6400:"6400"}[localStorage.speed]||"smart";let t=["playback","quality","effects"].map(n=>fs.querySelector("#"+n));for(let n of t)n.value=localStorage[n.id]||{playback:"1",quality:"auto",effects:"full"}[n.id];fs.querySelector("form").onsubmit=n=>{n.preventDefault(),localStorage.minutes=i.value,localStorage.speed=e.value;for(let s of t)localStorage[s.id]=s.value;fs.close()},fs.querySelector("[type=button]").onclick=()=>fs.close(),fs.showModal()}var Ar,Dd;function Th(i,e=0){let t=Number(localStorage.minutes||0)*6e4;Ar=i||{w:t,b:t},Dd=performance.now()+e}var t0=()=>({...Ar});function Nd(i=0){Dd=performance.now()+i}function il(i,e,t=!1){if(!Ar||!Ar.w&&!Ar.b)return!1;let n=performance.now();for(let s of["w","b"]){let r=Math.max(0,Ar[s]-(e&&i===s?Math.max(0,n-Dd):0));t&&(Ar[s]=r);let o=document.getElementById("time"+s),a=Math.ceil(r/1e3);if(o){let l=Math.floor(a/60)+":"+String(a%60).padStart(2,"0");o.textContent!==l&&(o.textContent=l),o.classList.toggle("urgent",a<=20)}if(r===0&&i===s)return!0}return!1}function Ud(){let i=document.createElement("div");i.className="confetti",document.body.append(i);for(let e=0;e<54;e++){let t=document.createElement("div");i.append(t),t.animate([{transform:"translate(0,0)"},{transform:"translate("+(Math.random()-.5)*110+"vw,-"+(10+Math.random()*38)+"vh) rotate(280deg)",offset:.36},{transform:"translate("+(Math.random()-.5)*120+"vw,65vh) rotate(700deg)",opacity:0}],{duration:1600+Math.random()*900,fill:"forwards"})}setTimeout(()=>i.remove(),2600)}Fe();Be();Fe();Be();var Bt=[["Page","First steps",1,0,30,420,.72,"A gentle first opponent"],["Recruit","Beginner",1,0,30,490,.65,"Learning the moves"],["Squire","Novice",1,0,35,280,.42,"Chases easy captures"],["Warrior","Easy",1,0,40,145,.25,"Attacks before defending"],["Ranger","Casual",2,0,80,125,.17,"Spots simple threats"],["Knight","Normal",2,0,110,65,.09,"Balances attack and defense"],["Sentinel","Tricky",2,1,170,48,.05,"Looks for counterattacks"],["Archmage","Hard",3,1,280,34,.025,"Sets up tactical traps"],["Marshal","Advanced",3,2,400,23,.01,"Calculates exchanges"],["Warlord","Expert",4,2,600,15,0,"Punishes loose pieces"],["High Regent","Elite",4,3,850,9,0,"Plans forcing sequences"],["Dragon King","Master",5,3,1200,4,0,"Seeks longer combinations"],["Eclipse Emperor","Legendary",6,4,1750,0,0,"Deepest search and sharpest tactics"]].map(([i,e,t,n,s,r,o,a])=>({name:i,level:e,depth:t,extension:n,ms:s,noise:r,oversight:o,style:a,gentle:e==="First steps"})),n0=Bt.findIndex(i=>i.level==="Advanced");nr();Fe();Be();nr();var Do=[["dye","Jade"],["weapon","Lance"],["crest","Wings"],["shield","Round"],["dye","Amethyst"],["weapon","Hammer"],["crest","Horns"],["weapon","Staff"],["dye","Sun"],["weapon","Greatsword"],["weapon","Scepter"],["dye","Rose"],["crest","Halo"]],i0=[[1,"Ember"],[3,"Ivory"],[7,"Crimson"]],hb={dye:"armor color",weapon:"weapon",crest:"helmet",shield:"shield"},sl=([i,e])=>e+" "+hb[i];if(Dt("veteran")===null){let i=["level","records","crownModels","defeatedBots","minutes","speed","quality","effects","playback","music","muted"];Wt("veteran",Dt("records")!==null||Dt("defeatedBots")!==null||Dt("crownModels")!==null||i.some(e=>{try{return localStorage.getItem(e)!==null}catch{return!1}}))}function ps(){let i={...Dt("stars",{})};for(let e of Dt("defeatedBots",[]))i[e]??=1;return i}var rl=()=>Object.values(ps()).reduce((i,e)=>i+e,0),Eh=Bt.length*3;function Bd(){let i=ps(),e=Bt.findIndex(t=>!i[t.level]);return e<0?Bt.length-1:e}var s0=()=>{let i=ps(),e=Bt.findLastIndex(t=>i[t.level]);return Bt[Math.min(Bt.length-1,e+1)].level},ub=i=>i===0?3:i<=2?2:1;function r0(i,e){let t=ps(),n=t[i]||0,s=ub(e),r=Bt.findIndex(o=>o.level===i);return Wt("stars",{...t,[i]:Math.max(n,s)}),Wt("defeatedBots",[...new Set([...Dt("defeatedBots",[]),i])]),{stars:s,first:!n,better:n>0&&s>n,reward:!n&&!Dt("veteran")?sl(Do[r]):""}}function o0(i,e,t=[]){if(t.includes(e))return"";let n=i0.find(([,r])=>i==="dye"&&r===e);if(n)return(Dt("daily",{}).best||0)>=n[0]?"":n[0]===1?"Solve a daily challenge":"Reach a "+n[0]+"-day challenge streak";let s=Do.findIndex(([r,o])=>r===i&&o===e);return s<0||Dt("veteran")||ps()[Bt[s].level]?"":"Beat "+Bt[s].name+" (level "+(s+1)+")"}var db=(i=new Date)=>Math.floor((i.getTime()-i.getTimezoneOffset()*6e4)/864e5);function ol(i=db()){let{last:e=-9,streak:t=0,best:n=0}=Dt("daily",{});return{day:i,solved:e===i,streak:e>=i-1?t:0,best:n}}function a0(i){let e=ol(i);if(e.solved)return{...e,repeat:!0,reward:""};let t=e.streak+1,n=Math.max(e.best,t);Wt("daily",{last:i,streak:t,best:n});let s=i0.find(([r])=>r>e.best&&r<=n);return{day:i,solved:!0,streak:t,best:n,repeat:!1,reward:s?s[1]+" armor color":""}}Fe();Be();var Fs=[{id:"pawns",piece:"p",title:"Pawn March",goal:"promote",text:"Get a pawn to the far side",tip:"Pawns step forward and capture diagonally.",fen:"4k3/2p3p1/8/8/8/8/1P1PP1P1/4K3 w - - 0 1"},{id:"rooks",piece:"r",title:"Rook Rampage",goal:"clear",text:"Defeat every enemy pawn",tip:"Rooks charge in straight lines.",fen:"4k3/p1p2p1p/4p3/8/8/8/5PPP/R3K2R w - - 0 1"},{id:"bishops",piece:"b",title:"Bishop Ambush",goal:"clear",text:"Defeat every enemy unit",tip:"Bishops strike along diagonals.",fen:"4k3/1p4p1/p1n2p2/8/8/8/3P1P2/2B1KB2 w - - 0 1"},{id:"knights",piece:"n",title:"Knight Raid",goal:"clear",text:"Defeat every enemy unit",tip:"Knights jump in an L shape, over anyone.",fen:"4k3/p2p2p1/2b5/7p/8/8/3PP3/1N2K1N1 w - - 0 1"},{id:"queen",piece:"q",title:"Queen's Storm",goal:"clear",text:"Defeat every enemy unit",tip:"The queen moves any distance in any direction.",fen:"4k2r/1p3p1p/2n5/8/8/8/4PP2/3QK3 w - - 0 1"},{id:"king",piece:"k",title:"Royal Hunt",goal:"mate",text:"Trap the enemy king",tip:"Checkmate means the king is attacked and cannot escape.",fen:"4k3/8/8/8/8/8/8/R2QK3 w - - 0 1"}],l0=(i,e)=>i.board().flat().filter(t=>t&&t.color===e&&t.type!=="k").length;function c0(i,e,t){return i.goal==="promote"&&t.color==="w"&&t.promotion?[!0,"A pawn reached the far side"]:i.goal==="clear"&&!l0(e,"b")?[!0,"Every enemy defeated"]:e.isCheckmate()?[t.color==="w",t.color==="w"?"Checkmate":"Your king was trapped"]:l0(e,"w")?i.goal==="promote"&&!e.board().flat().some(n=>n?.type==="p"&&n.color==="w")?[!1,"You ran out of pawns"]:e.isStalemate()?[!1,"The enemy has no moves left, so nobody wins"]:e.isGameOver()?[!1,"Nobody can win this position"]:null:[!1,"You ran out of units"]}var No=document.querySelector("dialog"),u0=i=>Bt.some(e=>e.level===i),ks=()=>Bt.findIndex(i=>i.level===ms.level),Pr=()=>Bt[ks()].name,h0=Dt("level"),ms={level:u0(h0)?h0:s0()};function Rr(i){u0(i)&&(ms.level=i,Wt("level",i))}var Ah=i=>'<span class="stars" role="img" aria-label="'+i+' of 3 stars">'+"\u2605".repeat(i)+"<s>"+"\u2605".repeat(3-i)+"</s></span>";function d0(i){let e=ps(),t=ks(),n=Bt[t],s=ol(),r=!e[n.level]&&!Dt("veteran")?" \xB7 Win: "+sl(Do[t]):"",o=Dt("miniBattles",[]).length;return`
 <div class="rail"><h1>Play chess</h1><button id="armory" data-mode="forge">\u265C Armory</button></div>
 ${i?`<button id="continueGame" class="primary"><i>\u25B6</i><div>Continue game<span>${i}</span></div></button>`:""}
 <div class="botPicker">
 <label for="botLevel">Opponent <strong>\u2605 ${rl()} / ${Eh}</strong></label>
 <div class="pickRow"><select id="botLevel" aria-label="Bot difficulty">${Bt.map(({name:a,level:l},c)=>'<option value="'+l+'" '+(l===ms.level?"selected":"")+">"+(c+1)+" \xB7 "+l+" \u2014 "+a+(e[l]?" "+"\u2605".repeat(e[l]):"")+"</option>").join("")}</select><button id="openMap" type="button" aria-label="Campaign map" title="Campaign map">\u2691<em> Campaign</em></button></div>
 <div class="strength" aria-hidden="true">${Bt.map((a,l)=>'<b class="'+(l<=t?"lit":"")+'"></b>').join("")}</div>
 <span>${n.style}</span></div>
 <button class="${i?"":"primary"}" data-mode="pc"><i>\u265E</i><div>Play vs computer<span>${n.name}${r||" \xB7 You play White"}</span></div></button>
 <div class="quickModes"><button id="openDaily" type="button">Daily challenge<span>${s.solved?"Solved \u2713 \xB7 Streak "+s.streak:s.streak?"Streak "+s.streak+" \xB7 Keep it going":"Checkmate in 2"}</span></button>
 <button id="openMini" type="button">Mini battles<span>${o?o+" of "+Fs.length+" won":"Learn by playing"}</span></button></div>
 <button data-mode="local"><i>\u265F</i><div>Two players<span>Share this device</span></div></button>
 <div class="links"><button id="history">History</button><button id="howTo">How to play</button><button id="settings">\u2699 Settings</button></div>`}var Ph=()=>Dt("records",[]),f0=()=>Ph().length>0||rl()>0;function p0(i,e,t,n,s,r=0){let o={played:Date.now(),opponent:n||(e==="pc"?"Bot \xB7 "+Pr()+" / "+ms.level:"Two players"),outcome:t,reason:s,moves:i.history().join(" ")};return Wt("records",[o,...Ph()].slice(0,30)),e==="pc"&&t.startsWith("Frost wins")?r0(ms.level,r):null}var m0=()=>Wt("records",Ph().slice(1)),g0=()=>Bt[ks()+1],_0=()=>Bt[ks()-1];function y0(){No.innerHTML="<small>RECENT GAMES</small><h1>Match history</h1><button>Close</button>",No.querySelector("button").onclick=()=>No.close();let i=Ph().sort((e,t)=>t.played-e.played).slice(0,30);for(let e of i){let t=document.createElement("details");t.innerHTML="<summary><strong></strong><span></span></summary><p></p>",t.querySelector("strong").textContent=e.outcome+" \xB7 "+e.opponent,t.querySelector("span").textContent=(e.reason?e.reason+" \xB7 ":"")+new Date(e.played).toLocaleString(),t.querySelector("p").textContent=e.moves||"No moves played",No.append(t)}i.length||No.insertAdjacentHTML("beforeend","<p>Finish a game to see its result and moves here.</p>"),No.showModal()}Fe();Be();nr();var Pi=document.querySelector("dialog"),Rh={p:"steps forward, captures diagonally",n:"jumps in an L shape, over anyone",b:"slides along diagonals",r:"charges in straight lines",q:"moves any distance, any direction",k:"one step at a time. Keep it safe!"};function Fd(i,e){Pi.innerHTML='<div class="sheet '+e+'">'+i+"</div>",Pi.querySelectorAll("[data-close]").forEach(t=>t.onclick=()=>Pi.close()),Pi.showModal()}var kd=(i,e)=>'<div class="rail"><h2>'+i+"</h2><button data-close>Close</button></div>"+(e?"<p>"+e+"</p>":""),fb="pppnnbbrrqqkk";function v0({play:i,changed:e}){let t=ps(),n=Bd(),s=Dt("veteran"),r=matchMedia("(max-width:600px)").matches?3:5,o=Math.ceil(Bt.length/r),a=Bt.map((c,h)=>{let d=Math.floor(h/r),u=h%r;return[((d%2?r-1-u:u)+.5)/r*100,(d+.5)/o*100]});Fd(kd("Campaign","\u2605 "+rl()+" of "+Eh+". Win without hints or undo for three stars.")+'<div class="road" style="--rows:'+o+";--columns:"+r+'"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+a.map(c=>c.join(",")).join(" ")+'"/></svg>'+Bt.map((c,h)=>'<button data-level="'+c.level+'" class="'+(t[c.level]?"beaten":h===n?"next":"")+'" style="left:'+a[h][0]+"%;top:"+a[h][1]+'%" aria-label="Level '+(h+1)+", "+c.name+", "+(t[c.level]||0)+' of 3 stars">'+Vi("b"+fb[h])+"<em>"+c.name+"</em>"+Ah(t[c.level]||0)+"</button>").join("")+'</div><div class="foe"><div></div><button class="primary" id="fight">Fight</button></div>',"campaign");let l=()=>{let c=Bt.findIndex(d=>d.level===ms.level),h=Bt[c];Pi.querySelectorAll("[data-level]").forEach(d=>d.setAttribute("aria-pressed",String(d.dataset.level===h.level))),Pi.querySelector(".foe div").innerHTML="<strong>"+(c+1)+" \xB7 "+h.name+"</strong><span>"+h.style+(!s&&!t[h.level]?". Unlocks "+sl(Do[c]):"")+"</span>"};Pi.querySelectorAll("[data-level]").forEach(c=>c.onclick=()=>{Rr(c.dataset.level),l(),e()}),Pi.querySelector("#fight").onclick=()=>{Pi.close(),i()},l()}function Od(i){let e=Dt("miniBattles",[]);Fd(kd("Mini battles","Short fights with just a few pieces. A gentle way to learn.")+'<div class="battles">'+Fs.map(t=>'<button data-battle="'+t.id+'">'+Vi("w"+t.piece)+"<div>"+t.title+"<span>"+t.text+"</span></div><em>"+(e.includes(t.id)?"\u2713":"")+"</em></button>").join("")+"</div>","mini"),Pi.querySelectorAll("[data-battle]").forEach(t=>t.onclick=()=>{Pi.close(),i(Fs.find(n=>n.id===t.dataset.battle))})}function x0(){Fd(kd("How to play","Trap the enemy king. Choose a piece, then choose a marked square. Land on an enemy to fight it.")+'<div class="pieceGuide">'+Object.keys(Rh).map(i=>"<div>"+Vi("w"+i)+"<span><strong>"+ti[i]+"</strong>"+Rh[i]+"</span></div>").join("")+"</div><p><strong>Check</strong> means a king is under attack. <strong>Checkmate</strong> means it cannot escape, and the game is won. Stuck? Use <strong>Hint</strong> or <strong>Undo</strong> against the computer.</p>","help")}Fe();Be();var zd=[["7k/1R6/8/6K1/4N3/8/8/8 w - - 0 1","g5g6"],["6Q1/1R2p3/2k1p2p/8/8/1PNB2P1/3P1P2/2B2RK1 w - - 0 1","g8c8"],["7k/4R3/3P4/4P3/5p2/2K1P3/4B1P1/8 w - - 0 1","d6d7"],["8/3p2p1/p6p/4k3/2Q5/B1P5/1R1PPK1P/5BR1 w - - 0 1","f1h3"],["5k2/8/2N5/4P3/8/6R1/1B2P3/1R3BK1 w - - 0 1","e5e6"],["N3k3/7B/1R5p/p1B4P/P1PP4/8/3P1K2/3Q3R w - - 0 1","d1g4"],["8/R7/5k2/1Q6/1P6/1P6/2PPK3/2B5 w - - 0 1","d2d4"],["r4k2/6p1/2p2p2/1p6/4QP1R/6p1/PP6/2KR1B2 w - - 0 1","h4h8"],["8/3R4/1k2N3/4N3/1B3PKP/1P6/8/8 w - - 0 1","e6c5"],["5k2/3p4/5N1p/2p4p/8/5P2/Q3P1PP/2KR1B1R w - - 0 1","d1d7"],["2k5/8/3R4/1BB5/7P/PP6/8/2KR4 w - - 0 1","d6d8"],["8/2R5/1k3p1p/5B1p/1P1N3P/P3N1P1/4P3/R1K5 w - - 0 1","e3d5"],["8/7R/5P2/3N4/P2k1B2/5B2/6RP/6K1 w - - 0 1","h7c7"],["4k3/7p/1Q6/6N1/3p4/3B1P2/PP1P3P/R1B1K2R w - - 0 1","b6d6"],["2Q5/5R2/4P2k/6N1/2P4P/7R/1B1K4/8 w - - 0 1","c8h8"],["5k2/8/p3Bp1b/1p1Np3/8/5Q2/PP3B2/R4RK1 w - - 0 1","f3f6"],["2k5/5R2/6Pp/4p2P/4NN2/8/8/4R1K1 w - - 0 1","g6g7"],["8/N1k5/2P2p2/7B/8/3NB2P/P1P2P1K/R2Q1R2 w - - 0 1","d3b4"],["6k1/4R3/1P3P2/6B1/3NN3/3P4/3KP3/8 w - - 0 1","b6b7"],["4r3/4k2p/5R2/pp4B1/3P2Q1/2P5/P1P4P/R5K1 w - - 0 1","f6g6"],["8/3B4/2P1P2p/k2K3P/2RP1N2/8/8/8 w - - 0 1","d5c5"],["1k6/2p5/8/P1B4Q/7P/2N5/1PP1NPP1/R4RK1 w - - 0 1","h5e8"],["8/7R/3k4/p4P2/P2Bp3/8/4B1P1/2K5 w - - 0 1","e2b5"],["8/3RBk2/p4N2/Pp5P/4N3/2P1P3/4B2P/2K4R w - - 0 1","e7d6"],["8/2R5/pB6/3p4/PP3N1k/3P4/5P2/4K3 w - - 0 1","c7g7"],["2k5/8/2P2p2/B1bp1N2/P7/2P1p2R/3PN3/R3K3 w - - 0 1","h3h8"],["8/5k2/1P6/5BQ1/3PPB2/p6P/4K3/1R6 w - - 0 1","f4d6"],["8/pp5k/8/B1p3Q1/6p1/1P2PpPr/8/1RK1R3 w - - 0 1","a5c3"],["8/2k5/7R/4pp2/1Q6/P3P1p1/1B2N3/6K1 w - - 0 1","b4e7"],["r7/4R3/2kp3b/p2p4/P5Q1/2P5/4PPP1/1R2KB2 w - - 0 1","g4d7"],["8/4R3/2k2N2/ppP5/1P4PP/2B5/8/3K4 w - - 0 1","c3e5"],["k7/8/1Q4P1/p1p3p1/P1PpP1P1/8/1P2N3/1RB3K1 w - - 0 1","g6g7"],["1Q6/8/1P5k/7p/P6P/N2P4/5R2/3R3K w - - 0 1","b8h8"],["6kr/R6p/2pp2p1/6P1/8/5P2/1P1P2B1/2BQ1bK1 w - - 0 1","d1b3"],["8/8/4B2k/p1B1N2p/7P/2P3P1/8/5RK1 w - - 0 1","f1f7"],["7Q/1p3kpR/3p4/p7/4N3/8/PPP1BPP1/R3K3 w - - 0 1","e2g4"],["R7/8/5B2/8/1k1N1NP1/8/1P3P1P/5RK1 w - - 0 1","f6e7"],["2N2k2/4p3/2p5/2P2pN1/8/p7/P3PP1R/R2QKB2 w - - 0 1","h2h7"],["N7/6k1/3PB3/5Q2/P1P1p3/8/3P4/R6K w - - 0 1","a1g1"],["1r1k4/5R2/5N2/2BB4/1p6/1P5P/P1PPP3/R2Q2K1 w - - 0 1","c5d6"],["8/7k/1N6/6Q1/PP1P1P2/8/4P3/1RK2B2 w - - 0 1","b1b3"],["r4k1r/7p/3RQ3/p3P3/4N3/P7/2P1P1PR/2K2B2 w - - 0 1","d6d7"],["7k/3R4/4p2B/P2p4/3P4/2N2N2/7P/6KR w - - 0 1","f3g5"],["1r6/p6k/6pp/2B2p2/2B1Q1P1/8/PP3P2/R4RK1 w - - 0 1","e4e7"],["3k4/8/p2N4/4B1N1/P6p/8/2P4P/5RKR w - - 0 1","f1f7"],["6k1/1Q6/2N3p1/ppN2p2/8/1P4P1/2PK1PBP/6R1 w - - 0 1","c5e6"],["6k1/3R4/5P2/B6P/P3P1p1/1P4P1/6R1/7K w - - 0 1","g2c2"],["5k2/p1p4Q/5N2/4P3/8/1P2P1r1/P5PP/R1B1K2R w - - 0 1","c1a3"],["7R/1k6/7N/1P4P1/2N3P1/3P4/5P1R/4KB2 w - - 0 1","h6f5"],["5k2/3pp1p1/6B1/2P4p/2N2B1P/8/P3P3/R2Q1RK1 w - - 0 1","d1d7"],["3k4/R7/5P2/8/B3p3/2P3P1/P1P1NP2/2K5 w - - 0 1","f6f7"],["1kr5/R7/2P4p/1N3Bp1/4P3/4B1P1/1P3P1P/5RK1 w - - 0 1","a7b7"],["7k/4N3/8/p5p1/P1p2P2/2P5/3Q1R2/R5K1 w - - 0 1","d2d4"],["5k1r/3B1p1p/8/4P1Q1/7P/2N1P1P1/1P1P4/2B2RK1 w - - 0 1","g5f6"],["8/7k/8/4N1B1/P1Q2P2/4P1P1/3P4/R4RK1 w - - 0 1","c4f7"],["7R/3k4/NP3p2/R4Pp1/P3B3/2P1P3/1B1P1P2/4K3 w - - 0 1","b2a3"],["6k1/8/8/N5p1/P2p1R1p/8/2PP2Q1/R5K1 w - - 0 1","g2g5"],["1r2k3/p1p4R/1p6/8/8/3PB3/PP1QPPP1/R3KB2 w - - 0 1","d2c3"],["4k3/5p2/5P2/1p6/1P1KP1BP/P2P4/8/R7 w - - 0 1","a1c1"],["r5k1/pb1p4/1p3Q2/1B5p/P3P3/5N2/2P4P/R3K2R w - - 0 1","h1g1"],["8/8/5Nk1/p2BB3/P2N1R1P/2P1P3/8/6K1 w - - 0 1","f4g4"],["6k1/3Q4/pp1p1p2/4p3/RPP2P2/7N/3PB3/2B1R1K1 w - - 0 1","a4a6"],["8/8/k6P/2PN4/3PP2P/B4P2/5K2/R6R w - - 0 1","h1b1"],["6k1/3r4/p4p2/P1Q2p2/5P1p/5P1P/4P3/1K1R1BNR w - - 0 1","d1d7"],["8/6P1/7R/1N1k4/PP3p2/8/1BPK3P/7R w - - 0 1","d2d3"],["2R5/3k1r2/3p4/p5BB/P1PNP3/5p2/2Q2PP1/4K1R1 w - - 0 1","h5g4"],["4k3/5R2/8/1N6/2B1p1P1/4P3/P1PB1P2/3K4 w - - 0 1","b5d6"],["N1bk1n2/pp6/7Q/1P5p/8/5P2/P1P4P/R3KB1R w - - 0 1","h6f8"],["8/6R1/4k3/p3B3/P1PP1P2/3K3p/1P5P/8 w - - 0 1","d4d5"],["N2k1r2/p6Q/P3pp2/8/2B5/1P1p1P2/2P2P1P/2K2R2 w - - 0 1","h7c7"],["8/5k2/1B2N2P/p2Q1B2/P7/8/3P1P2/R4RK1 w - - 0 1","e6g5"],["8/2p1pQp1/B2k4/5P2/P2N4/5N1p/1B1P3P/2KR1R2 w - - 0 1","f7e6"],["5R2/2k5/1p4P1/2p2N2/8/1P2B1N1/P7/2KR1B2 w - - 0 1","f1b5"],["3k3r/8/p2P4/4P1pp/1Q6/8/PP1P2PP/RbR3K1 w - - 0 1","e5e6"],["3Q4/3R1p2/6k1/8/p1P3B1/P3P3/R2B3P/6K1 w - - 0 1","d8g8"],["rn2kb2/p7/2p1p3/5pP1/4Q3/6N1/PP1B3R/R5K1 w - - 0 1","e4e6"],["R7/6k1/2R5/1p1p4/8/2P2b2/3PPP2/2B1KB2 w - - 0 1","a8a7"],["5R2/3k2pr/4R3/3p3p/3n1P1P/8/1PPBQPP1/6K1 w - - 0 1","f8f7"],["2Rb3k/7r/8/Q6p/4NP1P/8/1P1P4/5RK1 w - - 0 1","a5d8"],["1B3k1r/7p/1p3Pp1/p2Q4/8/7P/3PNP2/2KR1B1R w - - 0 1","d5e6"],["8/5k2/p1N4B/8/4P3/P5Q1/P1P2b1K/R6R w - - 0 1","g3g7"],["r1k5/7p/p1N5/Q4pp1/P6P/P1N1B1P1/8/R5KR w - - 0 1","a5d8"],["5k2/3R4/8/p1N5/P2B2PP/1P1P1P2/8/5RK1 w - - 0 1","f1e1"],["5Q2/B7/p5k1/b6p/4N3/1B1PP1P1/1RP2P1P/5RK1 w - - 0 1","f8f6"],["1r5Q/5k2/2P5/8/2PB4/P6B/5PPP/R5K1 w - - 0 1","h8f6"],["2k3r1/p3R3/1p5p/2p5/P6P/1PP3P1/1B1QN3/R5K1 w - - 0 1","d2d7"],["8/5k2/7p/1Pp2N1R/8/2P5/4PPQ1/2KR1B2 w - - 0 1","g2g7"],["r1b1k3/5R2/8/pP1pN1b1/Q2p4/3P4/4PP2/1K1R1B2 w - - 0 1","a4a3"],["8/1k2N2R/1p1B1p2/1P3P2/6P1/2N5/2PP2K1/8 w - - 0 1","e7c6"],["7R/4b3/4k1p1/1PpNp2B/7P/1PB2Q2/5PP1/5RK1 w - - 0 1","d5c7"],["8/7R/4BB2/1kp5/1pN1P1P1/1P1P4/8/2KR4 w - - 0 1","h7a7"],["8/p6k/b2R1p2/P1Q2P1p/2p2PPP/2P5/8/2K2B1R w - - 0 1","c5c7"],["6k1/3p3p/6p1/1p4Q1/1P6/6PP/5P2/R2K3R w - - 0 1","g5e7"],["1k5r/3Qb3/7p/B3N1p1/P7/4P2N/1PP1P2P/R5K1 w - - 0 1","e5c6"],["5k1B/7R/6R1/8/1p3P2/p5N1/P2NP3/4KB2 w - - 0 1","d2b3"],["8/pp4k1/4Q2r/7p/P4P1P/2P5/2P1P1P1/2KR1B1R w - - 0 1","d1d7"],["3k4/2R5/P7/1N4P1/4B1P1/4P3/1P1BP3/R5K1 w - - 0 1","a6a7"],["4r1k1/7R/8/2pp1Np1/4P1P1/PQ1P4/P2P1P1R/2B1K3 w - - 0 1","h7g7"],["6kr/R7/4n3/3Q3p/7P/4P3/4P1PR/4KB2 w - - 0 1","d5e6"],["5b2/1k2p3/p7/1pQpB3/8/P4N1P/P1P2PP1/R3KR2 w - - 0 1","c5c7"],["8/6R1/N6P/p7/P2p1P1k/1P6/3N3P/5RK1 w - - 0 1","h6h7"],["r1r3k1/p4p2/8/3QN3/p1p5/2P3PP/1P1NP2K/2B3R1 w - - 0 1","d5f7"],["8/1k6/2p4P/Q1P1PP2/2PPN1K1/5B2/8/2R5 w - - 0 1","e4d6"],["r3k2r/8/3pB2b/pp4pp/1P1P4/4P3/7P/R1Q2RK1 w - - 0 1","c1c6"],["5k2/8/p2P1PPp/b6P/P7/1P6/8/2R2K1R w - - 0 1","c1c8"],["1q2kb2/4p3/3p3p/5Q2/P1NN3R/8/2PBPPB1/2KR4 w - - 0 1","g2c6"],["8/3R3N/p5k1/P4p1p/5P2/8/1P2B1PP/2K4R w - - 0 1","h1d1"],["3k4/r1p4R/3p4/pP3rp1/P7/3B1QP1/1B1P1P2/R3K3 w - - 0 1","f3f5"],["6k1/8/7p/p3p1B1/P7/1P1Q2P1/2P4P/R5KR w - - 0 1","d3g6"],["3k4/1bp2R2/p5p1/2ppB3/P6P/7B/2PP3P/R2Q2K1 w - - 0 1","d1g4"],["1r6/7p/4Q1pk/8/1P5P/1P4P1/1B2P3/5RKB w - - 0 1","e6e3"],["r4k1r/2R1p3/p6b/5N1Q/1B3P2/6P1/2PP1P1R/4KB2 w - - 0 1","c7e7"],["4k3/8/6P1/2Q5/8/4P1P1/PBPPNP2/R4RK1 w - - 0 1","c5c7"],["r4b2/1k2p3/5p2/p6p/5P1P/3Q1N2/PP2N1P1/2R1K2R w - - 0 1","d3b5"],["3k3N/8/8/pR2p2p/P3N2P/5P2/2QB4/5RK1 w - - 0 1","b5b7"],["1r5r/4Nk2/Pp6/4Q1pp/8/2B1PP1B/P6P/R4RK1 w - - 0 1","h3d7"],["1R6/3p1kp1/2b5/5B2/5N2/1P1P4/4P2P/2B2QK1 w - - 0 1","f4g6"],["1k4B1/4N1R1/p7/Bp6/1P4p1/3P1NP1/P1P1P3/R2QK3 w - - 0 1","e7c6"],["8/1k4p1/1p4P1/p6Q/P1P4P/8/R2PR3/2B3K1 w - - 0 1","e2e7"],["r5r1/5p1k/p7/4Q1Rp/8/P1P2P2/1B1RPN1P/1K3B2 w - - 0 1","g5h5"],["7k/4Q3/3p4/pP4P1/6PP/4BP2/1b2B3/5RK1 w - - 0 1","e7f8"],["3Q4/3p3r/5B1p/p2NNkp1/8/7P/P1P2PP1/4RRK1 w - - 0 1","f6g7"],["8/p1kpQ2R/B1p5/4P3/p7/P6P/8/R1B3K1 w - - 0 1","a1b1"],["r4b1k/2p1pR2/3p4/P7/6Q1/N1P4N/P2P3P/R1B3K1 w - - 0 1","g4g6"],["8/5R2/8/k2PN2p/1pP2B1P/8/1P5P/5BKR w - - 0 1","f7a7"],["Bk4nr/p7/5p2/6pp/P1R4P/5P1N/QB4P1/2K4R w - - 0 1","a2b3"],["8/8/6p1/Q4p1p/2P2k2/1P3P2/4P2P/2KR1B1R w - - 0 1","a5d2"],["4k3/2Bn2R1/4p3/1p3p2/1P1p1Np1/3P4/2PNP1P1/3QKB2 w - - 0 1","f4g6"],["B5k1/8/1p6/1p2B3/1P5R/3P2p1/3PP3/1R1Q2K1 w - - 0 1","d1f1"],["4k3/p6Q/Pp1p1b2/2p2Bp1/2P5/2N5/1P1BNP1P/5RK1 w - - 0 1","h7g8"],["6k1/8/4N3/p1N3pp/5B2/P1P5/2P4P/R2Q1K2 w - - 0 1","d1d7"],["r1b1k3/1p2p3/1P5B/p2p1R2/8/N7/PPP3B1/R1NQ2K1 w - - 0 1","f5f8"],["Q7/5R2/8/1p2p1k1/1P6/6P1/PP2P2P/2K2B1R w - - 0 1","a8g8"],["Q4b2/2k1pN2/pp5p/2p4B/8/NP2B3/P1P3PP/R4RK1 w - - 0 1","h5f3"],["4k3/8/pp2P3/3Q4/P1N4p/5P2/1P5P/1R3RK1 w - - 0 1","d5d7"],["B5kr/6p1/8/ppQp2Pp/3p4/3P3P/PPP5/RNB3K1 w - - 0 1","g5g6"],["1kB3R1/8/1p6/2pPN3/2P5/p1B1Q3/P7/R5K1 w - - 0 1","e5c6"],["5b1r/Q3pp2/5P2/1N1k4/7p/N5P1/1P1PPP2/R1B1KB1R w - - 0 1","a7d4"],["8/1R6/4Bk2/p6p/7P/8/P1PP1PP1/2B1R1K1 w - - 0 1","e6h3"],["rn4k1/pp6/2p4B/5R1p/4N3/1P4P1/2P1P1PP/2KQ1B1R w - - 0 1","d1d4"],["6k1/8/6P1/P4N1p/7P/3BP3/1P1N1PP1/K6R w - - 0 1","h1c1"],["3Q3r/1pp2pk1/r2p3p/p4P2/4R1P1/P7/2PP3P/R1B3K1 w - - 0 1","c1b2"],["6k1/8/P2N3Q/7p/8/1PP1pN2/4PP2/1R1R2K1 w - - 0 1","h6g6"],["7Q/2p2k2/r1p5/p3pN2/7p/RP2N3/2P1PPPP/4KBR1 w - - 0 1","h8g7"],["3N1k2/r3p2R/p7/2pB2B1/P7/8/2P3P1/R5K1 w - - 0 1","d5f7"],["r6r/6bk/3pQ2p/p1pN2p1/8/BPP2P2/P5B1/R1K4R w - - 0 1","e6f5"],["3k4/1p6/1p5p/3P3P/2pN4/2P3RB/1P1P4/1Q4K1 w - - 0 1","b1h7"],["Q4b1r/p1B5/4k1pp/5p2/P4P2/2P5/4PNPP/2KR1B1R w - - 0 1","a8e8"],["8/r1k5/5R2/1B5p/5N2/BP2NP1P/R1P5/2KQ4 w - - 0 1","d1d7"],["8/rp1nN2p/1k1p4/p1p1p3/P1B5/BP3Q2/3P1P2/1R2R1K1 w - - 0 1","e7d5"],["3B2k1/p7/Q6p/1N2P2P/8/P7/P3B1P1/R3K2R w - - 0 1","a6g6"],["N1Q2br1/p3k1p1/5p2/1P2p2p/8/5N2/1B1PPK1P/R4B1R w - - 0 1","a1a7"],["7r/k7/2B1Np1p/pp6/4P3/BQ6/P2N4/2KR4 w - - 0 1","b3b5"],["r1b5/3p3k/8/p1pPQ3/1p4P1/1P2P3/P2PN1P1/R1B1KB2 w - - 0 1","c1b2"],["8/2Q5/3pp3/5k2/4p3/BPP3K1/P2PP3/R4B1R w - - 0 1","c7f7"]];nr();Fe();Be();function b0(i,e){let t=document.createElement("div");t.id="coach",t.hidden=!0,t.innerHTML='<p role="status"></p><button type="button">Skip guide</button>',i.append(t);let n=t.querySelector("p"),s=0,r,o=matchMedia("(pointer: coarse)").matches?"Tap":"Click",a=["",o+" your glowing pawn","Now "+o.toLowerCase()+" a marked square to march there","Good! The enemy moves next, then it is your turn again","Land on an enemy to fight it. Trap the enemy king to win!"];function l(){clearTimeout(r),s=0,t.hidden=!0}function c(){s&&(l(),e())}return t.querySelector("button").onclick=c,{get active(){return s>0},close:l,start(){s=0,this.show(1)},show(h){h!==s&&(s=h,n.textContent=a[s],t.hidden=!1,clearTimeout(r),s===a.length-1&&(r=setTimeout(c,9e3)))}}}Fe();Be();Fe();Be();var al=k,Vd=zt.clamp;function Hd(i,e,t){let n=new al(i.s,0,0);i.shoulder.quaternion.setFromUnitVectors(n,e.normalize()),i.elbow.quaternion.setFromUnitVectors(n,t.normalize().applyQuaternion(i.shoulder.quaternion.clone().invert()))}function Os(i,e){let t=e.s>0?i.arm:i.shield;t.position.copy(e.hand.position).applyQuaternion(e.elbow.quaternion).add(e.elbow.position),t.position.applyQuaternion(e.shoulder.quaternion).add(e.shoulder.position),t.position.applyQuaternion(i.spine.quaternion).add(i.spine.position)}function Tt(i,e,t,n){let s=i.spine.quaternion.clone().invert(),r=t.clone().sub(i.spine.position).applyQuaternion(s).sub(e.shoulder.position),o=e.elbow.position.length(),a=e.hand.position.length(),l=Vd(r.length(),Math.abs(o-a)+.001,o+a-1e-4),c=r.normalize(),h=new al(e.s*.8,-1,-.22);h.addScaledVector(c,-h.dot(c)).normalize();let d=(l*l+o*o-a*a)/(2*l),u=c.clone().multiplyScalar(d).addScaledVector(h,Math.sqrt(Math.max(0,o*o-d*d))),f=c.multiplyScalar(l).sub(u),g=e.shoulder.quaternion.clone(),y=e.elbow.quaternion.clone();Hd(e,u,f),e.shoulder.quaternion.slerp(g,1-n),e.elbow.quaternion.slerp(y,1-n),Os(i,e)}function zs(i,e,t,n,s=0,r=0){let o=Math.max(.052,.34-t-n),a=Vd(Math.hypot(o,e),.041,.34),l=Math.acos(Vd((a*a-.15**2-.19**2)/.057,-1,1)),c=-Math.atan2(e,o)-Math.atan2(.19*Math.sin(l),.15+.19*Math.cos(l));i.thigh.rotation.set(c,0,s,"ZXY"),i.knee.rotation.x=l,i.ankle.rotation.set(r-c-l,0,-s)}function gs(i,e=0,t=0,n=0,s=0){let{arm:r,weapon:o}=i,a=o==="Hammer",l=o==="Lance",c=o==="Staff"||o==="Scepter",h=o==="Greatsword",d=(a||h)&&i.guard==="None",u=d?.081:c?.267:.239,f=a?.598:c?.56:h?.57:.551,g=a?.036:c?.046:h?.052:.107,y=new al(u+.016*e,f+t*.048+s*.08,.123+(d?.056:0)-g*e);if(Tt(i,i.sides[1],y,1),r.rotation.set((a?.19:l?.75:c?.08:h?.17:.31)-n*(a?.59:.3)+s*.58,a?-.51:l?.38:-.17,(d?-.73:c?-.24:-.37)+.09*e,"YXZ"),d){let m=r.position.clone().add(new al(0,a?.141:.094,0).applyQuaternion(r.quaternion));Tt(i,i.sides[0],m,1)}else Tt(i,i.sides[0],new al(-.221,.544+.036*t,(i.guard==="None"?.077:.167)+e*g),1);i.shield.rotation.set(-.12-n*.28,-.32,.074*e)}Fe();Be();var Gd=new Map,M0=new jn({vertexColors:!0,metalness:.44,roughness:.29,fog:!1});M0.onBeforeCompile=i=>{i.vertexShader=`attribute float enamel; varying float lightVein;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lightVein=enamel;`),i.fragmentShader=`varying float lightVein;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 r=reflect(-normalize(vViewPosition),normal);
 float shine=smoothstep(.87,.996,abs(dot(r,normalize(vec3(.46,.79,.44)))));
 float strip=pow(max(0.,1.-abs(r.y+.28)),19.);
 float metal=smoothstep(.024,.23,max(diffuseColor.r,diffuseColor.b));
 outgoingLight+=metal*(.08+shine*.59+strip*.27)*mix(diffuseColor.rgb,vec3(.76,.87,1.),.27);
 outgoingLight+=lightVein*(1.28*diffuseColor.rgb+vec3(.035));
 #include <opaque_fragment>`)};var Wd={Sword:.442,Greatsword:.604,Hammer:.437,Lance:.746,Staff:.567,Scepter:.518};function Ch(i,e,t,n){if(e==="None")return;let s=e+n+t;Gd.has(s)||Gd.set(s,pb(e,t,n));let r=new tt(Gd.get(s),M0);return r.castShadow=!0,i.add(r),r}function pb(i,e,t){let n=e?14019583:12694492,s=e?7967926:8549015,r=e?2504278:3219519,o=1053474,a=e?14198117:13009240,l=e?1655419:5249653,c=[],h=[],d=[];function u(w,T,S,E){let M=new st(E);for(let v of[w,T,S])c.push(...v.map(P=>P*.001)),h.push(M.r,M.g,M.b),d.push(E===t?1:0)}function f(w,T,S,E,M){u(w,T,S,M),u(w,S,E,M)}function g(w,T=12,S="y",E=0,M=0,v=0){let P=([N,F],C)=>{let I=(C+.5)*Math.PI*2/T,B=F*Math.cos(I),z=F*Math.sin(I);return S==="y"?[E+B,M+N,v+z]:[E+B,M-z,v+N]};for(let N=1;N<w.length;N++)for(let F=0;F<T;F++){let C=w[N-1],I=w[N];f(P(C,F),P(I,F),P(I,F+1),P(C,F+1),I[2])}}function y(w,T,S,E,M=2,v=n){let P=w.map(([C,I])=>new be(C,I)),N=new Oa(new bo(P),{depth:S,bevelEnabled:!!M,bevelSize:M,bevelThickness:M,bevelSegments:1}),F=N.attributes.position;for(let C=0;C<F.count;C+=3){let I=[0,1,2].map(B=>[F.getX(C+B),F.getY(C+B),T+F.getZ(C+B)]);u(...I,C<N.groups[0].count?E:v)}N.dispose()}function m(w,T,S,E,M,v,P=t){let N=[w,T+M,S],F=[w+E,T,S],C=[w,T-M,S],I=[w-E,T,S],B=[w,T,S+v];u(I,C,B,P),u(C,F,B,P),u(F,N,B,P),u(N,I,B,P)}function p(w,T,S,E){m(w,T,S,30*E,42*E,10*E,a),m(w,T,S+6*E,22*E,33*E,12*E,o),m(w,T,S+11*E,16*E,26*E,15*E)}function b(w){return[...w,...w.slice(1,-1).reverse().map(([T,S])=>[-T,S])]}function x(w,T,S,E,M=6){for(let v=0;v<M;v++){let P=v*2*Math.PI/M,N=(F,C)=>[w+F*Math.cos(P)-C*Math.sin(P),T+F*Math.sin(P)+C*Math.cos(P),S];f(N(0,0),N(.58*E,-.052*E),N(E,0),N(.58*E,.052*E),t);for(let F of[-1,1])u(N(.44*E,0),N(.68*E,.17*E*F),N(.58*E,0),t)}}if(i==="Grip"){for(let w=0;w<4;w++){let T=w*17-26,S=33-Math.abs(w-1.7)*2;g([[T-8,15],[T-8,S-3,o],[T-5,S,r],[T+4,S,r],[T+7,S-2,s],[T+8,14,o]],10),y([[-13,T-5],[8,T-6],[15,T],[8,T+5],[-13,T+5]],S-2,2,r,1,s)}y([[-18,24],[-9,35],[15,21],[27,7],[19,-2]],25,8,r,2,s)}else if(i==="Kite"||i==="Round"){if(i==="Kite"){let w=b([[0,192],[84,146],[161,128],[145,-24],[96,-118],[0,-212]]);for(let[T,S,E,M]of[[1,26,r,6],[.96,44,n,3],[.87,56,a,2],[.83,61,l,3],[.72,66,r,2]])y(w.map(([v,P])=>[T*v,T*P]),S,7,E,M,s);for(let T of[-1,1]){y([[T*124,94],[T*84,-40],[T*20,-131],[T*65,-32]],75,3,s,2,n);for(let[S,E]of[[130,103],[119,-22],[82,-90],[55,125]])m(S*T,E,58,5,6,5,a)}}else g([[28,0],[28,148,r],[38,162,s],[49,166,n],[60,153,a],[59,141,o],[65,135,n],[65,125,s],[71,108,l],[72,0,r]],32,"z");x(0,18,80,95,e?6:8),p(0,18,82,.86)}else{let w=i==="Hammer",T=i==="Lance",S=i==="Greatsword",E=w?-198:T?-286:i==="Staff"?-359:S?-159:-109;g([[E-30,0],[E-12,21,s],[E,23,n],[E+6,16,a],[87,14,o],[91,19,s],[95,0,n]]);for(let M=E+9;M<80;M+=16)g([[M,15],[M+4,17,r],[M+9,17,4534852],[M+12,15,r]],10);for(let M of[E+9,-62,60,76])g([[M,15],[M+2,19,a],[M+7,19,s],[M+9,15,n]]);if(p(0,E-9,20,.39),w){g([[78,21],[95,25,n],[103,15,a],[257,18,r],[276,25,s],[283,25,a],[293,21,o],[313,36,n],[345,39,r],[471,32,s],[488,21,a],[515,0,n]]);for(let v=0;v<7;v++)g([[115+v*19,17],[119+v*19,19,s],[121+v*19,16,a]]);let M=[[0,85],[57,85,r],[66,94,a],[78,94,n],[84,81,s],[106,76,o],[112,81,t],[118,81,r],[139,102,s],[151,104,n],[164,94,s],[164,78,o],[174,76,n],[174,0,s]];g(M,8,"z",0,416),g(M.map(([v,P,N])=>[-v,P,N]).reverse().map(([v,P],N)=>[v,P,M[M.length-N]?.[2]]),8,"z",0,416);for(let v=0;v<8;v++){let P=v*Math.PI/4,N=(F,C)=>[F*Math.cos(P)-C*Math.sin(P),416+F*Math.sin(P)+C*Math.cos(P),175];f(N(9,0),N(33,-7),N(67,0),N(33,7),v%2?a:n)}m(0,416,176,19,23,5);for(let v of[-1,1]){let P=(F,C,I)=>[v*I,416+C,F],N=[[0,90],[64,0],[0,-90],[-64,0]];for(let F=0;F<4;F++){let C=N[F],I=N[(F+1)%4];for(let[B,z,L,O]of[[1,.8,76,n],[.8,.68,82,a],[.68,.43,88,l],[.43,0,94,t]]){let G=P(C[0]*B,C[1]*B,L),se=P(I[0]*B,I[1]*B,L),pe=P(I[0]*z,I[1]*z,L+6),_e=P(C[0]*z,C[1]*z,L+6);f(...v>0?[G,se,pe,_e]:[se,G,_e,pe],O)}}}}else if(i==="Staff"||i==="Scepter"){let M=i==="Staff",v=M?464:431;g([[80,16],[104,23,n],[122,14,a],[v-157,11,r],[v-145,20,s],[v-130,22,a],[v-108,18,l],[v-85,38,n],[v-73,36,a],[v-29,0,r]]);for(let P of[-1,1]){let N=M?[[0,-88],[46,-61],[79,-2],[79,46],[51,96],[74,81],[109,21],[98,-48],[48,-102]]:[[0,-98],[29,-57],[54,7],[89,44],[83,-28],[48,-89]];y(N.map(([F,C])=>[P*F,v+C]),-10,20,r,5,n),y(N.map(([F,C])=>[P*F*.94,v+C*.91]),16,2,a,1),m(P*79,v-19,20,11,27,8)}if(!M)for(let P=-2;P<=2;P++){let N=P*21;y([[N-8,v+35],[N*1.48,v+110-Math.abs(P)*14],[N+9,v+35]],-5,10,a,2,n)}g([[-64,0],[-22,37,t],[12,32,l],[67,0,t]],6,"y",0,v),p(0,v-91,36,.68)}else{T&&g([[76,21],[110,28,a],[137,16,s],[417,10,r],[444,19,n],[459,17,a],[474,23,s],[495,0,n]]);let M=T?470:93,v=Wd[i]*1e3-M,P=S?43:T?34:31,N=T?[[0,-23],[40,-4],[65,63],[26,38],[0,49]]:[[0,-26],[50,-6],[104,17],[127,52],[85,36],[45,19],[0,36]],F=S?1:.78;y(b(N).map(([B,z])=>[B*F,M+z*F]),-14,28,r,4,n);for(let B of[-1,1])m(B*(T?35:72)*F,M+(T?24:14)*F,19,8,9,6,a);let C=T?[[0,.34],[.32,1.21],[.44,.85],[1,0]]:[[0,1.08],[.14,1.22],[.22,.88],[.74,.72],[1,0]],I=[[-1,0],[-.68,9],[-.28,14],[-.13,11],[.13,11],[.28,14],[.68,9],[1,0]];for(let B of[-1,1])for(let z=1;z<C.length;z++)for(let L=1;L<I.length;L++){let O=(G,se)=>{let[pe,_e]=C[G],[Ae,Re]=I[se];return[B*Ae*P*_e,M+pe*v,B*Re*Math.min(1,_e*1.35)]};f(O(z-1,L-1),O(z-1,L),O(z,L),O(z,L-1),[n,s,r,t,l,s,n][L-1])}p(0,M+8,19,S?1.23:.92);for(let B=0;B<3;B++)m(0,M+55+24*B,16,7,9,3,B===1?a:t)}}let _=new Rt;for(let[w,T,S]of[["position",c,3],["color",h,3],["enamel",d,1]])_.setAttribute(w,new bt(T,S));return _.computeVertexNormals(),_}Fe();Be();nr();var Cr={p:"Pawn",n:"Knight",b:"Bishop",r:"Rook",q:"Queen",k:"King"},mb={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B",k:"\u265A"},gb={p:"Sword",n:"Sword",b:"Staff",r:"Hammer",q:"Scepter",k:"Greatsword"},S0={Frost:"#2bcaff",Eclipse:"#af57ff",Jade:"#1ee5a6",Amethyst:"#b181ff",Sun:"#ffbf44",Rose:"#ff68ac",Ember:"#ff6b2c",Ivory:"#fff2cf",Crimson:"#f0243f"},Kd=i=>({dye:i[0]==="w"?"Frost":"Eclipse",weapon:gb[i[1]],crest:"Original",shield:i[1]==="p"?"Kite":i[1]==="r"?"Round":"None",size:100,name:""}),Tn={items:[],active:{}},Xd;function _b(){let i=Ts("crownModels");i!==Xd&&(Xd=i,Tn=Dt("crownModels",{items:[],active:{}}))}var Ih=i=>(_b(),Tn.items.find(e=>e.id===Tn.active[i]&&e.key===i)||Kd(i)),qd=(i,e)=>o0(i,e,[Kd(Xt)[i]]),w0=i=>S0[i.dye],Xt="wr",on;function T0(i,e,t){function n(){e(Xt,on)}function s(){let r=(h,d,u)=>"<label>"+d+'<select id="'+h+'">'+u.map(f=>{let g=qd(h,f);return'<option value="'+f+'"'+(on[h]===f?" selected":"")+(g&&on[h]!==f?" disabled":"")+">"+(g?"\u{1F512} "+f+" \xB7 "+g:f)+"</option>"}).join("")+"</select></label>";i.innerHTML=`<div class="rail"><small>ARMORY</small><button data-mode="">\u2190 Menu</button></div>
 <div class="levels">${["Frost","Eclipse"].map((h,d)=>'<button data-team="'+"wb"[d]+'" aria-pressed="'+("wb"[d]===Xt[0])+'">'+h+"</button>").join("")}</div>
 <div class="classes">${Object.keys(Cr).map(h=>'<button data-piece="'+h+'" aria-label="'+Cr[h]+'" title="'+Cr[h]+'" aria-pressed="'+(Xt[1]===h)+'">'+mb[h]+"</button>").join("")}</div>
 <div class="rail"><h1>${Cr[Xt[1]]}</h1><button id="march">\u25B6 Walk</button></div>
 <div class="swatches">${Object.entries(S0).map(([h,d])=>{let u=qd("dye",h);return'<button class="'+(u?"locked":"")+'" aria-label="'+h+" armor"+(u?", locked. "+u:"")+'" title="'+h+(u?" \xB7 "+u:"")+'" data-dye="'+h+'" style="--dye:'+d+'" aria-pressed="'+(on.dye===h)+'"></button>'}).join("")}</div>
 <div class="fields">${r("weapon","Weapon",["Sword","Greatsword","Lance","Hammer","Staff","Scepter"])}${r("crest","Helmet",["Original","Wings","Horns","Halo"])}${r("shield","Guard",["None","Kite","Round"])}
 <label>Build<input id="size" type="range" min="85" max="115" value="${on.size}"></label></div>
 <input id="design" aria-label="Design name" maxlength="24" placeholder="Name your design">
 <div class="rail actions"><button class="primary" id="save">Save & equip</button><button id="restore">Default</button></div>
 <div class="rail"><select id="saved" aria-label="Saved designs"><option value="">My designs (${Tn.items.length})</option></select><button id="remove">Delete</button></div>
 <span id="notice" role="status">Win campaign battles and daily challenges to unlock more.</span>`;let o=h=>i.querySelector("#"+h),a=o("saved");for(let h of Tn.items)a.add(new Option(Cr[h.key[1]]+" \xB7 "+h.name+(Tn.active[h.key]===h.id?" \u2713":""),h.id));a.value=on.id||"",o("remove").disabled=!on.id,o("design").value=on.name,o("design").oninput=h=>on.name=h.target.value;function l(h,d=Ih(h)){Xt=h,on={...d},s(),n()}a.onchange=()=>{let h=Tn.items.find(d=>d.id===a.value);h?l(h.key,h):l(Xt,Kd(Xt))},i.querySelectorAll("[data-team]").forEach(h=>h.onclick=()=>l(h.dataset.team+Xt[1])),i.querySelectorAll("[data-piece]").forEach(h=>h.onclick=()=>l(Xt[0]+h.dataset.piece)),i.querySelectorAll("[data-dye]").forEach(h=>h.onclick=()=>{let d=qd("dye",h.dataset.dye);if(d){o("notice").textContent="\u{1F512} "+h.dataset.dye+" \xB7 "+d+" to unlock it.";return}on.dye=h.dataset.dye,s(),n()});for(let h of["weapon","shield","crest","size"])o(h).oninput=d=>{on[h]=h==="size"?Number(d.target.value):d.target.value,n()};o("march").onclick=t;let c=()=>{Wt("crownModels",Tn),Xd=Ts("crownModels")};o("save").onclick=()=>{let h=on.name.trim()||on.dye+" "+Cr[Xt[1]],d=Tn.items.find(g=>g.key===Xt&&g.name===h),u=d?.id||Date.now().toString(36),f={...on,name:h,id:u,key:Xt};d?Object.assign(d,f):Tn.items.push(f),Tn.active[Xt]=u,c(),l(Xt,f),o("notice").textContent="Equipped for "+(Xt[0]==="w"?"Frost":"Eclipse")+" \xB7 "+Cr[Xt[1]]+". Rename to save a copy."},o("restore").onclick=()=>{delete Tn.active[Xt],c(),l(Xt)},o("remove").onclick=()=>{if(on.id){if(o("remove").textContent==="Delete"){o("remove").textContent="Confirm";return}Tn.items=Tn.items.filter(h=>h.id!==on.id),Tn.active[Xt]===on.id&&delete Tn.active[Xt],c(),l(Xt)}}}on={...Ih(Xt)},s(),n()}var Uo={};async function A0(){await Promise.all(["w","b"].flatMap(i=>[..."prnbqk"].map(async e=>{let t=i+e,[n,s]=await Promise.all([fetch("./assets/"+t+".bin").then(c=>{if(!c.ok)throw Error(t);return c.arrayBuffer()}),new Ga().loadAsync("./assets/"+t+".webp")]),r=new DataView(n).getUint32(0,!0),o=new Int16Array(n,4,r*8),a=new Rt,l=0;for(let[c,h]of[["position",3],["normal",3],["uv",2]]){let d=new Float32Array(h*r);for(let u=0;u<r;u++)for(let f=0;f<h;f++)d[h*u+f]=o[u*8+l+f]/28e3;a.setAttribute(c,new Ot(d,h)),l+=h}a.setIndex(new Ot(new Uint16Array(n,4+r*16),1)),s.anisotropy=4,s.colorSpace=kt,Uo[t]={geo:a,map:s}})))}async function P0(){let i=await fetch("./assets/board.bin");if(!i.ok)return;let e=await i.arrayBuffer(),t=new DataView(e),n=0;for(let s of"wb")for(let r of"prnbqk"){let o=t.getUint32(n,!0);n+=4,Uo[s+r].indices=new Ot(new Uint16Array(e,n,o),1),n+=o*2}}function R0(i,e){let t=Uo[i.key];if(e&&t.indices&&!t.proxy){t.proxy=new Rt;for(let[n,s]of Object.entries(t.geo.attributes))t.proxy.setAttribute(n,s);t.proxy.setIndex(t.indices)}i.mesh.geometry=e&&t.proxy?t.proxy:t.geo}var yb={wp:[.725,.397],wr:[.7,.469],wn:[.693,.427],wb:[.69,.422],wq:[.713,.431],wk:[.683,.425],bp:[.717,.441],br:[.697,.478],bn:[.688,.42],bb:[.696,.433],bq:[.714,.427],bk:[.7,.412]},fn=zt.smoothstep;function vb(i,e){let[t,n]=yb[i],s=Uo[i].geo,r=[];function o(d,u,f,g){let y=new yo;return d.add(y),y.position.set(u,f,g),r.push(y),y}let a=o(e,0,0,0),l=[-1,1].map(d=>{let u=o(a,.097*d,.425,0),f=o(u,.009*d,-.15,0),g=o(a,d*.142,t,0),y=o(g,d*(n*.65-.142),0,0),m=o(y,d*n*.245,0,0);return{thigh:u,knee:f,shoulder:g,elbow:y,hand:m,s:d}}),c=o(a,0,.45,0),h=o(c,0,.333,0);for(let d of l)c.add(d.shoulder),d.shoulder.position.y-=.45,d.ankle=o(d.knee,0,-.19,0);if(!s.attributes.skinIndex){let d=s.attributes.position;for(let g of[-1,1]){let y=new k,m=0;for(let p=0;p<d.count;p++)d.getX(p)*g>n*.89&&(y.add(new k().fromBufferAttribute(d,p)),m++);if(m){y.divideScalar(m);for(let p=0;p<d.count;p++){let b=d.getX(p)*g,x=fn(b,n*.46,n*.897);x!==0&&(d.setY(p,d.getY(p)-(y.y-t)*x),d.setZ(p,d.getZ(p)-y.z*x))}}}let u=new Uint16Array(d.count*4),f=new Float32Array(u.length);for(let g=0;g<d.count;g++){let y=d.getX(g),m=d.getZ(g),p=Math.abs(y),b=d.getY(g),x=y<0?1:6,_=g*4;if(b<.47){let T=(1-.84*Math.max(fn(Math.abs(m),.06,.095)*fn(b,.26,.32)*(1-fn(p,.048,.086)),fn(-m,.062,.105)*fn(b,.13,.21)))*fn(p,0,.048),S=(1-fn(b,.31,.46))*T,E=1-fn(b,.24,.31);u[_+1]=x,u[_+2]=x+1,f[_]=1-S,f[_+1]=S*(1-E),f[_+2]=S*E;let M=1-fn(b,.063,.13);u[_+3]=y<0?13:14,f[_+3]=f[_+2]*M,f[_+2]*=1-M}else{let w=fn(p,.123,.211)*(1-fn(Math.abs(b-t),.064,.132)),T=fn(p,n*.6,n*.697),S=fn(p,n*.795,n*.87);if(u[_+1]=x+2,u[_+2]=x+3,u[_+3]=x+4,f[_]=1-w,f[_+1]=w*(1-T),f[_+2]=w*T*(1-S),f[_+3]=w*S,u[_]=11,b>.765&&p<.138){let E=fn(b,.765,.824)*(1-fn(p,.1,.138));u[_+3]=12,f[_+3]=f[_]*E,f[_]-=f[_+3]}b<.55&&(u[_+3]=0,f[_+3]=f[_]*(1-fn(b,.47,.55)),f[_]-=f[_+3])}}s.setAttribute("skinIndex",new Ot(u,4)),s.setAttribute("skinWeight",new Ot(f,4))}return e.updateMatrixWorld(!0),{sides:l,spine:c,head:h,skeleton:new Ta(r)}}var Yd=new Map;function $d(i,e,t=!1){let n=i+e+(t?"_fall":"");if(Yd.has(n))return Yd.get(n);let s=new jn({map:Uo[i].map,side:Zt,roughness:.48,metalness:.16,fog:!1});return s.userData.burn={value:0},s.userData.power={value:1},s.onBeforeCompile=r=>{r.uniforms.burn=s.userData.burn,r.uniforms.power=s.userData.power,r.vertexShader=`varying vec3 restPoint;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
restPoint=position;`),r.uniforms.tint={value:new st(e)},r.uniforms.original={value:(i[0]==="w"?e==="#2bcaff":e==="#af57ff")?1:0},r.fragmentShader=`varying vec3 restPoint; uniform float burn; uniform float power; uniform vec3 tint; uniform float original;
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
 }`)},Yd.set(n,s),s}var xb=new Qn,bb=new dn(1,1,1,10),Mb=new dn(0,1,1,8),C0=new Uint8Array(4096*4);for(let i=0;i<4096;i++){let e=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5);C0.set([255,255,255,Math.round(255*(1-fn(e,9,32)))],i*4)}var Jd=new ts(C0,64,64);Jd.magFilter=Yn;Jd.needsUpdate=!0;var Sb=new wi(1.29,32),wb=new Mt({map:Jd,color:198425,transparent:!0,opacity:.66,depthWrite:!1}),Tb=[14848255,7793407].map(i=>new Mt({color:i})),E0=new Ti(1,.052,6,32),Zd=new Map;function Eb(i,e,t){if(!Zd.has(e)){let s=function(r,o,a,l,c,h,d,u,f=0){let g=new tt(r,{color:new st(o)});return g.position.set(a,l,c),g.scale.set(h,d,u),g.rotation.z=f,n.add(g),g},n=new vt;t(s),n.children.length&&us(n,"equipment"+e),Zd.set(e,n)}i.add(Zd.get(e).clone())}function I0(i,e){let t=i[1],n=w0(e),s=i[0]==="w",r=new vt,o=new vt;r.add(o);let{sides:a,spine:l,head:c,skeleton:h}=vb(i,o),d=new wa(Uo[i].geo,$d(i,n));r.dissolve=_=>{_>0&&d.material.userData.burn.value===0&&(d.material=$d(i,n,!0)),d.material.userData.burn.value=_},d.castShadow=!0,d.frustumCulled=!1,d.bind(h,new ct),o.add(d);let u=new vt,f=new vt,g=new vt;o.add(u,f,g);let y={p:.95,r:1.29,n:1.19,b:1.29,q:1.37,k:1.46}[t];o.scale.set(y*e.size/100,y,y),Object.assign(r,{t,key:i,dye:n,body:o,arm:u,shield:f,base:g,sides:a,mesh:d,spine:l,head:c,guard:e.shield,legs:a.map(_=>_.thigh),weapon:e.weapon});let m=s?14872063:11577036,p=s?5267847:4470102,b=new tt(Sb,wb);b.rotation.x=-Math.PI/2,b.position.y=.009,b.scale.set(.35,.32,1),r.add(b),r.shadow=b;let x=new tt(E0,Tb[Number(s)]);return x.rotation.x=Math.PI/2,x.position.y=.014,x.scale.setScalar(.296/y),g.add(x),Eb(c,n+e.crest+i[0],_=>{for(let w of[-1,1]){if(e.crest==="Wings")for(let T=0;T<4;T++)_(xb,T%2?m:n,w*(.098+T*.018),.906+T*.018,-.02,.023,.105,.034,-w*(.3+T*.21));e.crest==="Horns"&&(_(bb,p,w*.118,.908,0,.036,.116,.036,-w*1.12),_(Mb,m,w*.171,.99,0,.038,.155,.037,-w*.19))}e.crest==="Halo"&&(_(E0,n,0,1.054,0,.155,.155,.155).rotation.x=1.37)}),c.children[0].position.y=-.783,Ch(u,e.weapon,s,n),r.glove=Ch(u,"Grip",s,n),a[1].hand.scale.x=.19,Ch(f,e.shield,s,n),t==="r"&&f.scale.set(1.46,1.75,1),r.power=_=>{d.material=$d(i,n,!0),d.material.userData.power.value=_,r.spent||(r.spent=u.children[0].material.clone(),u.children[0].material=r.spent),r.spent.color.setScalar(.065+.935*_)},r.tip=Wd[e.weapon],gs(r),r}Fe();Be();var Uh=jh(Lh());Fe();Be();Fe();Be();var Pb=new k(0,1,0),Hs=zt.smoothstep,Rb=matchMedia("(prefers-reduced-motion: reduce)");function L0(i,e){for(let t of e){let n=t.last?.07:.044,s=(i-t.at)/n;if(Math.abs(s)<1)return i-n*s*(1-s*s)**2*(t.last?.88:.55)}return i}var Cb={level:[.33,1,.39,-.19,.1],siege:[.12,1.04,.49,-.35,.06],vault:[-.22,1.13,.56,-.22,.02],low:[-.31,1.08,.31,-.25,.05],speed:[.29,1.05,-.62,.39,.085],hero:[-.26,1.09,.7,-.37,.06],spell:[.4,1.14,.79,-.48,.08],sky:[.69,1.19,-1.04,.56,.01],orbit:[.27,1.13,1.12,-.56,.08],flank:[.06,1.02,-.73,.42,.05],high:[.89,1.14,.42,-.27,.11],storm:[-.1,1.15,-.95,.48,.025]};function D0(i,e,t,n,s){let{a:r,d:o,plan:a}=i,[l,c,h,d,u]=Cb[a.camera],f=Rb.matches||a.reduced,g=Hs(e,0,.097)*(1-Hs(e,.917,1)),y=Hs(e,.54,.712)*(1-Hs(e,.726,.806)),m=Hs(e,.722,.826),p=Hs(e,.849,.915),b=f?0:(d+h*Hs(e,.09,.85)+.06*Math.sin(e*8))*a.flip,x=t.mid.clone(),_=t.liftA+t.liftD,w="bqrk".includes(r.t)||"bqkr".includes(o.t);x.y+=.042*y-.026*m+(w?.123:.034),x.lerp(r.position.clone().setY((a.victory==="raise"?.735:.587)*r.body.scale.y),p);let T=Math.max(r.body.scale.y+t.liftA,o.body.scale.y+t.liftD),S=1.19+.29*_,E=Math.max((w?2.65:2.4)*T,(r.position.distanceTo(o.position)+S)*1.74/n.aspect),M=Math.max(r.body.scale.y*(a.victory==="raise"?2.83:2.42),1.84/n.aspect),v=zt.lerp(E*c*(1-u*y+.09*m),M,p),P=t.side.clone().negate().applyAxisAngle(Pb,b),N=x.clone().addScaledVector(P,v);if(N.y+=f?.43:Math.max(-x.y+.17,l+.28*_+.39*m-.52*p),!f&&!t.miss&&t.age>=0){let F=(1-Hs(t.age,0,.038))*(t.heavy?.041:t.last?.026:.012);N.addScaledVector(t.axis,Math.cos(382*e)*F),N.y+=F*Math.sin(457*e)}return n.position.lerp(N,g),s.lerp(x,g),g}Fe();Be();Fe();Be();var jd=jh(Lh());Fe();Be();var Qd=new Map;function Vn(i,...e){let t=["spine","arm"].map((s,r)=>{let o=e.flatMap(a=>new bn().setFromEuler(new $n(...a.slice(r*3,r*3+3),"YXZ")).toArray());return new ss(s+".quaternion",[0,.36,.68,1],o)}),n=new Ha(i,1,t);Qd.set(i,n.tracks.map(s=>s.createInterpolant()))}Vn("cut",[0,.08,0,.4,0,-.4],[-.15,.84,-.26,-.65,0,-1.5],[.25,-.6,.13,1.2,0,.24],[.15,-.9,.28,1.6,0,1.1]);Vn("reverse",[0,-.2,0,.38,0,-.4],[.1,-.88,.23,1,0,1.47],[.2,.43,-.12,1.46,0,-.34],[.08,.71,-.23,1.1,0,-1.27]);Vn("low",[.1,.1,0,.8,0,-.41],[.46,.65,-.22,2.33,0,-.78],[.32,-.45,.12,1.12,0,.22],[-.14,-.75,.1,.3,0,.7]);Vn("point",[0,0,0,.49,0,-.4],[-.16,.61,-.09,1.55,0,-.34],[.39,-.56,.04,1.48,0,.09],[.25,-.48,.12,1.61,0,.08]);Vn("overhead",[0,0,0,.26,0,-.3],[-.4,.38,-.12,-1.1,-.3,-.62],[.51,-.3,.24,1.8,0,.03],[.67,-.44,.19,2.29,0,.03]);Vn("ram",[.16,0,0,.3,0,-.6],[.33,-.46,-.2,.15,.3,-.9],[.37,.43,.17,.22,.4,-1],[.26,.61,.17,.36,.2,-.9]);Vn("invoke",[0,.1,0,.08,0,-.31],[-.22,.38,-.12,-.36,0,-.49],[.14,-.29,.06,.85,0,.12],[.21,-.38,.05,1.1,0,.17]);Vn("ascend",[0,0,0,.23,0,-.25],[-.24,-.39,.21,-.25,0,-1.2],[-.15,.25,.05,.09,0,-.15],[.11,.41,.02,.28,0,.05]);Vn("broken",[0,0,0,.4,0,-.4],[-.53,.17,.23,1.35,0,-.71],[.49,.07,.35,1.73,0,-1.4],[.37,-.11,.4,2,0,-1]);Vn("kneel",[0,0,0,.31,0,-.4],[-.08,-.2,.13,.86,0,-.31],[.24,.05,.13,1.25,0,-.61],[.41,.04,.09,1.46,0,-.57]);Vn("salute",[.2,-.28,.1,1,0,-.7],[-.09,.21,-.09,.41,0,.1],[-.14,.17,-.05,.01,0,.25],[0,0,0,.12,0,.1]);Vn("land",[.36,-.41,.22,1.7,0,-.65],[.49,-.69,.23,2,0,-1],[.23,-.48,.14,1.44,0,-1.06],[0,-.16,.07,.59,0,-.82]);Vn("lower",[.2,-.25,.1,.85,0,.5],[.14,.33,-.04,1.55,0,-.6],[.05,.24,-.04,2.27,0,-.4],[0,.17,0,2.16,0,-.4]);Vn("raise",[.1,.14,.12,.72,0,-.63],[-.01,.21,-.1,.06,0,-.4],[-.25,.45,-.15,-.33,0,-.44],[-.18,.32,-.1,-.05,0,-.32]);var Ib={riposte:"reverse",staff:"reverse",spin:"reverse",cross:"reverse",rise:"low",joint:"low",sweep:"low",thrust:"point",dash:"point",punch:"point",pierce:"point",bash:"ram",charge:"ram",catch:"ram",vault:"overhead",crush:"overhead",slam:"overhead",cleave:"overhead",thunder:"overhead",dive:"overhead",seal:"ascend",nova:"ascend",storm:"ascend",duality:"ascend",meteor:"ascend",bind:"ascend"},N0=new bn;function Ir(i,e,t,n=1){let[s,r]=Qd.get(e);i.spine.quaternion.slerp(N0.fromArray(s.evaluate(t)),n),i.arm.quaternion.slerp(N0.fromArray(r.evaluate(t)),n)}function U0(i,e,t){let n=Ib[i]??(t?"invoke":"cut");return[t||!["cut","reverse","low"].includes(n)?n:e==="Lance"?"point":e==="Hammer"&&i==="cut"?"overhead":n,n,t?"invoke":"cut"].find(r=>Qd.has(r))}var ef=new Map,Lb={w:{storm:3586815,arcane:16761936,spark:15858431,trail:13759999,stone:9296639},b:{storm:16720966,arcane:12608511,spark:16738366,trail:7156060,stone:16068931}},_s=i=>Lb[i.key[0]],Db=i=>["bolt","blades","seal","chain","beam","nova","shatter","duality","storm","bind","burst","meteor","prism","lance","pierce"].includes(i),ys=i=>"kn".includes(i.t)?_s(i).storm:"qb".includes(i.t)?_s(i).arcane:i.t==="r"?_s(i).stone:_s(i).spark;function ut(i,e,t,n,s,...r){let o=ef.get(i)||[],a=r.map(([l,c,h,d,u,f,g=0],y)=>({at:l/100,actor:c,move:h,reply:d,angle:u*Math.PI/180,range:f,push:g,last:y===r.length-1}));o.push({id:i+"-"+(o.length+1),title:e,entrance:t,camera:n,victory:s,beats:a}),ef.set(i,o)}ut("pp","Infantry Duel","march","level","salute",[20,"d","cut","shield",-9,,.23],[34,"a","riposte","shield",6,,.12],[47,"d","thrust","parry",19,,.25],[58,"a","bash","shield",34,,.1],[72,"a","rise","ribs",46]);ut("pb","Warrior Against Magic","brace","siege","lower",[22,"d","bolt","shield",6,1.83],[39,"a","cut","ward",12],[54,"d","staff","shield",-11,,.18],[72,"a","thrust","focus",-28]);ut("nr","Thunder Against Stone","circle","vault","land",[22,"d","bash","sidestep",-38,,.34],[38,"a","dash","shield",-78,,.28],[52,"d","punch","duck",-106,,.5],[72,"a","vault","shoulder",-162]);ut("pp","The Shield Bind","brace","flank","lower",[22,"a","thrust","parry",12],[37,"d","riposte","duck",28,,.26],[54,"a","bash","shield",-4,,.08],[72,"a","cut","shoulder",-24]);ut("pp","Turning the Blade","flank","speed","raise",[21,"d","sweep","sidestep",-24,,.28],[35,"a","cut","shield",-43],[48,"d","cut","shield",-29,,.12],[59,"a","riposte","deflect",-12],[72,"a","thrust","focus",5]);ut("pn","Underdog Victory","ambush","speed","land",[21,"d","dash","sidestep",18,,.61],[36,"d","cut","shield",35,,.46],[55,"a","bash","parry",52,,.21],[72,"a","rise","ribs",72]);ut("pr","Giant Slayer","flank","low","salute",[24,"d","crush","evade",-26,,.24],[41,"a","cut","shield",-58],[54,"d","bash","sidestep",-87,,.19],[72,"a","joint","joint",-134]);ut("pq","Impossible Victory","brace","orbit","raise",[21,"d","bind","trapped",-5,2.03],[36,"a","riposte","ward",-18],[53,"d","blades","shield",-31,1.42],[72,"a","rise","focus",-57]);ut("pk","Fall of a Monarch","rush","hero","lower",[24,"d","thunder","shield",6,,.26],[41,"d","cleave","duck",21,,.41],[56,"a","riposte","deflect",36],[72,"a","thrust","ribs",48]);ut("np","Lightning Execution","rush","speed","lower",[21,"a","dash","shield",-16],[34,"d","thrust","evade",-31,,.22],[46,"a","cut","parry",-47],[57,"a","riposte","shield",-57],[72,"a","cross","ribs",-85]);ut("nn","Elite Sword Duel","circle","speed","land",[19,"a","dash","parry",19],[31,"d","riposte","deflect",38,,.26],[44,"a","spin","duck",59],[57,"d","rise","parry",87,,.26],[72,"a","cross","shoulder",116]);ut("nn","The Passing Cut","ambush","flank","salute",[20,"d","dive","sidestep",-26,,.48],[34,"a","thrust","deflect",-55],[48,"d","spin","parry",-74,,.35],[59,"a","rise","parry",-98],[72,"a","dash","ribs",-134]);ut("nn","Split Second","flank","high","raise",[22,"a","spin","parry",-28],[38,"d","dash","duck",6,,.52],[53,"d","cut","deflect",39,,.24],[72,"a","dive","focus",74]);ut("nb","Speed Against Sorcery","flank","siege","land",[19,"d","bolt","sidestep",22,2.47],[35,"d","bolt","evade",-12,1.87],[53,"a","dash","ward",14],[72,"a","spin","focus",49]);ut("nq","Arcane Blade Duel","rush","orbit","salute",[22,"d","blades","deflect",-27,2.21],[37,"d","blades","parry",-52,1.69],[54,"a","spin","ward",-71],[72,"a","thrust","ribs",-94]);ut("nk","Lightning Rebellion","circle","storm","lower",[21,"d","thunder","parry",34,,.34],[36,"a","rise","deflect",59],[52,"d","cleave","sidestep",81,,.27],[72,"a","dash","focus",126]);ut("bp","Celestial Judgment","invoke","high","salute",[22,"d","thrust","ward",-7,,.58],[38,"a","seal","snare",-22,1.64],[54,"d","cut","ward",-25,,.39],[72,"a","burst","ribs",-12,1.93]);ut("bn","Magic Against Speed","ambush","speed","lower",[23,"d","dash","ward",25,,.72],[38,"a","staff","parry",53,,.47],[54,"a","seal","stagger",64,1.54],[72,"a","beam","focus",86,2.36]);ut("bb","Sorcerer's Duel","float","orbit","raise",[22,"d","bolt","ward",-12,2.25],[37,"a","seal","absorb",-26,1.92],[54,"d","beam","clash",-43,2.37],[72,"a","duality","focus",-64,2.23]);ut("br","Breaking the Fortress","charge","low","raise",[19,"a","bolt","shield",6,2.23,.16],[34,"d","bash","ward",19,,.58],[51,"a","chain","trapped",29,1.52,.44],[72,"a","beam","shoulder",34,2.08,.28]);ut("bq","Battle of Supreme Magic","float","spell","salute",[18,"d","blades","ward",18,2.47],[32,"a","beam","absorb",32,2.24],[46,"d","prism","clash",48,2.56],[57,"a","seal","ward",55,1.83],[72,"a","meteor","focus",71,2.43]);ut("bk","Divine Reckoning","brace","storm","raise",[23,"d","storm","ward",-27,2.09],[42,"d","thunder","absorb",-33,,.38],[56,"a","bind","snare",-49,1.82],[72,"a","lance","focus",-62,2.56]);ut("rp","Fortress Crush","march","low","raise",[23,"d","cut","shield",11,,.21],[42,"a","bash","shield",16],[57,"d","thrust","shield",24,,.11],[72,"a","crush","shoulder",29]);ut("rn","Stopping the Lightning","ambush","flank","land",[21,"d","dash","shield",-29,,.64],[38,"d","spin","shield",-61,,.45],[54,"a","catch","trapped",-75,,.32],[72,"a","sweep","ribs",-88]);ut("rb","Stone Against Magic","brace","siege","lower",[21,"d","bolt","shield",-8,2.38],[37,"d","beam","shield",-14,1.7],[54,"a","bash","ward",-19],[72,"a","slam","ribs",-28]);ut("rr","Clash of Titans","charge","low","raise",[22,"a","bash","shield",-6,,.39],[36,"d","punch","shield",8,,.33],[48,"a","punch","shield",18,,.12],[59,"d","charge","shield",22,,.35],[72,"a","crush","shoulder",34]);ut("rr","The Broken Wall","march","hero","land",[23,"d","bash","shield",16,,.28],[39,"a","sweep","shield",-3],[55,"a","charge","stagger",-22],[72,"a","slam","ribs",-43]);ut("rq","Fortress Breakthrough","rush","storm","salute",[18,"d","blades","shield",18,2.59],[35,"d","nova","shield",31,1.91],[53,"a","charge","ward",45],[72,"a","bash","ribs",49]);ut("rk","Siege of the Throne","march","hero","raise",[21,"d","storm","shield",-7,2.6],[39,"d","thunder","shield",-24,,.24],[58,"a","punch","parry",-32],[72,"a","cleave","shoulder",-43]);ut("qp","Royal Arcane Execution","invoke","level","lower",[22,"a","seal","shield",8,1.96],[39,"d","thrust","ward",16,,.58],[53,"a","bind","snare",25,1.62],[72,"a","pierce","focus",31,1.29]);ut("qn","Arcane Trap","ambush","high","salute",[21,"d","dash","ward",-33,,.65],[39,"d","spin","evade",-68,,.49],[55,"a","chain","trapped",-81,1.76,.23],[72,"a","burst","ribs",-88,2.34]);ut("qb","Supreme Sorcery","float","orbit","raise",[21,"d","beam","absorb",23,2.27],[34,"a","blades","ward",43,1.83],[49,"d","bolt","clash",66,2.23],[59,"a","prism","ward",79,2.01],[72,"a","nova","focus",94,2.13]);ut("qr","Magic Against the Fortress","float","sky","lower",[22,"d","charge","evade",-27,,.62],[37,"a","blades","shield",-62,1.96,.32],[54,"a","prism","stagger",-94,2.32],[72,"a","burst","shoulder",-119,1.87]);ut("qq","Battle of Empresses","sky","sky","raise",[21,"d","prism","ward",-23,2.45],[39,"a","blades","absorb",-45,2.14],[55,"d","duality","clash",-68,2.47],[72,"a","nova","focus",-94,2.42]);ut("qq","Orbit of Crowns","sky","orbit","salute",[19,"a","blades","ward",22,1.92],[33,"d","bind","snare",46,2.27],[47,"a","shatter","clash",68,2.57],[59,"d","beam","absorb",82,2.21],[72,"a","prism","ribs",105,1.83]);ut("qk","Fall of the Thunder Emperor","float","storm","raise",[24,"d","storm","absorb",12,2.54],[42,"d","thunder","ward",36,,.47],[55,"a","prism","deflect",53,1.73],[72,"a","shatter","focus",76,2.48]);ut("kp","Royal Judgment","march","hero","salute",[25,"d","thrust","parry",-13,,.35],[44,"a","cut","shield",-18],[57,"a","rise","deflect",-27],[72,"a","thunder","shoulder",-32]);ut("kn","Thunder Sword Duel","ambush","speed","raise",[19,"d","dash","parry",25,,.57],[31,"d","riposte","deflect",47,,.49],[44,"a","cut","parry",62],[56,"d","spin","parry",87,,.37],[72,"a","thunder","ribs",104]);ut("kb","Thunder Against Celestial Magic","brace","storm","lower",[22,"d","seal","parry",-7,2.1],[39,"d","beam","deflect",-18,1.72],[55,"a","storm","ward",-31,1.44],[72,"a","thunder","focus",-39]);ut("kr","Clash of Giants","charge","low","land",[21,"d","bash","parry",21,,.43],[36,"a","thunder","shield",37],[53,"d","crush","deflect",48,,.27],[72,"a","cleave","shoulder",61]);ut("kq","Storm Against Arcane Power","flank","hero","raise",[19,"d","blades","deflect",-18,2.43],[34,"d","prism","parry",-33,2.17],[49,"a","storm","ward",-45,1.89],[59,"a","storm","stagger",-52,1.5],[72,"a","thunder","focus",-59]);ut("kk","Battle of Monarchs","march","storm","salute",[19,"a","thunder","parry",12],[32,"d","cleave","deflect",24,,.34],[45,"a","riposte","parry",39],[57,"d","storm","absorb",48,1.84],[72,"a","thunder","shoulder",58]);function tf(i,{preview:e=!1,ordinal:t=0,important:n=!1,options:s=localStorage}={}){let{a:r,d:o}=i,a=r.t+o.t;if(o.t==="k"&&!e)throw Error("Kings are preview opponents only");let l=ef.get(a);if(!l)throw Error("Unknown duel "+a);let c=l[t%l.length],h=i.from.distanceTo(i.to),d=jd.default.tier(r.t,o.t,h,n),u=["3200","2100"].includes(s.speed),f=Number(s.playback)||1,g=jd.default.battle(d,u,f),y=s.effects==="low"||s.quality==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches,m=c.beats.map(b=>{let x=i[b.actor],_=x===r?o:r,w=["bash","charge","catch"].includes(b.move),T=w&&x.guard!=="None",S=w&&!T?"punch":b.move,E=b.reply==="shield"&&_.guard==="None"?"parry":b.reply,M=Db(S),v=["sidestep","duck","evade"].includes(E),P=x.weapon==="Hammer"||x.t==="r";return{...b,source:x,victim:_,move:S,reply:E,magic:M,miss:v,heavy:P,shieldDrive:T,clip:U0(S,x.weapon,M),sound:v?"air":M?"spell":P?"crush":E==="shield"?"guard":"steel",tint:M&&S!=="storm"?_s(x).arcane:ys(x)}}),p=Math.min(2.65,Math.max(1.44,h*.37)+(c.entrance==="circle"?.45:0));return{...c,beats:m,opening:p,duration:g,tier:d,reduced:y,preview:e,flip:r.key[0]==="b"?-1:1}}Fe();Be();var Dh=[[.0336,.7863,.0552,-.0832,1.2225,.1362,-.2401,1.112,.0762,-.3581,.9925,-.0536,-.4813,1.0393,.1302,.1094,1.1697,.1472,.318,1.1433,.1765,.2198,.9795,.2979,-.181,1.4519,.2106],[.0564,.7749,.0576,-.0805,1.204,.1453,-.2354,1.0915,.0839,-.3435,.9611,-.044,-.4693,.9908,.1415,.1117,1.1511,.1523,.3186,1.1102,.1754,.2213,.9468,.2979,-.1635,1.4393,.2177],[.0741,.7669,.0555,-.0746,1.1882,.157,-.2277,1.0751,.0923,-.3199,.9282,-.03,-.4395,.9345,.1618,.117,1.1349,.1586,.3181,1.0697,.1776,.2203,.9053,.2984,-.154,1.423,.2339],[.0802,.7666,.0473,-.0652,1.1821,.1701,-.2203,1.0732,.1029,-.2882,.9093,-.0135,-.3921,.8916,.1866,.1258,1.1271,.1644,.3178,1.0385,.1829,.2213,.8698,.2987,-.1443,1.4136,.2564],[.0693,.7744,.0344,-.0537,1.1886,.1812,-.2154,1.0886,.1159,-.2632,.9165,.0011,-.3431,.8796,.2094,.1359,1.129,.1659,.3194,1.0247,.1878,.2279,.8482,.2957,-.13,1.4175,.2763],[.0419,.7863,.0202,-.0433,1.2028,.1851,-.2145,1.1156,.1258,-.2801,.9521,.0074,-.3154,.9188,.2283,.1417,1.1325,.1588,.322,1.0228,.1804,.2408,.8416,.2889,-.1154,1.4293,.2887],[.0051,.791,.0096,-.0406,1.2119,.1791,-.223,1.1463,.1256,-.3522,1.0186,.0158,-.3488,1.0137,.2419,.1348,1.1234,.1447,.3202,1.0207,.1556,.2573,.8383,.2737,-.1092,1.4343,.2933],[-.0294,.7698,.0039,-.0534,1.1961,.165,-.2415,1.149,.1124,-.434,1.114,.03,-.3996,1.1293,.2531,.1124,1.0925,.1283,.3073,1.0095,.1169,.2721,.8266,.2453,-.1171,1.412,.2945],[-.0519,.7183,.0014,-.0824,1.1478,.1515,-.2723,1.1145,.0969,-.4575,1.1995,.0376,-.4402,1.2218,.262,.0804,1.04,.116,.279,.9835,.0667,.2779,.8053,.2059,-.1388,1.3551,.2982],[-.0649,.6542,7e-4,-.111,1.084,.1429,-.3022,1.0834,.0977,-.4522,1.225,.0479,-.4878,1.2663,.2674,.0514,.9756,.1088,.2361,.931,.0143,.2729,.7633,.1615,-.1607,1.276,.3122],[-.0742,.6009,3e-4,-.1254,1.0295,.1416,-.3153,1.0381,.0994,-.4578,1.1898,.0573,-.509,1.2304,.2739,.0354,.9192,.108,.197,.8624,-.0172,.2588,.6942,.1208,-.179,1.204,.3285],[-.0795,.5671,-.0018,-.124,.9931,.1474,-.3162,.9955,.109,-.4716,1.1362,.0758,-.5027,1.1553,.299,.0344,.8826,.1058,.1772,.8009,-.0282,.245,.6254,.0974,-.183,1.1665,.3334],[-.0776,.5546,-.0031,-.1143,.9774,.1568,-.3088,.9758,.1291,-.4743,1.1076,.1124,-.4864,1.1229,.3377,.0401,.8686,.1,.1662,.7682,-.0381,.2432,.5934,.0831,-.1653,1.1582,.3375],[-.0735,.5646,-.0013,-.095,.9845,.1679,-.2921,.9751,.1557,-.4641,1.0991,.1457,-.4788,1.1317,.369,.0533,.8771,.0945,.1661,.7791,-.0562,.2669,.612,.0582,-.1339,1.1699,.3466],[-.0736,.5994,.0046,-.0728,1.0182,.1764,-.2712,.999,.1774,-.4485,1.1149,.1643,-.485,1.1539,.3841,.0659,.9096,.0876,.1693,.8334,-.0813,.3074,.6889,.0247,-.0962,1.2112,.3491],[-.0759,.6495,.0145,-.0592,1.0727,.1744,-.257,1.0431,.1868,-.4411,1.1479,.1734,-.5047,1.196,.385,.0718,.9621,.0764,.1684,.9071,-.1044,.3437,.8089,-4e-4,-.0618,1.2778,.3342],[-.0783,.7038,.029,-.062,1.1379,.1601,-.2594,1.1038,.1726,-.4531,1.1893,.1585,-.5133,1.2435,.3697,.0717,1.0227,.0705,.1736,.9689,-.1076,.3732,.9443,-.0041,-.0573,1.3602,.2955],[-.082,.7506,.0481,-.0835,1.1993,.1334,-.2801,1.1605,.1225,-.483,1.2119,.0871,-.4895,1.2453,.3107,.067,1.0819,.0791,.2037,1.0066,-.0647,.3922,1.0715,.0423,-.1054,1.4426,.2227],[-.0846,.7888,.0716,-.1101,1.2477,.0962,-.2954,1.1938,.0408,-.495,1.1813,-.0303,-.4742,1.2213,.1913,.0571,1.1393,.1048,.2451,1.0584,.0488,.3813,1.2053,.154,-.1628,1.4999,.1355],[-.0853,.8176,.0942,-.132,1.2758,.0492,-.2826,1.1929,-.0545,-.4484,1.1053,-.1539,-.4709,1.1895,.0548,.0305,1.198,.1369,.2284,1.1593,.2029,.3027,1.3651,.2603,-.2005,1.5278,.0736],[-.0855,.839,.1108,-.138,1.2881,.0101,-.2255,1.1747,-.1303,-.3386,1.0312,-.2383,-.4332,1.1517,-.0719,-.016,1.256,.1666,.142,1.305,.2996,.1304,1.5301,.2811,-.2224,1.5341,.0429],[-.0889,.8552,.1215,-.1325,1.2965,-.0094,-.1519,1.1652,-.1598,-.2008,.984,-.2589,-.3621,1.113,-.1667,-.0714,1.2988,.1822,-7e-4,1.4158,.3445,-.0911,1.6054,.2604,-.224,1.5376,.0233],[-.0928,.864,.1258,-.1222,1.302,-.0165,-.0953,1.1645,-.1598,-.098,.9676,-.2389,-.2952,1.0745,-.2095,-.1068,1.3125,.1838,-.1885,1.3811,.3672,-.2883,1.5525,.2584,-.2174,1.54,.0159],[-.0919,.8652,.121,-.1092,1.3078,-.0078,-.055,1.1753,-.1478,-.0184,.9721,-.1967,-.2317,1.0402,-.2292,-.1283,1.3033,.1924,-.3166,1.2834,.2883,-.4269,1.4646,.2095,-.1998,1.5482,.0198],[-.0859,.8615,.114,-.1029,1.3098,.0078,-.0262,1.1895,-.1326,.0406,.9911,-.1672,-.1739,1.02,-.2328,-.146,1.2865,.2027,-.3488,1.2314,.2321,-.4996,1.3495,.1117,-.1839,1.5538,.0375],[-.0764,.8532,.1087,-.0966,1.3054,.0215,-.0067,1.1966,-.1204,.0773,1.0044,-.1529,-.1335,1.0037,-.2348,-.1508,1.265,.2105,-.3487,1.191,.1899,-.5071,1.2801,.0553,-.1721,1.5498,.0618],[-.0661,.8393,.1053,-.0821,1.2948,.0352,.004,1.1945,-.1152,.1031,1.0109,-.1539,-.1002,.979,-.2478,-.1315,1.239,.2212,-.3271,1.1707,.1751,-.4909,1.2666,.0521,-.163,1.5385,.0753],[-.0606,.8246,.1026,-.0626,1.2829,.0477,.0074,1.1866,-.1134,.1273,1.0195,-.1655,-.0625,.9465,-.2644,-.1019,1.2223,.2348,-.3038,1.1841,.182,-.4673,1.2994,.0762,-.1577,1.5259,.0606],[-.0614,.8182,.1083,-.046,1.2761,.0521,.0179,1.1722,-.1069,.1567,1.0183,-.1528,-.0068,.9162,-.271,-.09,1.2334,.2435,-.2956,1.2275,.1915,-.4401,1.3832,.1138,-.1636,1.5057,.0078],[-.0596,.8158,.1252,-.0425,1.2689,.046,.0468,1.1492,-.0878,.1881,.991,-.095,.0558,.895,-.2513,-.1182,1.2642,.2321,-.3236,1.2817,.1817,-.4124,1.4836,.1311,-.1867,1.4661,-.0447],[-.0521,.8033,.1425,-.0555,1.2491,.0358,.0675,1.1224,-.0592,.2004,.9622,-.0178,.0992,.8774,-.2015,-.1645,1.2763,.2009,-.3662,1.3187,.1505,-.365,1.5332,.0787,-.2225,1.419,-.0659],[-.0394,.7865,.1557,-.0672,1.2242,.0289,.0749,1.103,-.0442,.2003,.9549,.0417,.1302,.8552,-.1488,-.1921,1.2626,.1783,-.3882,1.2991,.1058,-.322,1.4638,-.0345,-.2477,1.3831,-.0658],[-.0324,.7781,.1615,-.0712,1.2095,.0191,.0775,1.0948,-.0513,.1965,.9608,.0625,.1524,.8254,-.1132,-.199,1.2363,.1702,-.3873,1.2129,.0752,-.3359,1.2694,-.1378,-.2553,1.3762,-.0518],[-.0325,.7707,.1632,-.0711,1.1969,.0076,.0788,1.0843,-.0631,.2007,.9584,.0565,.1671,.7971,-.0985,-.1955,1.2051,.1652,-.3701,1.1182,.0817,-.3797,1.061,-.137,-.2507,1.3745,-.0454],[-.034,.7616,.1592,-.0727,1.1844,-.0049,.0736,1.0691,-.0789,.2068,.9494,.035,.1774,.7803,-.1122,-.1933,1.1927,.1556,-.3652,1.0722,.1246,-.4314,.9519,-.0552,-.2434,1.3729,-.0473],[-.0338,.7603,.1546,-.0792,1.1811,-.0134,.0575,1.0596,-.0957,.2042,.9432,.0042,.1717,.773,-.1411,-.1856,1.1872,.1572,-.3592,1.0667,.1768,-.4712,.9217,.0442,-.2415,1.3792,-.0414],[-.0302,.7703,.1482,-.0952,1.1903,-.0155,.0303,1.0659,-.1104,.1896,.9452,-.0388,.1417,.7771,-.1823,-.181,1.1948,.1663,-.3541,1.0785,.2055,-.4927,.9205,.1219,-.253,1.3935,-.0285],[-.021,.7851,.1386,-.117,1.205,-.009,-.002,1.0849,-.1213,.1646,.9569,-.0908,.0925,.8003,-.2372,-.1784,1.2065,.1824,-.35,1.086,.2155,-.4947,.9244,.1513,-.2698,1.4129,-.0032],[-.0091,.7916,.1236,-.1373,1.2128,.006,-.0289,1.109,-.1271,.1316,.9717,-.1473,.0256,.8383,-.2961,-.1784,1.2003,.2024,-.3357,1.0582,.2116,-.4857,.9111,.1276,-.2863,1.4229,.0319],[4e-4,.7916,.103,-.1524,1.2147,.0255,-.0495,1.1367,-.1278,.0972,.9983,-.1938,-.0403,.8958,-.3413,-.1745,1.1727,.2207,-.3118,1.0119,.2024,-.4714,.8782,.1139,-.2813,1.4351,.0726],[-.0023,.8013,.0754,-.1593,1.2303,.0536,-.0828,1.1744,-.1231,.0599,1.0551,-.2253,-.0925,.9643,-.3657,-.146,1.1526,.238,-.2713,.9857,.199,-.4462,.8641,.1229,-.2535,1.4652,.1141],[-.0217,.825,.0465,-.1502,1.2637,.0784,-.1178,1.221,-.1149,.0208,1.1276,-.2458,-.131,1.0195,-.3739,-.1009,1.1583,.2406,-.2231,.9897,.1996,-.4226,.8953,.1498,-.2309,1.5046,.1396],[-.0501,.8514,.0321,-.1322,1.3001,.0851,-.141,1.2606,-.1113,-.0121,1.1726,-.255,-.1576,1.0515,-.3788,-.0627,1.1801,.2278,-.1953,1.0177,.1946,-.415,.9639,.1991,-.2131,1.5427,.1433],[-.075,.8668,.0417,-.1101,1.3256,.0695,-.1239,1.2752,-.124,-.0106,1.1614,-.2627,-.1701,1.0564,-.3838,-.0549,1.2054,.2178,-.2118,1.063,.2066,-.4321,1.0661,.2583,-.1973,1.5674,.1236],[-.0887,.8723,.061,-.0895,1.3348,.0448,-.0703,1.2588,-.1398,.0224,1.1052,-.253,-.1592,1.0426,-.3724,-.0827,1.2403,.2206,-.2641,1.1316,.2386,-.4742,1.1774,.3088,-.189,1.5705,.1007],[-.0905,.8764,.0751,-.0842,1.3362,.0255,-.0263,1.2353,-.1379,.0506,1.054,-.2172,-.134,1.0171,-.3425,-.125,1.2779,.2132,-.3211,1.2206,.2707,-.5159,1.3165,.3341,-.1885,1.5656,.0866],[-.0827,.8809,.0777,-.0931,1.3379,.0163,-.0151,1.2232,-.1288,.0565,1.0298,-.1791,-.1237,.9888,-.3094,-.1543,1.3111,.2059,-.354,1.3458,.2686,-.5424,1.4696,.2877,-.198,1.5642,.0807],[-.066,.8865,.0743,-.1002,1.3414,.0138,-.0183,1.224,-.1266,.0475,1.026,-.1655,-.1469,.987,-.2742,-.1518,1.3445,.2068,-.3375,1.4471,.2113,-.5342,1.5589,.2114,-.204,1.5646,.0896],[-.0497,.888,.0714,-.0949,1.3422,.0172,-.0294,1.227,-.1331,.0289,1.0274,-.1754,-.1885,1.0401,-.2366,-.1121,1.3407,.2167,-.2926,1.4477,.185,-.4832,1.5629,.1451,-.195,1.5609,.1111],[-.0349,.8834,.0688,-.0619,1.341,.025,-.0415,1.2309,-.1414,-.0151,1.0279,-.1974,-.2207,1.1219,-.203,-.0356,1.2981,.2198,-.2339,1.3714,.2012,-.4323,1.4561,.1332,-.1743,1.5519,.1263],[-.017,.8716,.0625,-.0299,1.3311,.0325,-.0631,1.2343,-.14,-.0897,1.0396,-.2203,-.2501,1.1931,-.1771,.0401,1.2599,.206,-.1535,1.2594,.2929,-.3359,1.2809,.1609,-.1537,1.5362,.1366],[.0043,.8411,.0535,-.0155,1.3007,.0542,-.1111,1.2214,-.1035,-.1773,1.06,-.2244,-.2949,1.2364,-.1456,.1071,1.2138,.1862,.0252,1.1105,.3525,-.16,1.0961,.2234,-.1406,1.5061,.1591],[.0264,.7954,.0456,-3e-4,1.2518,.0854,-.1541,1.1854,-.0256,-.2468,1.0818,-.186,-.3675,1.2402,-.0789,.164,1.1572,.1495,.2618,1.041,.2977,.049,.9834,.2468,-.1307,1.4558,.1847],[.0406,.7516,.0395,.0067,1.202,.1103,-.1708,1.137,.0421,-.2985,1.0839,-.1189,-.4619,1.1869,-.0012,.1888,1.1185,.1208,.3922,1.0735,.1616,.2117,.9538,.2271,-.1233,1.4013,.2157],[.0428,.7246,.0329,-.0015,1.1695,.1202,-.1822,1.097,.0704,-.3378,1.0641,-.0703,-.5327,1.1153,.0324,.1896,1.1076,.1108,.3999,1.1215,.0861,.2786,.9664,.1975,-.1259,1.3644,.2397],[.0366,.725,.024,-.0325,1.1649,.1138,-.2088,1.0826,.0636,-.3617,1.0404,-.0775,-.5625,1.0756,.0204,.1628,1.1176,.1055,.3729,1.1471,.0998,.2539,.9782,.1919,-.1579,1.3595,.2331],[.0267,.7535,.0152,-.0885,1.1861,.0944,-.2478,1.0982,.0093,-.3582,1.0454,-.1641,-.5499,1.0607,-.0451,.1052,1.1393,.1209,.3123,1.1359,.167,.1582,.9815,.2267,-.2221,1.3871,.1928],[.0099,.7971,.0156,-.1517,1.222,.0601,-.2558,1.1379,-.0898,-.2689,1.0581,-.286,-.469,1.0513,-.1808,.0128,1.1618,.1567,.1837,1.0959,.2638,-.0077,.9755,.2582,-.2912,1.429,.1378],[-.0178,.835,.0301,-.1919,1.2593,.0266,-.1883,1.193,-.1629,-.0916,1.0831,-.3165,-.3169,1.0639,-.3152,-.1045,1.177,.1851,-.0305,1.0589,.3452,-.2157,.958,.2634,-.3482,1.4552,.1011],[-.0541,.8546,.046,-.2064,1.2859,-8e-4,-.1,1.2356,-.163,.0662,1.1375,-.2513,-.1426,1.1014,-.3304,-.219,1.1921,.1749,-.2516,1.0581,.3362,-.4203,.9479,.2333,-.3972,1.4465,.0692],[-.0857,.8578,.0544,-.2073,1.296,-.019,-.0509,1.2474,-.1336,.143,1.1612,-.1364,-.0295,1.133,-.2799,-.2895,1.2066,.1403,-.3985,1.0708,.2617,-.5637,.9506,.1648,-.4184,1.4319,.0306],[-.1035,.8541,.0599,-.21,1.294,-.0243,-.038,1.2416,-.1111,.1496,1.1581,-.0574,.025,1.1428,-.2455,-.3218,1.2102,.1196,-.4733,1.0808,.1923,-.6415,.9607,.1002,-.4218,1.4317,.0081],[-.1101,.8461,.0641,-.2119,1.2862,-.0232,-.0333,1.2327,-.095,.1456,1.1464,-.0203,.0409,1.1319,-.2203,-.3389,1.2044,.1088,-.5085,1.0843,.1521,-.6693,.9522,.0634,-.4204,1.4306,-.0025],[-.1102,.8389,.0659,-.2077,1.2799,-.0205,-.0275,1.2249,-.0871,.1466,1.1288,-.0127,.0366,1.1211,-.2102,-.3413,1.2008,.1066,-.4957,1.0607,.1461,-.6514,.9282,.0491,-.4153,1.4268,-.0069],[-.1014,.8338,.0654,-.1974,1.276,-.0153,-.0218,1.2184,-.0914,.1533,1.1159,-.0291,.027,1.1136,-.2167,-.3257,1.1996,.1189,-.4591,1.0392,.1577,-.6135,.9093,.0555,-.4038,1.4254,-7e-4],[-.0807,.833,.0641,-.1854,1.275,-.0057,-.02,1.2176,-.1022,.1631,1.113,-.0782,.0019,1.1133,-.2369,-.2992,1.2027,.1433,-.427,1.0373,.1797,-.5867,.9132,.0782,-.3894,1.4268,.0232],[-.0498,.8433,.0606,-.1698,1.2836,.0133,-.0335,1.2274,-.1219,.1393,1.1121,-.1652,-.0638,1.1244,-.264,-.2372,1.2068,.1861,-.3899,1.0629,.2175,-.5485,.9334,.1212,-.3695,1.4401,.0598],[-.0205,.8547,.0552,-.1409,1.2969,.0457,-.0869,1.23,-.1356,.0424,1.1073,-.2509,-.1826,1.1218,-.2698,-.1226,1.2193,.2296,-.2733,1.0826,.2899,-.4348,.9525,.1994,-.36,1.4316,.0909],[.0043,.847,.0527,-.106,1.291,.072,-.1672,1.2031,-.0981,-.1023,1.0986,-.271,-.3197,1.0648,-.2183,.012,1.2218,.2179,-.0406,1.0753,.3621,-.2236,.9641,.2893,-.3406,1.393,.1253],[.0307,.801,.0548,-.0862,1.2399,.103,-.2159,1.1373,-.0113,-.2185,1.0671,-.2116,-.3943,.9708,-.1068,.0936,1.1845,.1705,.225,1.126,.3264,.0614,.9702,.3377,-.296,1.3754,.1789],[.0498,.732,.0556,-.0587,1.1657,.1474,-.2154,1.0618,.0763,-.2472,.992,-.1216,-.4018,.9017,.0165,.1394,1.134,.1613,.3389,1.2026,.1841,.3044,1.0113,.2999,-.2255,1.3445,.2371],[.0586,.6817,.0561,-.0306,1.1123,.1777,-.1904,.9984,.1335,-.2381,.9076,-.0523,-.3788,.8475,.1143,.1691,1.0996,.1581,.3319,1.2019,.0682,.3935,1.0367,.2099,-.16,1.3091,.2888],[.068,.665,.0579,-.0231,1.091,.192,-.1789,.967,.1644,-.2469,.8603,-.006,-.3598,.8026,.1813,.1731,1.0859,.1477,.3268,1.1532,.0178,.4155,.9989,.1574,-.1395,1.2891,.3145],[.0769,.6666,.0576,-.0243,1.0887,.1983,-.18,.9639,.1732,-.2659,.8489,.0169,-.3617,.7965,.2149,.1705,1.0782,.1492,.3349,1.1121,.0193,.4258,.9457,.1427,-.1491,1.2839,.3165],[.0813,.6747,.0561,-.0271,1.0933,.2026,-.1837,.9714,.1695,-.2797,.8578,.0181,-.3732,.8156,.2197,.169,1.0797,.1606,.3437,1.0978,.0415,.4173,.9132,.1496,-.157,1.2903,.3113]];var Je=k,Ri=bn,Ws=new Je(0,1,0),an=(i,e,t)=>zt.smoothstep(i,e,t),Bo=(i,e,t)=>1-an(Math.abs(i-e),0,t),En=zt.clamp,Gs=(i,e)=>i.body.localToWorld(e),Ub=(i,e,t)=>Math.sin(Math.PI*En((i-e)/(t-e),0,1)),Bb=i=>"bq".includes(i.t),Fb=i=>i.sides[1].elbow.position.length()+i.sides[1].hand.position.length(),Nn=i=>i.body.scale.y;function kb(i){let e=En(i,0,Dh.length-1.001),t=Math.floor(e);return Array.from({length:9},(n,s)=>new Je().fromArray(Dh[t],s*3).lerp(new Je().fromArray(Dh[t+1],s*3),e-t))}function Ob(i,e,t,n,s){if(!t)return;let r=i.weapon==="Hammer",o=r?new Je(0,.416,.174):new Je(0,i.tip,0),a=o.length(),l=i.sides[1],c=Fb(i)-.003,h=l.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),d=i.body.worldToLocal(e.clone()).sub(h),u=d.length()-En(d.length(),a-c,a+c);if(u!==0&&!s){let E=d.clone().setY(0),M=Math.sqrt(Math.max(0,(d.length()-u)**2-d.y**2));E.setLength((E.length()-M)*t),i.position.add(E.clone().multiply(i.body.scale).applyQuaternion(i.quaternion));for(let v of i.sides){let P=(v.s>0?.115:-.118)-Math.min(.102,E.z*.47);zs(v,P,Math.max(.056,-i.body.position.y/Nn(i)),v.s<0?.044*t:0,v.s*.11,v.s<0?.35*t:0)}}let f=i.sides[1],g=i.body.worldToLocal(e.clone()),y=f.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),m=g.clone().sub(y),p=m.length(),b=m.normalize(),x=En((p*p+c*c-a*a)/(2*p),-c,c),_=new Je(r?-.32:.72,n?.81:-.59,-.25);_.addScaledVector(b,-_.dot(b)).normalize();let w=y.addScaledVector(b,x).addScaledVector(_,Math.sqrt(Math.max(0,c*c-x*x)));Tt(i,f,w,t);let T=g.sub(i.arm.position).normalize(),S=new Ri().setFromUnitVectors(Ws,T);if(r){let E=new Je(0,-1,0).addScaledVector(T,T.y).normalize(),M=T.clone().cross(E).normalize();S.setFromRotationMatrix(new ct().makeBasis(M,T,E)),S.multiply(new Ri().setFromAxisAngle(new Je(1,0,0),-Math.atan2(o.z,o.y)))}i.arm.quaternion.slerp(S,t)}function zb(i,e,t,n){let s=i.sides[t?0:1],r=s.shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position),o=t?new Je(0,.018,.102).multiply(i.shield.scale).applyQuaternion(i.shield.quaternion):new Je,a=i.body.worldToLocal(e.clone()).sub(o).sub(r),l=s.elbow.position.length()+s.hand.position.length()-.001,c=En(a.y,-.94*l,.94*l),h=(a.y-c)*n;if(Math.abs(h)>1e-5){i.body.position.y+=h*Nn(i);let y=En(-i.body.position.y/Nn(i),0,.26);for(let m of i.sides)zs(m,.097*m.s,y,0,m.s*.068)}let d=Math.sqrt(l*l-c*c),u=new Je(s.s*-.28,0,1).setLength(d).setY(c).add(r);Tt(i,s,u,n);let f=t?O0(i):i.arm.getWorldPosition(new Je),g=e.clone().sub(f).multiplyScalar(n);i.position.add(g.setY(0))}function Vb(i,e,t){let n=e.shield,s=n.worldToLocal(Nh(i)),r=n.worldToLocal(i.arm.getWorldPosition(new Je)),o=new Je,a=0;for(let h=0;h<=6;h++){o.lerpVectors(s,r,h/6);let d=Math.max(Math.abs(o.x)/.16,Math.abs(o.y)/.19),u=(.102-o.z)*(1-an(d,1,1.65));a=Math.max(a,u)}if(!a)return;let l=new Je(0,0,1).applyQuaternion(e.quaternion),c=n.worldToLocal(n.getWorldPosition(new Je).add(l)).z;i.position.addScaledVector(l,a*(1-an(Math.abs(t),.049,.07))/c)}function Hb(i,e){let{block:t,attack:n,wind:s,recoil:r,dodge:o,finish:a,fall:l,step:c,frame:h,leap:d}=e,u=kb(h),f=u[5].clone().sub(u[2]),g=u[1].clone().sub(u[0]),y=i.t==="r",m=Bb(i),b=.41*En(-Math.atan2(f.z,f.x),-1.34,1.34)+.56*s-.78*n+.24*t+.65*o;i.spine.rotation.set(.52*g.z-.31*s+.41*n-.59*r+.76*o,b,-.18*s+.28*n+.53*o-.16*t,"YXZ"),i.head.rotation.set(-.16*n+.24*r-.43*o,-b*.68,-.22*o);let x=.047+En(.82-u[0].y,0,.29)*.14+.051*s+.041*t+.099*o+.044*r;i.body.position.set(0,(-x+d)*Nn(i),0),i.body.rotation.set(-1.53*l,0,l*.16),i.body.position.y+=(x+.129)*Nn(i)*l,i.base.visible=!1;for(let[T,S]of i.sides.entries()){let E=T?5:2,M=i.spine.quaternion.clone().invert(),v=u[E+1].clone().sub(u[E]).applyQuaternion(M),P=u[E+2].clone().sub(u[E+1]).applyQuaternion(M);Hd(S,v,P),Os(i,S);let N=S.s===1,F=(N?.107:-.099)+(N?.062:-.042)*n+c*S.s*.075,C=(N?Math.max(0,c):Math.max(0,-c))*.073+d*(N?.17:.02),I=Math.max(.055,.34-x-C),B=Math.min(.3399,Math.hypot(I,F)),z=Math.acos(En((B*B-.15**2-.19**2)/.057,-1,1)),L=-Math.atan2(F,I)-Math.atan2(.19*Math.sin(z),.15+.19*Math.cos(z));S.thigh.position.y=.425,S.thigh.rotation.set(L*(1-l*.85),0,S.s*.115),S.knee.rotation.x=z*(1-.9*l),S.ankle.rotation.x=-(L+z)*(1-l)}let _=new Je(y?.086:m?.249:.171,.605,.173);_.y+=s*(y?.29:.21)+m*.055+n*.06,_.x+=s*.079-n*.105,_.z-=s*.21,Tt(i,i.sides[1],_,.71+.27*s),Tt(i,i.sides[0],new Je(-.156+.12*t,.6+.12*t,.105+.195*t),.62+t*.38),i.shield.rotation.set(-.22*t,.18,-.21*t);let w=i.t==="k"||i.t==="q";i.arm.rotation.set(.4+n*1.6-s*(y?1.8:1.12)+r*.74,0,-.37+(w?1.81:.91)*n-.65*s,"ZXY"),a&&y&&i.guard==="None"&&(i.arm.rotation.x-=.58*s,Tt(i,i.sides[0],i.arm.position.clone().add(new Je(-.08,-.025,.01)),s*.93))}function k0(i,e){if(i.guard!=="None"||!["Greatsword","Hammer","Lance"].includes(i.weapon))return;let t=new Je(0,1,0).applyQuaternion(i.arm.quaternion),s=i.sides[0].shoulder.position.clone().applyQuaternion(i.spine.quaternion).add(i.spine.position).sub(i.arm.position).dot(t),r=i.weapon==="Greatsword"?-.081:En(s,.083,.153);Tt(i,i.sides[0],i.arm.position.clone().addScaledVector(t,r),e)}var O0=i=>i.shield.localToWorld(new Je(0,.018,.102)),Nh=i=>i.arm.localToWorld(i.weapon==="Hammer"?new Je(0,.416,.174):new Je(0,i.tip,0)),Gb=(i,e,t)=>1-an(i,e,t),nf=zt.lerp,ni=(i,e,t,n,s)=>an(i,e,t)*Gb(i,n,s),sf=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,B0=(i,e,t)=>2*Math.PI*an(i,e,t),z0=(i,e,t)=>{let n=En((i-e)/(t-e),0,1);return 4*n*(1-n)};function Wb(i){let{source:e,victim:t,reply:n,move:s}=i;if(i.range)return i.range;let r=n==="shield"?.3:n==="parry"?.33:n==="ward"?.39:.107,o=i.shieldDrive?.31:s==="punch"?.25:e.tip+.115;return i.miss?Nn(e)*o+Nn(t)*.36:Nn(e)*(o-(n==="joint"?.09:0))+r*Nn(t)}function qb(i,e){let{a:t,d:n,from:s,to:r,plan:o}=i,a=r.clone().sub(s).normalize(),l=o.opening,c=0,h=0,d=0,u=.078;for(let I of o.beats){let B=I.at-.009,z=an(e,u,B);l=nf(l,Wb(I),z),c=nf(c,I.angle*o.flip,z),h=nf(h,I.push,z),d+=Ub(e,u,B)*(I.actor==="a"?1:-1),u=I.at+.014}let f=an(e,0,.098),g=an(e,.894,1),y=a.clone().applyAxisAngle(Ws,c),m=y.clone().cross(Ws),p=i.defenderFrom??=n.position.clone();n.position.lerpVectors(p,r,f).addScaledVector(a,-h);let b=n.position.clone().addScaledVector(y,-l);t.position.lerpVectors(s,b,f);let x=0,_=0,w=0,T=0,S=0,E=0,M=ni(e,0,.105,.116,o.beats[0].at),v=o.entrance;(v==="circle"||v==="flank")&&t.position.addScaledVector(m,M*(v==="circle"?.58:-.37)*o.flip),(v==="charge"||v==="ambush")&&n.position.addScaledVector(a,M*.52),(v==="float"||v==="sky")&&(w=.34*ni(e,.07,.26,.74,.9)),v==="sky"&&(T=.41*ni(e,.09,.32,.72,.825)),v==="rush"&&t.position.addScaledVector(a,-M*.43);for(let I of o.beats){let B=e-I.at,z=I.source,L=I.victim;if(I.miss){let O=ni(B,-.093,-.009,.006,.078);L===t?x+=O:_+=O;let G=L===t?1:-1;L.position.addScaledVector(m,(I.reply==="duck"?.095:.43)*O*G*o.flip),I.reply==="evade"&&L.position.addScaledVector(y,-G*O*.26)}if(I.move==="vault"||I.move==="dive"){let O=z0(B,-.176,.065),G=(I.move==="vault"?.72:.43)*O;z===t?w+=G:T+=G,z.position.addScaledVector(m,O*.33*o.flip)}if((I.move==="spin"||I.move==="cross")&&(z===t?S+=B0(B,-.132,-.009):E+=B0(B,-.132,-.009)),!I.last&&!I.miss){let O=Bo(B,.034,.034)*(I.heavy?.139:.064);L.position.addScaledVector(y,L===t?-O:O)}}let P=En((e-.725)/.116,0,1),N={p:.34,r:.13,b:.31,k:.24,n:.51,q:.43}[n.t]*(t.t==="r"?1.72:1);n.position.addScaledVector(y,N*P*(2-P)),t.position.lerp(r,g);let F=n.position.clone().sub(t.position).normalize(),C=Math.atan2(F.x,F.z);return i.startYaw??=[t.rotation.y,n.rotation.y],t.rotation.y=sf(i.startYaw[0],C,f)+S,t.rotation.y=sf(t.rotation.y,t.key[0]==="w"?Math.PI:0,g),n.rotation.y=sf(i.startYaw[1],C+Math.PI,f)+E,{axis:y,side:m,gap:l,step:d,enter:f,leave:g,dodgeA:x,dodgeD:_,liftA:w,liftD:T,out:P}}function F0(i,e,t,n,s,r,o){let a=i.plan,l=e===i.a,c=0,h=0,d=0,u=0;for(let b of a.beats){let x=t-b.at;e===b.source?(h+=Bo(x,-.066,.054),c+=ni(x,-.064,-.006,.008,.075)):(!b.last&&!b.miss&&(d+=ni(x,-.084,-.009,.01,.069)),b.miss||(u+=Bo(x,.036,.036)*(b.last?1.27:.53)))}let f=ni(t,0,.087,.89,1),g=ni(t,.079,.15,.165,.26),y=a.entrance==="march"?Math.sin(t*55):a.entrance==="brace"?-.68:0,m=a.entrance==="rush"||a.entrance==="circle"?.44:0;l&&(n+=g*m);let p=l?2+68*an(t,.13,.765):1+67*an(t,.07,.686);Hb(e,{block:d,wind:h,attack:c,recoil:u,dodge:n,finish:t>.55,fall:o,step:r*.79+g*y*.48,leap:s/Nn(e),frame:p}),l&&a.entrance==="brace"&&(Tt(e,e.sides[0],new Je(-.11,.674,.25),g),e.spine.rotation.x+=.22*g);for(let b of a.beats){let x=t-b.at;if(b.source===e){let _=ni(x,-.117,-.058,.009,.066);if(!_)continue;if(Ir(e,b.clip,En(.68+x*5.65,0,1),_),b.magic){let w=["storm","seal","nova","meteor","duality","bind"].includes(b.move);Tt(e,e.sides[1],new Je(.19,w?.876:.72,.156),_),Tt(e,e.sides[0],new Je(-.18,w?.82:.685,.22),_)}b.shieldDrive?(b.move==="charge"&&(e.spine.rotation.z+=.32*_),Tt(e,e.sides[0],new Je(-.066,.643,.264),_)):b.move==="punch"&&(Tt(e,e.sides[1],new Je(.085,.648,.264),_),e.arm.quaternion.slerp(new Ri().setFromAxisAngle(Ws,-.3),_),Tt(e,e.sides[0],new Je(-.255,.562,.025),_)),(b.move==="vault"||b.move==="dive")&&(e.spine.rotation.z-=.43*h*_,Tt(e,e.sides[1],new Je(.2,.95,.04),h*_))}else{let _=ni(x,-.086,-.014,.011,.071);if(!_)continue;if(b.reply==="parry"||b.reply==="deflect"){Tt(e,e.sides[1],new Je(.142,.573,.207),_);let w=b.reply==="deflect"?-.89:-.7;e.arm.quaternion.slerp(new Ri().setFromUnitVectors(Ws,new Je(w,.69,.35).normalize()),_)}else if(b.reply==="ward"||b.reply==="absorb"||b.reply==="clash")Tt(e,e.sides[0],new Je(-.082,.71,.227),_),Tt(e,e.sides[1],new Je(.186,.767,.135),_),e.arm.rotation.x-=.31*_;else if(b.reply==="shield")Tt(e,e.sides[0],new Je(-.07,.638,.229),_),e.shield.rotation.set(-.1*_,.11*_,-.12*_);else if(["trapped","stagger","snare"].includes(b.reply))e.spine.rotation.x-=.29*_,e.arm.rotation.z-=.83*_;else if(b.last){let w=ni(x,-.085,-.019,.009,.061);Tt(e,e.sides[0],new Je(-.32,.49,.05),w),Tt(e,e.sides[1],new Je(.316,b.reply==="focus"?.83:.518,.071),w),e.arm.rotation.z-=.65*w}}}if(l&&a.entrance==="invoke"&&(Tt(e,e.sides[0],new Je(-.204,.828,.132),g),e.arm.rotation.z-=g*.77),s>0?e.shadow.scale.setScalar(.35/(1+s)):e.shadow.scale.set(.35,.32,1),!l&&t>.72){let b=an(t,.729,.86),x=z0(t,.726,.848),_=e.t==="r";Ir(e,_||e.t==="k"?"kneel":"broken",b,an(t,.72,.776));let w={p:.22,n:-.84,r:.06,k:-.21,b:.51,q:-.45}[e.t];e.body.rotation.z+=w*o,e.body.position.y+=x*{p:.086,n:.21,r:.005,k:.04,b:.16,q:.23}[e.t]*(i.a.t==="r"?1.72:1),_&&(e.body.position.y-=.14*Bo(t,.786,.055),e.spine.rotation.x+=.54*Bo(t,.795,.059)),e.t==="k"&&e.power(1-b)}if(l&&t>.755){let b=ni(t,.755,.822,.917,.99),x=a.victory;Ir(e,x,an(t,.755,.9),b);let _=x==="raise"||x==="salute";Tt(e,e.sides[1],new Je(_?.148:.26,x==="raise"?.896:_?.667:.531,.146),b),Tt(e,e.sides[0],new Je(-.204,.539,.129),b),e.head.rotation.x-=b*(_?.17:.035);let w=Bo(t,.868,.083),T={p:.19,n:.08,b:-.04,r:.26,q:-.14,k:.31}[i.d.t];e.head.rotation.x+=T*w,e.t==="p"&&Tt(e,e.sides[0],new Je(-.11,.692,.173),w),e.t==="r"&&(e.spine.rotation.x+=w*.22),e.t==="b"&&Tt(e,e.sides[0],new Je(-.21,.758,.122),w),e.t==="n"&&(e.arm.rotation.z-=.84*w),e.t==="q"&&(e.arm.rotation.z+=.54*w),e.t==="k"&&(e.spine.rotation.y+=.35*w)}if(f<1&&l||t<.087){let b=1-f;e.body.position.multiplyScalar(f),e.spine.quaternion.slerp(new Ri,b),e.head.quaternion.slerp(new Ri,b);for(let S of e.sides)for(let E of[S.thigh,S.knee,S.ankle])E.quaternion.slerp(new Ri,b);let x=e.arm.quaternion.clone(),_=e.shield.quaternion.clone(),w=e.sides.flatMap(S=>[S.shoulder,S.elbow]),T=w.map(S=>S.quaternion.clone());gs(e),w.forEach((S,E)=>S.quaternion.slerp(T[E],f)),e.arm.quaternion.slerp(x,f),e.shield.quaternion.slerp(_,f)}for(let b of e.sides)Os(e,b);k0(e,f*(1-o))}function Xb(i){let e=i.victim;switch(i.reply){case"shield":return O0(e);case"deflect":case"parry":return e.arm.localToWorld(new Je(0,Math.min(.243,e.tip*.66),0));case"ward":case"absorb":return Gs(e,new Je(0,.634,.4));case"clash":return i.source.position.clone().lerp(e.position,.5).setY((Nn(i.source)+Nn(e))*.32+(i.source.body.position.y+e.body.position.y)*.5);case"duck":return Gs(e,new Je(-.085,1.15,.11));case"evade":case"sidestep":return Gs(e,new Je(-.37,.77,.39));case"focus":return Gs(e,new Je(.132,.72,.102));case"joint":return Gs(e,new Je(.087,.34,.1));case"shoulder":return Gs(e,new Je(.104,.746,.089));case"ribs":return Gs(e,new Je(-.046,.53,.095));default:return Gs(e,new Je(.018,.615,.096))}}function V0(i,e){let{a:t,d:n,plan:s}=i,r=qb(i,e),{axis:o,side:a,step:l,dodgeA:c,dodgeD:h,liftA:d,liftD:u}=r,f=an(e,n.t==="r"?.78:.744,n.t==="r"?.872:.854);F0(i,t,e,c,d,l,0),F0(i,n,e,h,u,-l,f);let g=s.beats,y=0;for(;y<g.length-1&&e>(g[y].at+g[y+1].at)/2;)y++;let m=g[y],{source:p,victim:b,move:x,last:_,magic:w,miss:T}=m,S=e-m.at,E=Xb(m),M=ni(S,-.056,-.005,.006,.049);M>0&&!w&&(m.shieldDrive||x==="punch"?T||zb(p,E,m.shieldDrive,M):(Ob(p,E,M,["overhead","reverse"].includes(m.clip),T),k0(p,1))),m.reply==="shield"&&!w&&!m.shieldDrive&&x!=="punch"&&Math.abs(S)<.07&&Vb(p,b,S),S>=0&&i.lock!==y&&(i.lock=y,i.contact=E.clone()),S>=0&&E.copy(i.contact);let v=an(e,.832,.924);n.dissolve(v),n.visible=v<1,n.shadow.scale.multiplyScalar(1-v),n.shield.scale.set(n.t==="r"?1.46:1,n.t==="r"?1.75:1,1).multiplyScalar(1-an(e,.803,.87)),n.head.children[0].visible=e<.899,Kb(i,e,o,a);let P=t.position.clone().lerp(n.position,.5);return P.y=Math.max(Nn(t)+d,Nn(n)+u)*.513,{...r,...m,index:y,age:S,contact:E,mid:P,fall:f,liftA:d,liftD:u}}function Kb(i,e,t,n){let s=i.d,r=s.arm;if(e<.739)return;if(s.glove.visible=!1,s.sides[1].hand.scale.x=1,!i.drop){let T=r.getWorldPosition(new Je),S=r.getWorldQuaternion(new Ri),E=t.clone().addScaledVector(n,.76).normalize(),M=E.clone().cross(Ws).normalize(),v=new Ri().setFromRotationMatrix(new ct().makeBasis(M,E,Ws));i.drop={start:T,q:S,flat:v}}let{start:o,q:a,flat:l}=i.drop,c=En((e-.739)/.17,0,1),h=c*(2-c),d=s.weapon==="Hammer"?.53:.64,u=En(c/d,0,1),f=En((c-d)/(1-d),0,1),g=new Ri().setFromAxisAngle(n,Math.PI*2*u),y=a.clone().premultiply(g).slerp(l,an(u,.68,1)),m=Ws.clone().applyQuaternion(y),p=Nn(s),b={Hammer:.22,Staff:.39,Lance:.317,Greatsword:.19}[s.weapon]||.14,x=s.weapon==="Hammer"?.176:.046,_=p*(x+Math.max(-m.y*s.tip,m.y*b)),w=o.clone().addScaledVector(n,-.95*h).addScaledVector(t,.54*h);w.y=Math.max(_,o.y*(1-u*u)+_*u*u+.87*u*(1-u))+.083*Math.sin(f*Math.PI),r.position.copy(s.body.worldToLocal(w)),r.quaternion.copy(s.body.getWorldQuaternion(new Ri).invert().multiply(y)),r.scale.setScalar(1-an(e,.879,.927))}var Dr=k,Lr=new Dr(0,1,0),H0=new Dr(0,0,1),Fo=zt.smoothstep,Yb=zt.clamp,G0={transparent:!0,blending:Dn,depthWrite:!1,side:Zt};function W0(i){let e=new Nt,t=new st;function n(m,p,b){let x=new Ln(m,new Mt({...G0,opacity:b}),p);return i.add(x),x.frustumCulled=!1,x.instanceMatrix.setUsage(tl),x}let s=n(new dn(.78,1,1,5),148,.88),r=n(new Qn(1),72,.92),o=n(new Ti(1,.018,5,56),16,.76),a=new tt(new wi(1,40),new Mt({...G0,opacity:.18}));i.add(a);function l(m,p,b,x,_,w,T){e.position.copy(p),e.quaternion.copy(b),e.scale.set(x,_,w),e.updateMatrix(),m.setColorAt(m.count,t.set(T)),m.setMatrixAt(m.count++,e.matrix)}let c=(m,p)=>new bn().setFromUnitVectors(m,p.clone().normalize());function h(m,p,b,x,_=s){let w=p.clone().sub(m);l(_,m.clone().lerp(p,.5),c(Lr,w),b,w.length()*(_===s?1:.5),b,x)}function d(m,p,b,x,_,w=.06){let T=m;for(let S=1;S<=12;S++){let E=S/12,M=Math.sin(E*Math.PI)*w,v=m.clone().lerp(p,E);v.x+=M*Math.cos(37*S+_),v.y+=M*Math.sin(17*S+_),v.z+=M*Math.sin(63*S-_),h(T,v,b,x),T=v}}function u(m,p,b,x,_,w){let T=c(H0,p);if(l(o,m,T,b,b,b,x),!!w){l(o,m,T,b*.81,b*.81,b,x);for(let S=0;S<12;S++){let E=_*4+S*Math.PI/6,M=v=>new Dr(Math.cos(v),Math.sin(v),0).applyQuaternion(T).multiplyScalar(b*.82).add(m);h(M(E),M(E+Math.PI*(S%2?2/3:1/19)),.006,x)}}}function f(m,p,b,x,_,w){a.visible=!0,a.quaternion.copy(c(H0,p)),a.position.copy(m),a.scale.setScalar(b),a.material.color.set(x),u(m,p,b,x,_,w)}function g(m,p,b,x){for(let _=0;_<2;_++){let w;for(let T=0;T<=16;T++){let S=T*Math.PI/8+_*2+b*5,E=new Dr(Math.cos(S)*.36,.39+_*.28+Math.sin(S)*.145,Math.sin(S)*.36);E.multiplyScalar(m.body.scale.y).add(m.position),w&&h(w,E,x?.018:.01,p,T%2?s:r),w=E}}}function y(m,p,b,x,_,w,T){for(let S=0;S<w;S++){let E=T+2*Math.PI*S/w,M=m.clone().addScaledVector(b,Math.cos(E)*.69);M.y+=.79*Math.sin(E)+.23;let v=p.clone().sub(M).normalize();M.lerp(p,Fo(_,0,.92+.08*(S%3)/2));let P=M.clone().addScaledVector(v,w===1?-.67:-.43);h(P,M,.048,x,r),h(P,M,.011,16775661);let N=v.clone().cross(b).normalize();h(P.clone().addScaledVector(N,-.084),P.clone().addScaledVector(N,.084),.013,x)}}return(m,p,b)=>{let{source:x,victim:_,age:w,move:T,reply:S,contact:E,side:M,axis:v,tint:P,last:N}=b,F=Nh(x),C=Nh(_),I=m.plan.reduced,B=Fo(w,-.115,-.024)*(1-Fo(w,.003,.057)),z=Yb(1+w/.079,0,1);s.count=r.count=o.count=0,a.visible=!1;let L=w>=0?1-Fo(w,0,.115):0;for(let O of m.plan.beats){let G=p-O.at;if(G<-.045||G>.15)continue;let se=Fo(G,-.045,0)*(1-Fo(G,.079,.15));O.move==="chain"||O.move==="bind"?(g(O.victim,O.tint,p,se>.28),I||u(O.victim.position.clone().setY(.039),Lr,.61*se,O.tint,p,!1)):O.move==="seal"&&u(O.victim.position.clone().setY(.027),Lr,.67*se,O.tint,p,!0)}if(B>0){let O=ys(_);if((S==="ward"||S==="absorb")&&f(E,v,.54*B,O,p,!I),S==="clash"){let G=F.clone().lerp(E,z),se=C.clone().lerp(E,z);u(F,v,.38*B,P,p,!0),u(C,v,.37*B,O,-p,!0),h(F,G,.036,P),h(C,se,.038,O),I||d(C,se,.013,O,p*118)}if(["beam","prism","lance","duality","shatter","burst"].includes(T)){let G=F.clone().lerp(E,z);h(F,G,(T==="burst"?.083:.042)*B,P),h(F,G,.016*B,16775661),u(F,v,(N?.46:.23)*B,P,p,!I),I||d(F,G,.013,P,p*125,.135)}if((T==="blades"||T==="prism"||T==="pierce")&&y(F,E,M,P,z,T==="pierce"?1:I?3:6,p*5),T==="nova"||T==="meteor"||T==="duality"){let G=E.clone().addScaledVector(Lr,1.15);u(G,Lr,.76*B,P,p,!I),y(G,E,v,P,z,I?3:9,p*6)}if(T==="storm"||T==="thunder"||T==="meteor"){let G=F.clone().addScaledVector(Lr,2.84);d(G,F,.027*B,P,p*118,.23),T==="storm"&&d(F,F.clone().lerp(E,z),.022,P,p*78)}if("nk".includes(x.t)&&!b.magic&&(d(x.arm.getWorldPosition(new Dr),F,.015*B,P,p*253),x.t==="n"&&!I)){let G=x===m.a?1:-1;for(let se=0;se<12;se++){let pe=x.position.clone().addScaledVector(M,.21*Math.sin(se*6.7));pe.y+=.18+se*.067+Math.max(0,x.body.position.y),h(pe,pe.clone().addScaledVector(v,-G*B*(.32+se*.044)),.006,se%2?P:_s(x).trail)}}"nk".includes(_.t)&&["parry","deflect"].includes(S)&&d(_.arm.getWorldPosition(new Dr),C,.012*B,O,p*141)}if(L&&(b.heavy||T==="slam"||T==="nova"||T==="shatter"||T==="meteor")&&!b.miss){let O=E.clone().setY(.026);if(u(O,Lr,.06+(1-L)*(N?1.36:.74),P,p,!1),!I)for(let G=0;G<19;G++){let se=new Dr(Math.sin(G*2.4),0,Math.cos(G*2.4)),pe=O.clone().addScaledVector(se,(1-L)*(.38+G*.047));pe.y+=Math.sin(L*Math.PI)*(.12+G*.018),h(pe,pe.clone().addScaledVector(se,.14*L),.034*L,P,r)}}for(let O of[s,r,o])O.visible=O.count>0,O.visible&&(O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0)}}Fe();Be();function q0(i){let e={transparent:!0,blending:Dn,depthWrite:!1},t=64,n=new Uint8Array(t*t*4);for(let S=0;S<t*t;S++){let E=Math.hypot(S%t-31.5,Math.floor(S/t)-31.5)/32;n.set([255,255,255,Math.round(255*Math.max(0,1-E)**3)],4*S)}let s=new ts(n,t,t);s.needsUpdate=!0;let r=new Si(new ci({...e,map:s})),o=new Ln(new ns(1,1),new Mt({transparent:!0,map:s,depthWrite:!1,side:Zt,color:1642025}),9);o.frustumCulled=!1,i.add(o);let a=new as(10078975,.8);i.add(r,a,a.target);let l=new vt,c=new Mt({...e,side:Zt}),h=new Ln(new On(.026,.012,.15),c,32);l.add(h);for(let S=0;S<32;S++){let E=new Nt,M=S*Math.PI/16;E.position.set(.88*Math.sin(M),0,.88*Math.cos(M)),E.rotation.y=M,S%4===0&&E.scale.set(2,1,2),E.updateMatrix(),h.setMatrixAt(S,E.matrix)}let d=new tt(new gr(.728,.745,64),c);d.rotation.x=-Math.PI/2,l.add(d),i.add(l);let u=new Rt,f=new Ot(new Float32Array(96),3);u.setAttribute("position",f);let g=[];for(let S=0;S<30;S+=2)g.push(S,S+1,S+2,S+1,S+3,S+2);u.setIndex(g);let y=new tt(u,new Mt({...e,side:Zt}));y.frustumCulled=!1,i.add(y);let m=new Ln(new Qn(1),new Mt({...e}),84);m.frustumCulled=!1;let p=new Nt;i.add(m);let b=new vt,x=new Mt({...e}),_=Array.from({length:26},()=>{let S=new tt(new dn(.005,.007,1,5),x);return b.add(S),S});i.add(b);let w=new k(0,1,0);function T(S,E,M,v,P){let N=E;S.forEach((F,C)=>{let I=(C+1)/S.length,B=Math.sin(I*Math.PI)*P,z=E.clone().lerp(M,I);z.x+=B*Math.sin(C*13.5+v),z.y+=B*Math.cos(C*21.73+v),z.z+=B*Math.cos(C*7.48+v*2),F.position.lerpVectors(N,z,.5),F.scale.y=N.distanceTo(z)+.009,F.quaternion.setFromUnitVectors(w,z.clone().sub(N).normalize()),N=z})}return function(S,E,M,v,P,N,F,C,I,B,z){let L=S.plan.reduced;a.color.set(M.key[0]==="w"?10936319:16747420),a.target.position.copy(P),a.position.copy(P).addScaledVector(I,-3).y+=2;let O=v>=0?Math.max(0,1-v/.056):0;if(o.visible=!L&&!B&&M.key[0]==="b"&&v>=0&&v<.132,o.visible){let _e=v/.132;o.material.opacity=.55*(1-_e);for(let Ae=0;Ae<o.count;Ae++)p.position.copy(P).addScaledVector(I,(Ae%3-1)*.16),p.position.x+=Math.cos(Ae*2.4)*_e*.54,p.position.z+=Math.sin(Ae*2.4)*_e*.54,p.position.y+=_e*(.29+Ae*.061),p.quaternion.setFromUnitVectors(new k(0,0,1),I),p.scale.setScalar(.27+_e*.91),p.updateMatrix(),o.setMatrixAt(Ae,p.matrix);o.instanceMatrix.needsUpdate=!0}r.material.color.set(z),r.visible=N.visible||!B&&O>0,r.position.copy(N.visible?N.position:P),r.scale.setScalar(N.visible?1.65:(C?1.95:1.13)*Math.sqrt(O)),l.visible=!L&&!!F&&C&&v>-.1&&v<.15,l.position.copy(P),l.position.y=.027,l.rotation.y=E*7,l.scale.setScalar((F?1.35:.92)+Math.max(0,v)*3),c.opacity=Math.min(1,(v+.1)*18,(.15-v)*12),c.color.set(z);let G=zt.smoothstep(v,.089,.245);if(m.visible=!L&&C&&v>.089&&v<.245,m.visible){m.material.color.set(S.d.dye),m.material.opacity=Math.min(1,G*8)*(1-G);for(let _e=0;_e<m.count;_e++){let Ae=_e*2.399+G*1.75,Re=.06+_e%9*.032+G*.55;p.position.copy(S.d.position),p.position.x+=Math.cos(Ae)*Re,p.position.z+=Math.sin(Ae)*Re,p.position.y=.07+_e%11*.023+G*(.48+_e%13*.121),p.rotation.set(Ae,G*8,Ae*2),p.scale.set(.025,.075,.021).multiplyScalar(1-G*.63),p.updateMatrix(),m.setMatrixAt(_e,p.matrix)}m.instanceMatrix.needsUpdate=!0}(S.swing!==M||v<-.105||S.ribbon!==S.lock&&v<-.035)&&(S.ribbon=S.lock,S.swing=M,S.samples=[]);let se=M.arm.localToWorld(new k(0,M.tip,0)),pe=M.arm.localToWorld(new k(0,.09,0));if(b.visible=!L&&N.visible&&!B&&v>-.085&&v<.067,b.visible){x.color.set(z),x.opacity=Math.min(1,(v+.085)*22,(.067-v)*18);let _e=v<0?N.position:P;T(_.slice(0,13),se,_e,E*300,.083);let Ae=M.t==="q"&&C?_e.clone().addScaledVector(w,2.2):se;T(_.slice(13),Ae,_e,-E*180,.16)}N.visible&&(se.copy(N.position),pe.copy(se),pe.y-=.13),S.samples.unshift({tip:se,base:pe,t:E}),S.samples=S.samples.filter(_e=>E-_e.t<.055).slice(0,16),S.samples.forEach((_e,Ae)=>{let Re=(E-_e.t)/.055,J=_e.base.clone().lerp(_e.tip,.32+.68*Re);f.setXYZ(Ae*2,..._e.tip.toArray()),f.setXYZ(Ae*2+1,...J.toArray())}),f.needsUpdate=!0,u.setDrawRange(0,(S.samples.length-1)*6),y.visible=!L&&v>-.098&&v<.044,y.material.color.set(F?z:_s(M).trail),y.material.opacity=Math.max(0,Math.min(.21,(v+.098)*13,(.044-v)*14))}}var ll=i=>zt.smoothstep(i,0,1),yt;window.addEventListener("portalvolume",()=>{window.portalMuted&&yt?.suspend()});var K0=document.querySelector("#sound");function Y0(){K0.textContent=localStorage.muted==="yes"?"Sound off":"Sound on"}Y0();K0.onclick=()=>{localStorage.muted=localStorage.muted==="yes"?"no":"yes",Y0()};document.addEventListener("click",()=>{window.AudioContext&&!window.portalMuted&&localStorage.muted!=="yes"&&(yt??=new AudioContext,yt.state==="suspended"&&yt.resume())});function X0(i,e,t){if(!yt||window.portalMuted||localStorage.muted==="yes")return;let n=yt.currentTime;if(ko){let r=yt.createBufferSource(),o=yt.createBiquadFilter(),a=yt.createGain();r.buffer=ko,o.type="lowpass",o.frequency.setValueAtTime(i?4200:7800,n),o.frequency.exponentialRampToValueAtTime(e?94:520,n+.11),a.gain.setValueAtTime(e?.42:.22,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.19),r.connect(o).connect(a).connect(yt.destination),r.start(),r.stop(n+.2)}let s={guard:[104,332,830],crush:[84,137,217],steel:[115,740,1130,1890]};for(let r of i?[330,495,660]:s[t]||s.steel){let o=yt.createOscillator(),a=yt.createGain();o.type=r<200?"triangle":"sine",o.frequency.setValueAtTime(r,n),o.frequency.exponentialRampToValueAtTime(r*(i?2:r<200?.24:.93),n+.22),a.gain.setValueAtTime((e?.095:.05)*(r>700?.42:1),n),a.gain.exponentialRampToValueAtTime(1e-4,n+(e?.65:.32)),o.connect(a).connect(yt.destination),o.start(),o.stop(n+.7)}}function Oo(i){if(!yt||window.portalMuted||localStorage.muted==="yes")return;let e=yt.currentTime,t=i==="r",n="bq".includes(i);for(let s of{p:[205,620],n:[142,290],b:[554,831],q:[659,988],k:[128,390],r:[105,56,240]}[i]){let r=yt.createOscillator(),o=yt.createGain();r.type=n?"sine":"triangle",r.frequency.setValueAtTime(s,e),r.frequency.exponentialRampToValueAtTime(s*(n?1.06:.28),e+.14),o.gain.setValueAtTime(t?.14:.032,e),o.gain.exponentialRampToValueAtTime(1e-4,e+(t||n?.42:.14)),r.connect(o).connect(yt.destination),r.start(),r.stop(e+.46)}}function $0(i){let e=new vt,t=new Mt({color:16765532}),n=new os(16755268,0,3),s=new tt(new za(.135,1),t),r=new tt(new Ti(1,.022,6,48),t);r.rotation.x=Math.PI/2,e.add(n,s,r);let o=new On(.008,.085,.008),a=new Ln(o,t,26),l=new Nt;a.frustumCulled=!1,a.instanceMatrix.setUsage(tl),e.add(a),i.add(e);let c=q0(e),h=W0(e);return function(u,f,g,y,m){if(e.visible=!!u?.d,!e.visible)return;let p=f;f=L0(p,u.plan.beats);let{a:b,d:x}=u,_=V0(u,f),{index:w,source:T,age:S,contact:E,magic:M,last:v,miss:P,side:N,axis:F}=_;h(u,f,_),v&&!u.charged&&(u.charged=!0,Jb(b.t,Math.max(.1,-S*u.duration/1e3))),u.drop&&!u.clatter&&f>.739+.17*(x.weapon==="Hammer"?.53:.64)&&(u.clatter=!0,X0(!1,!1));let C=v?1.16:.86;S>=-.053&&u.swoosh!==w&&(u.swoosh=w,$b(_.heavy,M)),!P&&S>=0&&u.beat!==w&&(u.beat=w,X0(M,v,_.sound),(v||_.heavy)&&Zb());let I=!P&&S>=0&&S<.11;t.color.set(_.tint),n.color.copy(t.color);let B=T.arm.localToWorld(new k(0,T.tip,0));if(s.visible=M&&["bolt","seal","chain","bind","clash"].includes(_.move)&&S>=-.079&&S<0,s.position.copy(B).lerp(E,ll(1+S/.079)),s.position.y+=.21*Math.sin(Math.PI*ll(1+S/.079)),s.scale.setScalar(v?1.13:.61),n.position.copy(s.visible?s.position:E),n.intensity=s.visible?1.36:I?(v?2.9:1.6)*(1-ll(S/.048)):0,u.plan.reduced&&(n.intensity*=.42),c(u,f,T,S,E,s,M,v,N,P,_.tint),r.visible=I&&!!M,r.position.copy(E),v?(r.rotation.set(Math.PI/2,0,0),r.position.y=.034):r.quaternion.setFromUnitVectors(new k(0,0,1),N),r.scale.setScalar(.035+ll(S/.109)*(v?1.24:.38)),a.visible=I,a.count=0,I)for(let L=0;L<(u.plan.reduced?7:26);L++){let O=S*11,G=L*2.399,se=.33+L%7*.136;l.position.copy(E).addScaledVector(F,Math.cos(G)*se*O*C),l.position.addScaledVector(N,Math.sin(G)*se*O*.7),l.position.y+=O*(L%9*.284-.64-O*.95),!(l.position.y<=.025)&&(l.rotation.set(G,O,-G+O),l.scale.setScalar(C*(1-ll(O))),l.updateMatrix(),a.setMatrixAt(a.count++,l.matrix))}I&&(a.instanceMatrix.needsUpdate=!0);let z=D0(u,p,_,g,y);for(let L of Object.values(m))L!==b&&L!==x&&(L.visible=z<.42);return _}}var ko;function $b(i,e){if(!yt||window.portalMuted||localStorage.muted==="yes")return;let t=yt.currentTime;if(!ko){ko=yt.createBuffer(1,Math.floor(yt.sampleRate*.29),yt.sampleRate);let o=ko.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1}let n=yt.createBufferSource(),s=yt.createBiquadFilter(),r=yt.createGain();n.buffer=ko,s.type="bandpass",s.frequency.setValueAtTime(e?480:i?840:2100,t),s.frequency.exponentialRampToValueAtTime(e?3600:180,t+.26),r.gain.setValueAtTime(.001,t),r.gain.exponentialRampToValueAtTime(.125,t+.115),r.gain.exponentialRampToValueAtTime(.001,t+.275),n.connect(s).connect(r).connect(yt.destination),n.start()}function Zb(){if(!yt||window.portalMuted||localStorage.muted==="yes")return;let i=yt.currentTime,e=yt.createOscillator(),t=yt.createGain();e.frequency.setValueAtTime(135,i),e.frequency.exponentialRampToValueAtTime(39,i+.37),t.gain.setValueAtTime(.32,i),t.gain.exponentialRampToValueAtTime(1e-4,i+1.1),e.connect(t).connect(yt.destination),e.start(),e.stop(i+1.12)}function Jb(i,e){if(!yt||window.portalMuted||localStorage.muted==="yes")return;let t=yt.currentTime,n={p:164,n:247,b:330,q:440,r:65,k:110}[i];for(let s of[1,1.5,2]){let r=yt.createOscillator(),o=yt.createGain();r.type=i==="r"?"triangle":"sine",r.frequency.setValueAtTime(n*s*.45,t),r.frequency.exponentialRampToValueAtTime(n*s,t+e),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.055,t+e*.86),o.gain.exponentialRampToValueAtTime(1e-4,t+e+.16),r.connect(o).connect(yt.destination),r.start(),r.stop(t+e+.17)}}var jt=i=>zt.smoothstep(i,0,1),J0=matchMedia("(prefers-reduced-motion: reduce)");function Q0(i,e,t){let{a:n,d:s,from:r,to:o,plan:a}=i,l=r.distanceTo(o),c=i.duration/Uh.default.battle(a.tier),h=Math.min(1.28,l*.78),d=o.clone().lerp(r,h/l),u=Math.round((t?360:210)*c),f=Uh.default.approach(n.t,l,c),g=Math.round((t?360:260)*c);i.walk={a:n,from:r,to:d,lead:u,scale:c,duration:f,total:u+f+g,defenderYaw:s.rotation.y,label:(t?"Counterattack  \xB7  ":"")+e.from.toUpperCase()+" \u2192 "+e.to.toUpperCase()},i.elapsed=0,i.from=d,a.opening=h}function rf(i,e,t){let{a:n,d:s,walk:r,elapsed:o}=i,a=jt(o/r.total),l=n.position.clone().sub(s.position),c=Math.atan2(l.x,l.z)-r.defenderYaw;s.rotation.y=r.defenderYaw+Math.atan2(Math.sin(c),Math.cos(c))*jt(o/(r.lead+r.duration*.72));let h=s.position.clone().lerp(n.position,.5);h.y=.46*Math.max(n.body.scale.y,s.body.scale.y);let d=Math.max(5.8,2.05*(l.length()+1.9)/Math.min(1,e.aspect),5.1/e.aspect),u=e.position.clone().sub(t).normalize(),f=i.plan.reduced?1:jt(o/Math.min(570*r.scale,r.total*.55)),g=i.plan.reduced?Math.max(d,2.05*(r.from.distanceTo(s.position)+1.9)/Math.min(1,e.aspect)):d+(1-a)*2.6;i.plan.reduced&&h.lerpVectors(r.from,s.position,.5).setY(.55),e.position.lerp(h.clone().addScaledVector(u,g),f),t.lerp(h,f)}function j0(i,e,t,n){let s=!1;for(let[r,o]of Object.entries(i)){if(o===t?.a||o===t?.d||o===t?.castle?.rook)continue;let a=!t&&r===e&&!J0.matches?1:0;if(!o.ready&&!a)continue;o.readyTarget!==a&&(o.readyStart=n,o.readyFrom=o.ready||0,o.readyTarget=a);let l=Math.min(1,(n-o.readyStart)/235);s||=l<1;let c=o.ready=zt.lerp(o.readyFrom,a,jt(l)),h=o.t==="r"||o.t==="p";o.spine.rotation.set(.068*c,(h?-.14:.15)*c,0,"YXZ"),o.head.rotation.set(-.105*c,-o.spine.rotation.y*.85,0);for(let d of o.sides)zs(d,d.s*.035*c,.019*c,0,d.s*.036*c);o.body.position.y=-.019*c*o.body.scale.y,o.base.position.y=.019*c,gs(o,-.28*c,.63*c,.27*c)}return s}var Z0=new gr(.94,1,32);function Qb(){let i=[];function e(n,s,r,o,a){let l=Math.atan2(o-s,r-n),c=a*Math.sin(l),h=-a*Math.cos(l);i.push(n-c,0,s-h,n+c,0,s+h,r,0,o)}for(let n=0;n<9;n++){let s=n*2.4,r=0,o=0;for(let a=0;a<5;a++){let l=s+Math.sin(n*41+a*9)*.58,c=r+Math.cos(l)*.09,h=o+Math.sin(l)*.09;e(r,o,c,h,.024-a*.003),a===2&&e(r,o,r+.124*Math.cos(l+1),o+.124*Math.sin(l+1),.012),r=c,o=h}}let t=new Rt;return t.setAttribute("position",new bt(i,3)),t}function eg(i){let e=Qb(),t=new Qn(1),n=new vt;i.add(n);let s=new Mt({transparent:!0,side:Zt,blending:Dn,depthWrite:!1}),r=Array.from({length:3},()=>new tt(Z0,s)),o=Array.from({length:24},()=>new tt(t,s));n.add(...r,...o);function a(f,g,y,m,p){let b=f.t;n.visible="nkbq".includes(b)&&localStorage.effects!=="low"&&localStorage.quality!=="low",n.visible&&(s.color.set(ys(f)),s.opacity=Math.min(1,p*4),r.forEach((x,_)=>{x.visible=b!=="n"&&b!=="q",x.rotation.set(Math.PI/2,0,m*6),b==="b"?(x.position.copy(f.position),x.position.y=.12+_*.41+.13*Math.sin(9*m+_),x.scale.setScalar(.36+.08*Math.sin(m*7+_))):(x.position.copy(f.position),x.position.y=.025,x.scale.setScalar(.32+_*.072))}),o.forEach((x,_)=>{let w=_*Math.PI/12+m*4;if(x.visible=!0,x.rotation.set(0,w,0),b==="q"){let T=m*9+Math.floor(_/8)*2.094-_%8*.13;x.position.copy(f.position).add(new k(Math.sin(T)*.48,.7+.3*Math.sin(T*2),Math.cos(T)*.48)),x.scale.setScalar(.066*(1-_%8/8))}else if(b==="n"){let T=Math.max(0,m-_*.011);x.position.lerpVectors(g,y,jt(T)),x.position.y=.22+.96*Math.sin(T*Math.PI),x.scale.setScalar(.07*(1-_/24))}else x.position.copy(f.position).add(new k(Math.sin(w)*.41,b==="b"?(m*2+_/24)%1.25:.097,Math.cos(w)*.41)),x.scale.set(.023,b==="k"&&_%3===0?.15:.049,.023)}))}let l=Array.from({length:18},()=>{let f=new vt,g=(b,x)=>{let _=new tt(b,new Mt({side:Zt,color:x,transparent:!0,depthWrite:!1}));return f.add(_),_},y=g(e,1183266),m=g(Z0,16777215);m.rotation.x=-Math.PI/2;let p=Array.from({length:10},()=>g(t,16777215));return i.add(f),f.visible=!1,{group:f,ring:m,crack:y,bits:p}}),c=0;function h(f,g,y,m){let p=l[c++%l.length];p.start=y,p.type=f.t,p.group.visible=!0,p.group.position.copy(g),p.group.position.y=.029,p.group.rotation.y=c*2.4,p.crack.visible=f.t==="r",p.ring.material.color.set(ys(f)),p.bits.forEach((b,x)=>b.material.color.set(f.t==="r"&&x%2?4537940:ys(f)))}function d(f,g){for(let{group:y,ring:m,crack:p,bits:b,start:x,type:_}of l){if(!y.visible)continue;let w=_==="r",T="bq".includes(_),S=_==="k",E=Math.max(0,(f-x)/1e3),M=E/(w?2.2:T?.87:.58);if(M>=1){y.visible=!1;continue}if(w&&!J0.matches&&localStorage.effects!=="low"&&localStorage.quality!=="low"&&E<.26){let v=(1-E/.26)*g.position.length()*.0048;g.position.x+=Math.sin(E*135)*v,g.position.y+=Math.cos(E*94)*v}p.material.opacity=1-jt((M-.52)*2.09),p.scale.setScalar(.22+.89*jt(E*9)),m.scale.setScalar(.08+(w?.72:S?.5:T?.35:.18)*jt(E*2.7)),m.material.opacity=(w?.92:.67)*(1-jt(E*2)),b.forEach((v,P)=>{let N=P*2.4,F=E*(.72+P*.091),C=T?F*.73:F*(w?1.7:S?.96:.67)-F*F*2.7;v.visible=C>0&&M<1,v.visible&&(v.position.set(Math.cos(N)*F*.62,C,Math.sin(N)*F*.62),v.rotation.set(F*9,N,F*4),v.scale.setScalar((w?.064:T?.029:.021)*(1-M)),v.scale.y*=T?2.8:1,v.material.opacity=1-M)})}}function u(f,g,y){let{a:m,from:p,to:b}=f,x=m.t,_=p.distanceTo(b),w=Math.min(1,Math.max(0,(g-f.start)/(f.duration||(0,Uh.default)(x,_)))),T=!f.duration,S=T?Math.min(1,w/.85):w,E=T?jt((w-.85)/.15):0,M=x==="r",v=x==="n",P=x==="k",N=x==="b",F=x==="q",C=m.body.scale.y,I=Math.max(3,1+Math.ceil(_/(C*(M?.344:P?.32:.369)))),B=_/((I-1)*C),z=S*I,L=Math.min(Math.floor(z),I-1),O=z-L,G=L%2?-1:1,se=Math.sin(Math.PI*O),pe=se*se,_e=jt(Math.min(S,1-S)*I*1.8),Ae=_e*(1-pe),Re=v||N||F,J=Math.max(0,Math.min(1,(S-.134)/.705)),Y=v?4*J*(1-J):Math.sin(S*Math.PI),fe=O+(jt(O)-O)*(M?.77:.18),ye=v?J:Re?jt(S):L===0?.5*fe**2/(I-1):L===I-1?1-.5*(1-fe)**2/(I-1):(L+fe-.5)/(I-1),we=Math.atan2(b.x-p.x,b.z-p.z);f.heading===void 0&&(f.heading=m.rotation.y);let oe=we-f.heading,Pe=jt(S*Math.max(5,I*1.35));m.rotation.y=f.heading+Math.atan2(Math.sin(oe),Math.cos(oe))*Pe*(1-E),m.position.lerpVectors(p,b,ye),m.base.visible=!1;let U=v?Y*.98:N?.205*Y:F?.13*Y:0,le=v?.108*jt(S/.126)*(1-jt((S-.126)/.12)):0,re=v?.115*jt((S-.799)/.073)*(1-jt((S-.872)/.128)):0,W=v?le+re:Re?0:_e*(M?.028:.012)+Ae*(M?.056:.044);m.shadow.scale.set(.35-.12*Y*v,.32-.1*Y*v,1);let j=G*pe;m.body.position.set(-j*(Re?0:M?.052:.024)*C,U-W*C,0),m.body.rotation.set(0,0,0);let te=-G*Math.cos(O*Math.PI)*_e,ce=Re?(F?-.45:N?.29:.51)*Y:te*(P?.094:M?.128:.22),Me=v?.36*Y+le*1.8+re*2:M?.084*_e+.16*Ae:P?.021*_e:N?-.092*Y:F?.088*Y:.121*_e;m.spine.rotation.set(Me,ce,Re?-.093*Y:j*(M?.113:.058),"YXZ"),m.head.rotation.set(-Me*.78,-ce*.86,-m.spine.rotation.z*.52);for(let Oe of m.sides){let D=G===Oe.s,A=Math.max(0,L-1),K=Math.min(I-1,L+1),ie=((D?zt.lerp(A,K,jt(O)):L)-ye*(I-1))*B,ue=D?pe*(M?.136:P?.078:.112):0,ae=D?.33*Math.sin(2*Math.PI*O)*se:0;Re&&(ie=Y*(v?Oe.s*.163:-.079+.056*Oe.s),ue=Y*(v?Oe.s>0?.195:.105:N?.028:.048)),zs(Oe,ie,W,ue,Re?Oe.s*.06*Y:j*.085,Re?Y*(v?.22:.38):ae)}gs(m,Re?Y*.75:te,Ae,Re?Y:j,v?Y:0);let Qe=Re?S<.13?0:S<(v?.842:.908)?1:2:Math.min(I,Math.floor(z+.045));if(Qe>0&&f.step!==Qe){f.step=Qe;let Oe=Qe%2?1:-1,D=Re?m.position.clone():p.clone().lerp(b,Math.min(1,Qe/(I-1)));D.x+=Math.cos(we)*Oe*.105*C,D.z-=Math.sin(we)*Oe*.105*C,h(m,D,g,Oe),Oo(x)}if(a(m,p,b,S,Y),f.castle){let{rook:Oe,start:D,end:A}=f.castle;Oe.position.lerpVectors(D,A,jt(S)),Oe.position.z+=Math.sign(D.z)*.57*Y,Oe.position.y=.095*Y,Oe.rotation.y=(Oe.key[0]==="w"?Math.PI:0)+.24*Math.sin(Math.PI*2*S),Oe.base.visible=!1,S>.88&&!f.placed&&(h(Oe,A,g),Oo("r"),f.placed=!0)}return w>=1}return{tick:d,walk:u,stamp:h,get active(){return l.some(f=>f.group.visible)},hide(){n.visible=!1},reset(){n.visible=!1;for(let f of l)f.group.visible=!1}}}Fe();Be();var cl=document.querySelector("#fullscreen"),vs=document.documentElement;if(!window.CROWN_PORTAL&&self===top&&["localhost","127.0.0.1","[::1]",""].includes(location.hostname)){cl.hidden=!1;let i=()=>document.fullscreenElement||document.webkitFullscreenElement||vs.classList.contains("focus"),e=()=>{cl.ariaLabel=cl.title=i()?"Exit fullscreen":"Fullscreen",cl.textContent=i()?"\u2199":"\u26F6"};cl.onclick=async()=>{let t=vs.requestFullscreen||vs.webkitRequestFullscreen,n=document.exitFullscreen||document.webkitExitFullscreen;try{vs.classList.contains("focus")?vs.classList.remove("focus"):i()?await n.call(document):t?await t.call(vs):vs.classList.add("focus")}catch{vs.classList.toggle("focus")}e()},document.addEventListener("fullscreenchange",e),document.addEventListener("webkitfullscreenchange",e),document.addEventListener("keydown",t=>{t.key==="Escape"&&(vs.classList.remove("focus"),e())}),e()}function tg(i,e,t,n){let s=matchMedia("(orientation: landscape) and (max-height: 600px)"),r=new Ka,o=new k,a=null,l,c,h=null,d=null;i.title="Scroll to zoom \xB7 Left drag to pan \xB7 Right drag to orbit";let u=document.createElement("button");u.id="orbitMode",e.closest("label").before(u),e.step="0.1";let f=document.createElement("button");f.id="cameraToggle",f.textContent="Camera",f.setAttribute("aria-expanded","false"),f.onclick=()=>f.setAttribute("aria-expanded",String(document.body.classList.toggle("camera-open"))),u.before(f);let g=!0,y=0,m=!1;function p(){let oe=n();m=oe!==null,y=oe==="b"?180:0,u.hidden=!m,u.textContent=g?"Free orbit":y?"Black side":"White side",u.title=g?"Return to your side":"Unlock 360\xB0 rotation",u.setAttribute("aria-pressed",String(g));let Pe=m&&!g?50:180;e.min=y-Pe,e.max=y+Pe}u.onclick=()=>{g=!g,p(),g||(e.value=y,h=null,Re(0,0))};let b=[];for(let oe of[-1,1])for(let Pe of[-1,1])b.push(new k(oe*4.32,0,Pe*4.32),new k(oe*3.65,1.34,Pe*3.65));let x=new k,_,w=null,T=!1,S=new Map,E=!1,M=!1,v,P,N,F,C=1,I=0,B=0,z,L,O,G=!1,se=document.createElement("div");se.className="zoom",se.innerHTML='<button title="Zoom out" aria-label="Zoom out">\u2212</button><output>100%</output><button title="Zoom in" aria-label="Zoom in">+</button>',e.closest("label").after(se);let[pe,_e]=se.querySelectorAll("button"),Ae=(oe,Pe)=>Math.max(-Pe,Math.min(Pe,oe));function Re(oe,Pe){let U=Math.max(.34,(C-1)*.5+.29);I=Ae(oe,U),B=Ae(Pe,U)}function J(oe,Pe=0,U=0){let le=C;C=Math.max(.55,Math.min(5,oe)),Re(Pe+(I-Pe)*C/le,U+(B-U)*C/le),se.querySelector("output").textContent=Math.round(C*100)+"%",pe.disabled=C<=.55,_e.disabled=C>=5}let Y=!1,fe=[{zoom:1,x:0,y:0},{zoom:1,x:0,y:0}];pe.onclick=()=>J(C-.15),_e.onclick=()=>J(C+.15),i.addEventListener("wheel",oe=>{!t()||oe.ctrlKey||(oe.preventDefault(),J(C*Math.exp(-Ae(oe.deltaY*(oe.deltaMode?16:1),160)*.00135),oe.offsetX/i.clientWidth-.5,oe.offsetY/i.clientHeight-.5))},{passive:!1}),i.oncontextmenu=oe=>oe.preventDefault();let ye=()=>{let[oe,Pe]=S.values();return[(oe.clientX+Pe.clientX)/2,(oe.clientY+Pe.clientY)/2]},we=()=>{let[oe,Pe]=S.values();return Math.max(1,Math.hypot(oe.clientX-Pe.clientX,oe.clientY-Pe.clientY))};return i.onpointerdown=oe=>{if(!(S.size>=2)&&(E=!1,!!t())){if(i.setPointerCapture(oe.pointerId),S.set(oe.pointerId,oe),v=oe,P=Number(e.value),l=r.phi,c=r.theta,z=I,L=B,S.size===1&&(M=!1,G=oe.pointerType==="mouse"&&oe.button!==2),w=null,!G&&m&&!d&&_&&C>1.05){let Pe=_.position,U=new k(0,0,.5).unproject(_).sub(Pe);if(U.y<-1e-4){let le=Pe.clone().addScaledVector(U,-Pe.y/U.y);Math.max(Math.abs(le.x),Math.abs(le.z))<4.5&&(w=le)}}S.size>=2&&(N=we(),F=C,O=ye(),E=M=!0)}},i.onpointermove=oe=>{if(!S.has(oe.pointerId))return;S.set(oe.pointerId,oe);let Pe=oe.clientX-v.clientX,U=oe.clientY-v.clientY;if(Math.hypot(Pe,U)>5&&(E=!0),!(!E||!t())){if(i.style.cursor="grabbing",S.size>=2){J(F*we()/N);let[le,re]=ye(),W=i.getBoundingClientRect(),j=(O[0]-W.left)/W.width-.5,te=(O[1]-W.top)/W.height-.5;Re(j+(z-j)*C/F+(le-O[0])/W.width,te+(L-te)*C/F+(re-O[1])/W.height)}else if(!M&&G)Re(z+Pe/i.clientWidth,L+U/i.clientHeight);else if(!M){let le=m&&!g&&!d,re=oe.pointerType==="touch",W=Pe*(le?1.85:re?3.1:3.45)/i.clientWidth,j=re?Math.sign(U)*Math.max(0,Math.abs(U)-8)/Math.max(360,i.clientHeight):U/i.clientHeight,te=Math.max(.09,Math.min(le?1.02:1.55,l-j*(re?1:le?1.18:1.85)));if(d)a??=r.clone(),a.theta=c-W,a.phi=te;else{T=!0,h=te;let ce=P-y-W*180/Math.PI;e.value=y+(le?Ae(ce,50):(ce%360+540)%360-180)}}}},i.onpointerup=i.onpointercancel=i.onlostpointercapture=oe=>{S.delete(oe.pointerId)&&(i.style.cursor="",S.size===1&&(v=[...S.values()][0],P=Number(e.value),M=!1,G=!1,w=null,l=r.phi,c=r.theta))},i.addEventListener("click",oe=>{E&&oe.stopImmediatePropagation()},!0),{configure:p,get moving(){return S.size>0},switchDuel(oe){if(oe===Y)return;u.hidden=oe||!m,fe[Number(Y)]={zoom:C,x:I,y:B},Y=oe;let Pe=fe[Number(oe)];J(Pe.zoom),Re(Pe.x,Pe.y),S.clear(),i.style.cursor=""},apply(oe,Pe,U){if(d!==U&&(d=U,a=null),o.subVectors(oe.position,Pe),r.setFromVector3(o),a&&U){let{a:le,d:re}=U;Pe.copy(le.position),re.visible&&Pe.lerp(re.position,.5),Pe.y=Math.max(le.body.scale.y,re.body.scale.y)*.5,a.radius=Math.max(a.radius,2.35*Math.max(le.body.scale.y,re.body.scale.y),3.8/oe.aspect),r.copy(a),oe.up.set(0,1,0)}else!U&&h!==null&&(r.phi=h);if((a||!U&&h!==null)&&(oe.position.copy(Pe).add(o.setFromSpherical(r)),oe.position.y=Math.max(.12,oe.position.y)),_=oe,m&&!U){oe.lookAt(Pe),oe.updateMatrixWorld();let le=Math.tan(oe.fov*Math.PI/360),re=s.matches,W=re?-1/0:0;for(let j of b){x.copy(j).applyMatrix4(oe.matrixWorldInverse);let te=re?.94:i.clientHeight<475?.89:.84,ce=re?.92:i.clientHeight<475?.755:.79,Me=Math.max(Math.abs(x.x)/(.962*oe.aspect),Math.abs(x.y)/(x.y>0?te:ce))/le;W=Math.max(W,Me+x.z)}(re||W>0)&&oe.position.addScaledVector(o.subVectors(oe.position,Pe).normalize(),W),T&&w&&(oe.updateMatrixWorld(),x.copy(w).applyMatrix4(oe.matrixWorldInverse),Re(-x.x*C/(2*le*oe.aspect*-x.z),x.y*C/(2*le*-x.z)))}T=!1,oe.zoom=C,I||B?oe.setViewOffset(i.clientWidth,i.clientHeight,-I*i.clientWidth,-B*i.clientHeight,i.clientWidth,i.clientHeight):oe.view?.enabled&&oe.clearViewOffset()},reset(oe=!1){oe&&(fe[0]=fe[1]={zoom:1,x:0,y:0},Y=!1),a=null,w=null,T=!1,(oe||!d)&&(h=null,g=!0,p()),J(1),Re(0,0),S.clear(),i.style.cursor=""}}}Fe();Be();var of=document.querySelector("#music"),An,af,zo=0,xs=0,jb=[[50,57,65,69],[46,53,62,65],[48,55,64,67],[45,52,61,64]];function ng(){if(!(!An||An.state!=="running"||localStorage.music!=="on"||document.hidden))for(xs<An.currentTime&&(xs=An.currentTime+.04);xs<An.currentTime+.35;){let e=function(t,n,s,r){let o=An.createOscillator(),a=An.createGain();o.type=r<.1?"triangle":"sine",o.frequency.value=440*2**((t-69)/12),a.gain.setValueAtTime(0,xs),a.gain.linearRampToValueAtTime(n,xs+r),a.gain.exponentialRampToValueAtTime(1e-4,xs+s),o.connect(a).connect(af),o.start(xs),o.stop(xs+s)},i=jb[Math.floor(zo/8)%4];zo%8===0&&(e(i[0]-12,.12,5,.6),e(i[1],.055,4,.7)),e(i[[0,1,2,1,3,2,1,2][zo%8]],.037,1.85,.025),zo%4===2&&e(i[zo%8===2?2:1]+12,.02,2.6,.22),xs+=.49,zo++}}function ig(){of.textContent=window.AudioContext?"\u266B Music "+(localStorage.music==="on"?"on":"off"):"Music unavailable",of.disabled=!window.AudioContext}function lf(){let i=localStorage.music==="on"&&!document.hidden&&!window.portalMuted;i&&!An&&window.AudioContext&&(An=new AudioContext,af=An.createGain(),af.connect(An.destination),setInterval(ng,140)),An&&(i?An.resume().then(ng):An.suspend())}ig();of.onclick=()=>{localStorage.music=localStorage.music==="on"?"off":"on",ig()};document.addEventListener("click",lf);window.addEventListener("portalvolume",()=>{An&&lf()});document.addEventListener("visibilitychange",()=>{An&&lf()});function eM(){let i=document.createElement("canvas");i.width=2048,i.height=512;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);for(let[a,l]of[[0,"#050b1a"],[.27,"#122645"],[.46,"#214767"],[.61,"#9c7693"],[.72,"#384462"],[1,"#081126"]])t.addColorStop(a,l);e.fillStyle=t,e.fillRect(0,0,2048,512);let n=517,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<2400;a++)e.fillStyle="rgba(200,227,255,"+s()*.8+")",e.fillRect(s()*2048,s()*270,s()*1.7+.32,1);for(let a=0;a<3;a++){let l=238+a*30;e.fillStyle=["#465777","#243956","#14243f"][a],e.beginPath(),e.moveTo(0,512);for(let c=0;c<=2048;c+=3){let h=c*Math.PI/1024;e.lineTo(c,l+Math.sin(h*16+a)*18+Math.cos(h*28+a)*12+Math.cos(h*65)*4+s()*4)}e.lineTo(2048,512),e.fill()}let r=new Zn(i);r.colorSpace=kt;let o=new tt(new dn(34,34,29,64,1,!0),new Mt({side:nn,map:r,fog:!1}));return o.position.y=1,o}function tM(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createRadialGradient(256,256,0,256,256,255);for(let[r,o]of[[0,"#fffdf3"],[.2,"#fff6dc"],[.211,"#ffeac2"],[.215,"#ffe8c798"],[.34,"#ffecbd39"],[.71,"#b0ddff18"],[1,"#8ecaff00"]])t.addColorStop(r,o);e.fillStyle=t,e.fillRect(0,0,512,512);let n=new Zn(i);n.colorSpace=kt;let s=new Si(new ci({map:n,fog:!1,depthWrite:!1}));return s.position.set(-8.8,5.95,-23),s.scale.setScalar(11.6),s}function sg(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Rt,n=Array.from({length:118},()=>[Math.random()*Math.PI*2,6.25+Math.random()*2.7,Math.random()*6]),s=new Ot(new Float32Array(n.length*3),3);t.setAttribute("position",s);let r=new pr(t,new Ns({color:16759400,size:.042,transparent:!0,opacity:.8,blending:Dn}));r.frustumCulled=!1,i.add(r),i.add(eM(),tM());let o=new os(10473471,2.5,6);return o.position.set(-1,2.6,1.7),i.add(o),function(a,l,c,h,d,u){let f=e.matches?0:a*.001;if(o.visible=c,!r.visible&&!c)return;n.forEach(([m,p,b],x)=>{let _=m+.06*f;s.setXYZ(x,Math.sin(_)*p,(b+f*.29)%6-1.4,Math.cos(_)*p)}),s.needsUpdate=!0;let g=0;for(let m of Object.values(l)){if(!c||m===u?.a||m===u?.d)continue;let p=f*1.85+g++*2.39,b=m.t==="r",x=Math.sin(p*.76);m.body.rotation.x=(b?.011:.016)*x,m.spine.rotation.set(.019*x,.048*Math.sin(p*.43),0),m.head.rotation.set(-.015*x,.072*Math.sin(p*.52),0);for(let _ of m.sides)Os(m,_);m.shield.rotation.z=.038*Math.cos(p),m.arm.rotation.x=(b?.19:.08)+.038*Math.cos(p*.84)}if(!c)return;let y=Math.max(6.25,6.6/h.aspect);h.position.set(.44*Math.sin(f*.18),1.28+.08*Math.cos(f*.32),y),d.set(0,1.23,0)}}Fe();Be();var rg=jh(Lh()),hl=k,Hi=zt.smoothstep;function og(i,e,t,n=localStorage){let s=Object.values(i).filter(l=>l.t==="k"),r=s.find(l=>l.key[0]!==e),o=s.find(l=>l.key[0]===e),a=["2100","3200"].includes(n.speed);return{a:r,d:o,from:r.position.clone(),to:o.position.clone(),mate:!0,start:t,duration:rg.default.battle("mate",a,Number(n.playback)||1),plan:{title:"Checkmate",reduced:n.effects==="low"||n.quality==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches}}}function ag(i){let e=new vt,t=new os(16777215,0,5),n=new Mt({transparent:!0,depthWrite:!1,blending:Dn}),s=new tt(new Ti(1,.014,6,64),n);s.rotation.x=Math.PI/2;let r=new Ln(new Qn(1),n,44),o=new Nt;return r.frustumCulled=!1,e.add(t,s,r),i.add(e),(a,l,c,h,d)=>{if(e.visible=!!a?.mate,!e.visible)return;let{a:u,d:f,from:g,to:y,plan:m}=a,p=y.clone().sub(g).normalize(),b=p.clone().cross(new hl(0,1,0)),x=Math.atan2(p.x,p.z),_=Hi(l,0,.14)*(1-Hi(l,.866,1)),w=Hi(l,.23,.51)*_,T=Hi(l,.46,.73)*_,S=Hi(l,.43,.69),E=y.clone().lerp(g,.5),M=(I,B,z)=>{I.position.lerpVectors(B,E.clone().addScaledVector(p,z*.96),_);let L=I.key[0]==="w"?Math.PI:0,O=x+(z>0?Math.PI:0)-L;I.rotation.y=L+Math.atan2(Math.sin(O),Math.cos(O))*_,I.base.visible=_<.33,I.body.rotation.set(0,0,0),I.spine.rotation.set(0,0,0),I.head.rotation.set(0,0,0),gs(I)};M(u,g,-1),M(f,y,1);let v=Hi(l,.08,.2)*(1-Hi(l,.29,.43));f.head.rotation.set(.24*v+.31*w,-.5*v,0),f.power(1-Hi(l,.16,.42)*_),Ir(f,"kneel",Hi(l,.2,.52),_),f.body.position.y=-.199*f.body.scale.y*w;for(let I of f.sides){let B=I.s===-1;zs(I,(B?-.186:.156)*w,.199*w,0,.058*I.s*w,B?.95*w:0)}Tt(f,f.sides[0],new hl(-.16,.476,.19),w),Tt(f,f.sides[1],new hl(.19,.561,.216),w),Ir(u,"raise",Hi(l,.47,.73),T),Tt(u,u.sides[1],new hl(.199,.899,.119),T),Tt(u,u.sides[0],new hl(-.222,.6,.07),T),u.head.rotation.x=-.135*T;for(let I of[u,f])for(let B of I.sides)Os(I,B);l>.44&&!a.knelt&&(a.knelt=!0,Oo("k")),l>.67&&!a.raised&&(a.raised=!0,Oo("q"));let P=ys(u);if(n.color.set(P),t.color.set(P),n.opacity=.82*T,t.position.copy(u.position).addScaledVector(b,-.61).y=1.56,t.intensity=T*(m.reduced?.83:2.5),s.position.copy(u.position).y=.026,s.scale.setScalar(.33+.66*T),r.visible=T>0&&!m.reduced,r.visible){for(let I=0;I<r.count;I++){let B=I*2.4+l*3,z=(I*.397+l*2.9)%1;o.position.set(.78*Math.cos(B),z*2.35,.78*Math.sin(B)).add(u.position),o.scale.set(.016,.083,.016).multiplyScalar(Math.sin(Math.PI*z)),o.updateMatrix(),r.setMatrixAt(I,o.matrix)}r.instanceMatrix.needsUpdate=!0}for(let I of Object.values(d))I!==u&&I!==f&&(I.visible=_<.35);let N=f.position.clone().lerp(u.position,.21+.58*S);N.y=.82-.19*w+.53*S;let F=Math.max(4.22,4.72/c.aspect)+(m.reduced?0:1.97*Math.sin(S*Math.PI)),C=N.clone().addScaledVector(b,-F).addScaledVector(p,1.16*(2*S-1));return C.y+=.34-.58*S,c.position.lerp(C,_),h.lerp(N,_),E}}Fe();Be();function nM(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function iM(i,e,t,n,s){let r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function sM(...i){let[e,...t]=i,n=e;for(let s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function rM(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function oM(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Ho(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Ho.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}oM(Ho,Error);function cf(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Ho.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=cf("",r.line.toString().length," "),c=t[s.line-1],h=s.line===a.line?a.column:c.length+1,d=h-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+cf("",s.column-1," ")+cf("",d,"^")}else e+=`
 at `+o}return e};Ho.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function o(c){return t[c.type](c)}function a(c){var h=c.map(o),d,u;if(h.sort(),h.length>0){for(d=1,u=1;d<h.length;d++)h[d-1]!==h[d]&&(h[u]=h[d],u++);h.length=u}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function aM(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:_l},r=_l,o="[",a='"',l="]",c=".",h="O-O-O",d="O-O",u="0-0-0",f="0-0",g="$",y="{",m="}",p=";",b="(",x=")",_="1-0",w="0-1",T="1/2-1/2",S="*",E=/^[a-zA-Z]/,M=/^[^"]/,v=/^[0-9]/,P=/^[.]/,N=/^[a-zA-Z1-8\-=]/,F=/^[+#]/,C=/^[!?]/,I=/^[^}]/,B=/^[^\r\n]/,z=/^[ \t\r\n]/,L=gn("tag pair"),O=Yt("[",!1),G=Yt('"',!1),se=Yt("]",!1),pe=gn("tag name"),_e=Rn([["a","z"],["A","Z"]],!1,!1),Ae=gn("tag value"),Re=Rn(['"'],!0,!1),J=gn("move number"),Y=Rn([["0","9"]],!1,!1),fe=Yt(".",!1),ye=Rn(["."],!1,!1),we=gn("standard algebraic notation"),oe=Yt("O-O-O",!1),Pe=Yt("O-O",!1),U=Yt("0-0-0",!1),le=Yt("0-0",!1),re=Rn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),W=Rn(["+","#"],!1,!1),j=gn("suffix annotation"),te=Rn(["!","?"],!1,!1),ce=gn("NAG"),Me=Yt("$",!1),Qe=gn("brace comment"),Oe=Yt("{",!1),D=Rn(["}"],!0,!1),A=Yt("}",!1),K=gn("rest of line comment"),ie=Yt(";",!1),ue=Rn(["\r",`
`],!0,!1),ae=gn("variation"),Ke=Yt("(",!1),Se=Yt(")",!1),Ge=gn("game termination marker"),We=Yt("1-0",!1),me=Yt("0-1",!1),Ne=Yt("1/2-1/2",!1),et=Yt("*",!1),Ye=gn("whitespace"),Ce=Rn([" ","	","\r",`
`],!1,!1),lt=function(H,Z){return rM(H,Z)},V=function(H){return Object.fromEntries(H)},xe=function(H,Z){return[H,Z]},Te=function(H,Z){return{root:H,marker:Z}},Ve=function(H,Z){return sM(nM(H),...Z.flat())},ge=function(H,Z,$,de,Ie){return iM(H,Z,$,de,Ie)},he=function(H){return H},qe=function(H){return H.replace(/[\r\n]+/g," ")},ot=function(H){return H.trim()},Lt=function(H){return H},Et=function(H,Z){return{result:H,comment:Z}},Q=e.peg$currPos|0,mn=[{line:1,column:1}],Bn=Q,si=e.peg$maxFailExpected||[],Ee=e.peg$silentFails|0,ws;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function Yt(H,Z){return{type:"literal",text:H,ignoreCase:Z}}function Rn(H,Z,$){return{type:"class",parts:H,inverted:Z,ignoreCase:$}}function gl(){return{type:"end"}}function gn(H){return{type:"other",description:H}}function Yo(H){var Z=mn[H],$;if(Z)return Z;if(H>=mn.length)$=mn.length-1;else for($=H;!mn[--$];);for(Z=mn[$],Z={line:Z.line,column:Z.column};$<H;)i.charCodeAt($)===10?(Z.line++,Z.column=1):Z.column++,$++;return mn[H]=Z,Z}function $o(H,Z,$){var de=Yo(H),Ie=Yo(Z),Xe={source:n,start:{offset:H,line:de.line,column:de.column},end:{offset:Z,line:Ie.line,column:Ie.column}};return Xe}function $e(H){Q<Bn||(Q>Bn&&(Bn=Q,si=[]),si.push(H))}function $h(H,Z,$){return new Ho(Ho.buildMessage(H,Z),H,Z,$)}function _l(){var H,Z,$;return H=Q,Z=Zh(),$=q(),H=lt(Z,$),H}function Zh(){var H,Z,$;for(H=Q,Z=[],$=yl();$!==t;)Z.push($),$=yl();return $=at(),H=V(Z),H}function yl(){var H,Z,$,de,Ie,Xe,$t;return Ee++,H=Q,at(),i.charCodeAt(Q)===91?(Z=o,Q++):(Z=t,Ee===0&&$e(O)),Z!==t?(at(),$=Jh(),$!==t?(at(),i.charCodeAt(Q)===34?(de=a,Q++):(de=t,Ee===0&&$e(G)),de!==t?(Ie=R(),i.charCodeAt(Q)===34?(Xe=a,Q++):(Xe=t,Ee===0&&$e(G)),Xe!==t?(at(),i.charCodeAt(Q)===93?($t=l,Q++):($t=t,Ee===0&&$e(se)),$t!==t?H=xe($,Ie):(Q=H,H=t)):(Q=H,H=t)):(Q=H,H=t)):(Q=H,H=t)):(Q=H,H=t),Ee--,H===t&&Ee===0&&$e(L),H}function Jh(){var H,Z,$;if(Ee++,H=Q,Z=[],$=i.charAt(Q),E.test($)?Q++:($=t,Ee===0&&$e(_e)),$!==t)for(;$!==t;)Z.push($),$=i.charAt(Q),E.test($)?Q++:($=t,Ee===0&&$e(_e));else Z=t;return Z!==t?H=i.substring(H,Q):H=Z,Ee--,H===t&&(Z=t,Ee===0&&$e(pe)),H}function R(){var H,Z,$;for(Ee++,H=Q,Z=[],$=i.charAt(Q),M.test($)?Q++:($=t,Ee===0&&$e(Re));$!==t;)Z.push($),$=i.charAt(Q),M.test($)?Q++:($=t,Ee===0&&$e(Re));return H=i.substring(H,Q),Ee--,Z=t,Ee===0&&$e(Ae),H}function q(){var H,Z,$;return H=Q,Z=ee(),at(),$=pt(),$===t&&($=null),at(),H=Te(Z,$),H}function ee(){var H,Z,$,de;for(H=Q,Z=ke(),Z===t&&(Z=null),$=[],de=ne();de!==t;)$.push(de),de=ne();return H=Ve(Z,$),H}function ne(){var H,Z,$,de,Ie,Xe,$t,pi;if(H=Q,at(),X(),at(),Z=ve(),Z!==t){for($=De(),$===t&&($=null),de=[],Ie=He();Ie!==t;)de.push(Ie),Ie=He();for(Ie=at(),Xe=ke(),Xe===t&&(Xe=null),$t=[],pi=Ze();pi!==t;)$t.push(pi),pi=Ze();H=ge(Z,$,de,Xe,$t)}else Q=H,H=t;return H}function X(){var H,Z,$,de,Ie,Xe;for(Ee++,H=Q,Z=[],$=i.charAt(Q),v.test($)?Q++:($=t,Ee===0&&$e(Y));$!==t;)Z.push($),$=i.charAt(Q),v.test($)?Q++:($=t,Ee===0&&$e(Y));if(i.charCodeAt(Q)===46?($=c,Q++):($=t,Ee===0&&$e(fe)),$!==t){for(de=at(),Ie=[],Xe=i.charAt(Q),P.test(Xe)?Q++:(Xe=t,Ee===0&&$e(ye));Xe!==t;)Ie.push(Xe),Xe=i.charAt(Q),P.test(Xe)?Q++:(Xe=t,Ee===0&&$e(ye));Z=[Z,$,de,Ie],H=Z}else Q=H,H=t;return Ee--,H===t&&(Z=t,Ee===0&&$e(J)),H}function ve(){var H,Z,$,de,Ie,Xe;if(Ee++,H=Q,Z=Q,i.substr(Q,5)===h?($=h,Q+=5):($=t,Ee===0&&$e(oe)),$===t&&(i.substr(Q,3)===d?($=d,Q+=3):($=t,Ee===0&&$e(Pe)),$===t&&(i.substr(Q,5)===u?($=u,Q+=5):($=t,Ee===0&&$e(U)),$===t&&(i.substr(Q,3)===f?($=f,Q+=3):($=t,Ee===0&&$e(le)),$===t))))if($=Q,de=i.charAt(Q),E.test(de)?Q++:(de=t,Ee===0&&$e(_e)),de!==t){if(Ie=[],Xe=i.charAt(Q),N.test(Xe)?Q++:(Xe=t,Ee===0&&$e(re)),Xe!==t)for(;Xe!==t;)Ie.push(Xe),Xe=i.charAt(Q),N.test(Xe)?Q++:(Xe=t,Ee===0&&$e(re));else Ie=t;Ie!==t?(de=[de,Ie],$=de):(Q=$,$=t)}else Q=$,$=t;return $!==t?(de=i.charAt(Q),F.test(de)?Q++:(de=t,Ee===0&&$e(W)),de===t&&(de=null),$=[$,de],Z=$):(Q=Z,Z=t),Z!==t?H=i.substring(H,Q):H=Z,Ee--,H===t&&(Z=t,Ee===0&&$e(we)),H}function De(){var H,Z,$;for(Ee++,H=Q,Z=[],$=i.charAt(Q),C.test($)?Q++:($=t,Ee===0&&$e(te));$!==t;)Z.push($),Z.length>=2?$=t:($=i.charAt(Q),C.test($)?Q++:($=t,Ee===0&&$e(te)));return Z.length<1?(Q=H,H=t):H=Z,Ee--,H===t&&(Z=t,Ee===0&&$e(j)),H}function He(){var H,Z,$,de,Ie;if(Ee++,H=Q,at(),i.charCodeAt(Q)===36?(Z=g,Q++):(Z=t,Ee===0&&$e(Me)),Z!==t){if($=Q,de=[],Ie=i.charAt(Q),v.test(Ie)?Q++:(Ie=t,Ee===0&&$e(Y)),Ie!==t)for(;Ie!==t;)de.push(Ie),Ie=i.charAt(Q),v.test(Ie)?Q++:(Ie=t,Ee===0&&$e(Y));else de=t;de!==t?$=i.substring($,Q):$=de,$!==t?H=he($):(Q=H,H=t)}else Q=H,H=t;return Ee--,H===t&&Ee===0&&$e(ce),H}function ke(){var H;return H=je(),H===t&&(H=nt()),H}function je(){var H,Z,$,de,Ie;if(Ee++,H=Q,i.charCodeAt(Q)===123?(Z=y,Q++):(Z=t,Ee===0&&$e(Oe)),Z!==t){for($=Q,de=[],Ie=i.charAt(Q),I.test(Ie)?Q++:(Ie=t,Ee===0&&$e(D));Ie!==t;)de.push(Ie),Ie=i.charAt(Q),I.test(Ie)?Q++:(Ie=t,Ee===0&&$e(D));$=i.substring($,Q),i.charCodeAt(Q)===125?(de=m,Q++):(de=t,Ee===0&&$e(A)),de!==t?H=qe($):(Q=H,H=t)}else Q=H,H=t;return Ee--,H===t&&(Z=t,Ee===0&&$e(Qe)),H}function nt(){var H,Z,$,de,Ie;if(Ee++,H=Q,i.charCodeAt(Q)===59?(Z=p,Q++):(Z=t,Ee===0&&$e(ie)),Z!==t){for($=Q,de=[],Ie=i.charAt(Q),B.test(Ie)?Q++:(Ie=t,Ee===0&&$e(ue));Ie!==t;)de.push(Ie),Ie=i.charAt(Q),B.test(Ie)?Q++:(Ie=t,Ee===0&&$e(ue));$=i.substring($,Q),H=ot($)}else Q=H,H=t;return Ee--,H===t&&(Z=t,Ee===0&&$e(K)),H}function Ze(){var H,Z,$,de;return Ee++,H=Q,at(),i.charCodeAt(Q)===40?(Z=b,Q++):(Z=t,Ee===0&&$e(Ke)),Z!==t?($=ee(),$!==t?(at(),i.charCodeAt(Q)===41?(de=x,Q++):(de=t,Ee===0&&$e(Se)),de!==t?H=Lt($):(Q=H,H=t)):(Q=H,H=t)):(Q=H,H=t),Ee--,H===t&&Ee===0&&$e(ae),H}function pt(){var H,Z,$;return Ee++,H=Q,i.substr(Q,3)===_?(Z=_,Q+=3):(Z=t,Ee===0&&$e(We)),Z===t&&(i.substr(Q,3)===w?(Z=w,Q+=3):(Z=t,Ee===0&&$e(me)),Z===t&&(i.substr(Q,7)===T?(Z=T,Q+=7):(Z=t,Ee===0&&$e(Ne)),Z===t&&(i.charCodeAt(Q)===42?(Z=S,Q++):(Z=t,Ee===0&&$e(et))))),Z!==t?(at(),$=ke(),$===t&&($=null),H=Et(Z,$)):(Q=H,H=t),Ee--,H===t&&(Z=t,Ee===0&&$e(Ge)),H}function at(){var H,Z;for(Ee++,H=[],Z=i.charAt(Q),z.test(Z)?Q++:(Z=t,Ee===0&&$e(Ce));Z!==t;)H.push(Z),Z=i.charAt(Q),z.test(Z)?Q++:(Z=t,Ee===0&&$e(Ce));return Ee--,Z=t,Ee===0&&$e(Ye),H}if(ws=r(),e.peg$library)return{peg$result:ws,peg$currPos:Q,peg$FAILED:t,peg$maxFailExpected:si,peg$maxFailPos:Bn};if(ws!==t&&Q===i.length)return ws;throw ws!==t&&Q<i.length&&$e(gl()),$h(si,Bn<i.length?i.charAt(Bn):null,Bn<i.length?$o(Bn,Bn+1):$o(Bn,Bn))}var Fh=0xffffffffffffffffn;function hf(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function lg(i,e){return i*e&Fh}function lM(i){return function(){let e=BigInt(i&Fh),t=BigInt(i>>64n&Fh),n=lg(hf(lg(e,5n),7n),9n);return t^=e,e=(hf(e,24n)^t^t<<16n)&Fh,t=hf(t,37n),i=t<<64n|e,n}}var zh=lM(0xa187eb39cdcaed8f31c4b365b102e01en),cM=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>zh()))),hM=Array.from({length:8},()=>zh()),uM=Array.from({length:16},()=>zh()),uf=zh(),Pn="w",ii="b",en="p",gf="n",kh="b",dl="r",Ks="q",ln="k",df="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Vo=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,h=pn(r),d=pn(o);this.color=n,this.piece=s,this.from=h,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let u in rt)rt[u]&a&&(this.flags+=Nr[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Nr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Nr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Nr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Nr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Nr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Nr.BIG_PAWN)>-1}},yn=-1,Nr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var rt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},_f={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},dM={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},fM={..._f,...dM},it={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},ff={b:[16,32,17,15],w:[-16,-32,-17,-15]},cg={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},pM=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],mM=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],gM={p:1,n:2,b:4,r:8,q:16,k:32},_M="pnbrqkPNBRQK",hg=[gf,kh,dl,Ks],yM=7,vM=6,xM=1,bM=0,Bh={[ln]:rt.KSIDE_CASTLE,[Ks]:rt.QSIDE_CASTLE},qs={w:[{square:it.a1,flag:rt.QSIDE_CASTLE},{square:it.h1,flag:rt.KSIDE_CASTLE}],b:[{square:it.a8,flag:rt.QSIDE_CASTLE},{square:it.h8,flag:rt.KSIDE_CASTLE}]},MM={b:xM,w:vM},pf="--";function Ur(i){return i>>4}function fl(i){return i&15}function dg(i){return"0123456789".indexOf(i)!==-1}function pn(i){let e=fl(i),t=Ur(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function ul(i){return i===Pn?ii:Pn}function SM(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(dg(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function wM(i,e){let t=i.from,n=i.to,s=i.piece,r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let h=e[l].from,d=e[l].to,u=e[l].piece;s===u&&t!==h&&n===d&&(r++,Ur(t)===Ur(h)&&o++,fl(t)===fl(h)&&a++)}return r>0?o>0&&a>0?pn(t):a>0?pn(t).charAt(1):pn(t).charAt(0):""}function Xs(i,e,t,n,s,r=void 0,o=rt.NORMAL){let a=Ur(n);if(s===en&&(a===yM||a===bM))for(let l=0;l<hg.length;l++){let c=hg[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|rt.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function ug(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:en:(e=e.toLowerCase(),e==="o"?ln:e)}function mf(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Oh=class{_board=new Array(128);_turn=Pn;_header={};_kings={w:yn,b:yn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=df,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:yn,b:yn},this._turn=Pn,this._castling={w:0,b:0},this._epSquare=yn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...fM},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:a,error:l}=SM(e);if(!a)throw new Error(l)}let r=s[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(dg(l))o+=parseInt(l,10);else{let c=l<"a"?Pn:ii;this._put({type:l.toLowerCase(),color:c},pn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=rt.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=rt.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=rt.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=rt.QSIDE_CASTLE),this._epSquare=s[3]==="-"?yn:it[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=it.a8;o<=it.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===Pn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==it.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[Pn]&rt.KSIDE_CASTLE&&(s+="K"),this._castling[Pn]&rt.QSIDE_CASTLE&&(s+="Q"),this._castling[ii]&rt.KSIDE_CASTLE&&(s+="k"),this._castling[ii]&rt.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==yn)if(e)r=pn(this._epSquare);else{let o=this._epSquare+(this._turn===Pn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===en){this._makeMove({color:c,from:l,to:this._epSquare,piece:en,captured:en,flags:rt.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=pn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return cM[s][r][e]}_epKey(){return this._epSquare===yn?0n:hM[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return uM[e]}_computeHash(){let e=0n;for(let t=it.a8;t<=it.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=uf),e}_updateSetup(e){this._history.length>0||(e!==df?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(df)}get(e){return this._board[it[e]]}findPiece(e){let t=[];for(let n=it.a8;n<=it.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(pn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(_M.indexOf(e.toLowerCase())===-1||!(n in it))return!1;let s=it[n];if(e==ln&&!(this._kings[t]==yn||this._kings[t]==s))return!1;let r=this._board[s];return r&&r.type===ln&&(this._kings[r.color]=yn),this._set(s,{type:e,color:t}),e===ln&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(it[e]),t&&t.type===ln&&(this._kings[t.color]=yn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[it.e1]?.type===ln&&this._board[it.e1]?.color===Pn,t=this._board[it.e8]?.type===ln&&this._board[it.e8]?.color===ii;(!e||this._board[it.a1]?.type!==dl||this._board[it.a1]?.color!==Pn)&&(this._castling.w&=-65),(!e||this._board[it.h1]?.type!==dl||this._board[it.h1]?.color!==Pn)&&(this._castling.w&=-33),(!t||this._board[it.a8]?.type!==dl||this._board[it.a8]?.color!==ii)&&(this._castling.b&=-65),(!t||this._board[it.h8]?.type!==dl||this._board[it.h8]?.color!==ii)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===yn)return;let e=this._epSquare+(this._turn===Pn?-16:16),t=this._epSquare+(this._turn===Pn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==ul(this._turn)||this._board[t]?.type!==en){this._hash^=this._epKey(),this._epSquare=yn;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===en;n.some(s)||(this._hash^=this._epKey(),this._epSquare=yn)}_attacked(e,t,n){let s=[];for(let r=it.a8;r<=it.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],a=r-t;if(a===0)continue;let l=a+119;if(pM[l]&gM[o.type]){if(o.type===en){if(a>0&&o.color===Pn||a<=0&&o.color===ii)if(n)s.push(pn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(pn(r));continue}else return!0;let c=mM[l],h=r+c,d=!1;for(;h!==t;){if(this._board[h]!=null){d=!0;break}h+=c}if(!d)if(n){s.push(pn(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,it[e],!0):this._attacked(this._turn,it[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(ul(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,it[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,s=0;for(let r=it.a8;r<=it.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===kh&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[kh]===1||e[gf]===1))return!0;if(n===e[kh]+2){let r=0,o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let s=this._moves({square:t,piece:n});return e?s.map(r=>new Vo(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=ul(a),c=it.a8,h=it.h1,d=!1;if(s)if(s in it)c=h=it[s],d=!0;else return[];for(let f=c;f<=h;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:g}=this._board[f],y;if(g===en){if(r&&r!==g)continue;y=f+ff[a][0],this._board[y]||(Xs(o,a,f,y,en),y=f+ff[a][1],MM[a]===Ur(f)&&!this._board[y]&&Xs(o,a,f,y,en,void 0,rt.BIG_PAWN));for(let m=2;m<4;m++)y=f+ff[a][m],!(y&136)&&(this._board[y]?.color===l?Xs(o,a,f,y,en,this._board[y].type,rt.CAPTURE):y===this._epSquare&&Xs(o,a,f,y,en,en,rt.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,p=cg[g].length;m<p;m++){let b=cg[g][m];for(y=f;y+=b,!(y&136);){if(!this._board[y])Xs(o,a,f,y,g);else{if(this._board[y].color===a)break;Xs(o,a,f,y,g,this._board[y].type,rt.CAPTURE);break}if(g===gf||g===ln)break}}}}if((r===void 0||r===ln)&&(!d||h===this._kings[a])){if(this._castling[a]&rt.KSIDE_CASTLE){let f=this._kings[a],g=f+2;!this._board[f+1]&&!this._board[g]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,g)&&Xs(o,a,this._kings[a],g,ln,void 0,rt.KSIDE_CASTLE)}if(this._castling[a]&rt.QSIDE_CASTLE){let f=this._kings[a],g=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,g)&&Xs(o,a,this._kings[a],g,ln,void 0,rt.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let u=[];for(let f=0,g=o.length;f<g;f++)this._makeMove(o[f]),this._isKingAttacked(a)||u.push(o[f]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(pf,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===pn(r[o].from)&&e.to===pn(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&rt.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new Vo(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=ul(t);if(this._push(e),e.flags&rt.NULL_MOVE){t===ii&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=yn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&rt.EP_CAPTURE&&(this._turn===ii?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===ln){if(this._kings[t]=e.to,e.flags&rt.KSIDE_CASTLE){let s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&rt.QSIDE_CASTLE){let s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=qs[t].length;s<r;s++)if(e.from===qs[t][s].square&&this._castling[t]&qs[t][s].flag){this._castling[t]^=qs[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=qs[n].length;s<r;s++)if(e.to===qs[n][s].square&&this._castling[n]&qs[n][s].flag){this._castling[n]^=qs[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&rt.BIG_PAWN){let s;t===ii?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===en&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===en&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=yn}else this._epSquare=yn;e.piece===en?this._halfMoves=0:e.flags&(rt.CAPTURE|rt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===ii&&this._moveNumber++,this._turn=n,this._hash^=uf}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new Vo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=uf;let n=this._turn,s=ul(n);if(t.flags&rt.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&rt.EP_CAPTURE){let r;n===ii?r=t.to-16:r=t.to+16,this._set(r,{type:en,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(rt.KSIDE_CASTLE|rt.QSIDE_CASTLE)){let r,o;t.flags&rt.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],s=!1;for(let u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),s=!0;s&&this._history.length&&n.push(e);let r=u=>{let f=this._comments[this.fen()];if(typeof f<"u"){let g=u.length>0?" ":"";u=`${u}${g}{${f}}`}return u},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let u=o.pop();if(!u)break;if(!this._history.length&&u.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else u.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(u,f){for(let g of f.split(" "))if(g){if(u+g.length>t){for(;c();)u--;n.push(e),u=0}n.push(g),u+=g.length,n.push(" "),u++}return c()&&u--,u},d=0;for(let u=0;u<a.length;u++){if(d+a[u].length>t&&a[u].includes("{")){d=h(d,a[u]);continue}d+a[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):u!==0&&(n.push(" "),d++),n.push(a[u]),d+=a[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??_f[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=_f[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let s=aM(e);this.reset();let r=s.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&rt.KSIDE_CASTLE)n="O-O";else if(e.flags&rt.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&rt.NULL_MOVE)return pf;if(e.piece!==en){let s=wM(e,t);n+=e.piece.toUpperCase()+s}e.flags&(rt.CAPTURE|rt.EP_CAPTURE)&&(e.piece===en&&(n+=pn(e.from)[0]),n+="x"),n+=pn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=mf(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==pf)return{color:this._turn,from:0,to:0,piece:"k",flags:rt.NULL_MOVE};let s=ug(n),r=this._moves({legal:!0,piece:s});for(let u=0,f=r.length;u<f;u++)if(n===mf(this._moveToSan(r[u],r)))return r[u];if(t)return null;let o,a,l,c,h,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(d=!0))),s=ug(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let u=0,f=r.length;u<f;u++)if(l){if((!o||o.toLowerCase()==r[u].piece)&&it[l]==r[u].from&&it[c]==r[u].to&&(!h||h.toLowerCase()==r[u].promotion))return r[u];if(d){let g=pn(r[u].from);if((!o||o.toLowerCase()==r[u].piece)&&it[c]==r[u].to&&(l==g[0]||l==g[1])&&(!h||h.toLowerCase()==r[u].promotion))return r[u]}}else if(n===mf(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=it.a8;t<=it.h1;t++){if(fl(t)===0&&(e+=" "+"87654321"[Ur(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===Pn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=it.a8;n<=it.h1;n++)this._board[n]==null?t.push(null):t.push({square:pn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in it){let t=it[e];return(Ur(t)+fl(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?n.push(new Vo(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[ln,Ks])t[s]!==void 0&&(t[s]?this._castling[e]|=Bh[s]:this._castling[e]&=~Bh[s]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[ln]===void 0||t[ln]===n[ln])&&(t[Ks]===void 0||t[Ks]===n[Ks])}getCastlingRights(e){return{[ln]:(this._castling[e]&Bh[ln])!==0,[Ks]:(this._castling[e]&Bh[Ks])!==0}}moveNumber(){return this._moveNumber}};var Kt=i=>document.querySelector(i),Di=Kt("canvas"),Zs=Kt("aside"),Ys=Kt("dialog"),Xh=Kt("#angle"),Wi=Kt("#skip"),Vh=new Mh({canvas:Di,alpha:!0,antialias:!0}),hn=new Ma,Ht=new _n(36,1,.1,100),fg=$0(hn),pg=ag(hn),Hn=document.createElement("div");Hn.id="cinema";Kt("section").append(Hn);var yf;function Kh(i){if(yf!==i&&(yf=i,document.body.classList.toggle("cinematic",!!i),delete Hn.dataset.phase,i)){let e=t=>t.key[0]==="w"?"Frost":"Eclipse";Hn.textContent=e(i.a)+" "+ti[i.a.t]+"   \u2694   "+e(i.d)+" "+ti[i.d.t],i.mate&&(Hn.textContent=e(i.a)+" wins"),Hn.dataset.title=i.plan.title,Hn.dataset.sequence=i.plan.id||"mate",Hn.dataset.duration=i.duration,Wi.textContent=vf.matches?"Tap to skip":"Click to skip"}}var vf=matchMedia("(pointer: coarse)"),St=null,Go=tg(Di,Xh,()=>!!xt,()=>tn()?St?.side||"w":null);hn.add(new Wa(16774108,9015756,1.7));for(let[i,e,t]of[[-5,4,16769455],[4,-6,10538751]]){let n=new as(t,2.4);n.position.set(i,6,e),hn.add(n)}var Sg=new On,TM={},EM={};function Ii(i,e,t,n,s,r,o,a,l){let c=l===void 0?Sg:EM[l]??=new dn(l*.5,.5,1,10),h=new tt(c,TM[e]??=new jn({fog:!1,color:e,metalness:.32,roughness:.46,flatShading:!0}));return h.position.set(t,n,s),h.scale.set(r,o,a),i.add(h),h}var Hh=15185500,wg=1383469,Li={},Br=i=>new k(i.charCodeAt(0)-100.5,0,4.5-Number(i[1])),AM=hn.children.length,Gn=new vt;Ii(Gn,wg,0,-.31,0,8.59,.5,8.59);for(let i of[-.075,-.14,-.49])Ii(Gn,i===-.14?9725511:Hh,0,i,0,8.62,.028,8.62);for(let i of[-1,1]){for(let e of[4.013,4.266])Ii(Gn,Hh,0,-.046,e*i,8.55,.02,.018),Ii(Gn,Hh,e*i,-.046,0,.018,.02,8.55);for(let e=-3;e<=3;e++)Ii(Gn,11306581,e,-.038,4.135*i,.044,.01,.044).rotation.y=.785,Ii(Gn,11306581,4.135*i,-.038,e,.044,.01,.044).rotation.y=.785}for(let i of[-4.15,4.15])for(let e of[-4.15,4.15])Ii(Gn,Hh,i,-.24,e,.385,.62,.385,1),Ii(Gn,wg,i,.084,e,.3,.056,.3,1),Ii(Gn,e>0?6807284:11700991,i,.152,e,.195,.119,.195,.025);us(Gn,"board-frame");Gn.children[0].material=Gn.children[0].material.clone();Gn.children[0].material.fog=!1;hn.add(Gn);for(let i=0;i<8;i++)for(let e=1;e<=8;e++){let t="abcdefgh"[i]+e;Li[t]=Ii(hn,(i+e)%2?3493481:12766162,i-3.5,-.056,4.5-e,.991,.11,.991),Li[t].name=t,Li[t].base=Li[t].material}$m(Li);for(let i of new Set(Object.values(Li).map(e=>e.material))){let e=new Ln(Sg,i,32),t=0;for(let n of Object.values(Li))n.material===i&&(n.updateMatrixWorld(),n.visible=!1,e.setMatrixAt(t++,n.matrix));hn.add(e)}Ym(hn,Ii);var PM=sg(hn),RM=new Rt().setFromPoints(Array.from({length:2500},()=>new k().randomDirection().multiplyScalar(30)));hn.add(new pr(RM,new Ns({size:.046,color:16768932})));var Tg=Zm(hn,Vh,hn.children.slice(AM).filter(i=>!Li[i.name])),Ci=eg(hn),Sf=Km(hn,Li),xf=!0,mg="",bf,Gh=!1,er=()=>{xf=!0},Vr=Qm(Zs,{choose:Bg,canMove:Ko,hover:pl,redraw:er,modal:Ys,undo:Lg,hint:kM}),$s=b0(Kt("section"),()=>{Wt("guided",1),Ss=null,tn()&&Ue&&fi(di)}),qi=jm(Zs,{resign:OM,draw:zM,again:VM,menu:()=>cn("")}),Eg=typeof _t=="function"?_t({panel:Zs,botName:Pr,ui:Wn,resetClock:Th,busy:()=>tn()&&!Ut,begin(i,e){cn("local",i,e)},fallback(){cn("pc")},menu(){cn("")},apply(i){qh(i,!0)},notify:qi.notify,end(i,e,t){St&&!Ut&&(Or(i,e,t),Wn())}}):null,Ms=typeof gt=="function"?gt({panel:Zs}):null;function tn(){return["pc","local"].includes(xt)}function Ag(){return{game:Ue,mode:xt,result:Ut,previous:Wo,checked:bf,selected:di,options:zr,hint:Ss,goal:Vt?.text,label:Vt?.label,verdict:Vt&&Ut?ml:"",canUndo:Ig()}}function pl(i){i!==mg&&(mg=i,Sf.hover(i||null),Vr.inspect(i),er())}for(let i of["input","click","wheel","pointerup","pointercancel","visibilitychange"])document.addEventListener(i,er,{capture:!0,passive:!0});window.addEventListener("resize",er);typeof ResizeObserver<"u"&&new ResizeObserver(er).observe(Di);var wf="wr",Tf,Gi=null;function Js({color:i,type:e,square:t},n=Ih(i+e)){let s=I0(i+e,n);return s.position.copy(Br(t)),s.rotation.y=i==="w"?Math.PI:0,hn.add(s),s}function Pg(i){i.mesh.material.userData.burn.value=0,i.mesh.material.userData.power.value=1,i.spent?.dispose(),i.mesh.skeleton.dispose(),hn.remove(i)}function Rg(){for(let i of Object.values(Pt))Pg(i);Pt={}}function CM(i){let e={},t=Ue.board().flat();for(let n of t){if(!n)continue;let s=Pt[n.square];s&&s!==i.a&&s!==i.d&&s!==i.castle?.rook&&s.key===n.color+n.type&&(s.visible=!0,e[n.square]=s)}for(let[n,s]of Object.entries(Pt))e[n]||Pg(s);for(let n of t)n&&!e[n.square]&&(e[n.square]=Js(n));Pt=e,fi("")}function Ef(i,e,t=!1){Rg(),Gi=null,t||Ci.reset(),wf=i,Tf=e;let n=Pt.d4=Js({color:i[0],type:i[1],square:"d4"},e);n.position.set(0,0,0),n.rotation.y=.33}function IM(){Ef(wf,Tf),Gi={a:Pt.d4,from:new k(-1.5,0,-1.9),to:new k(1.5,0,1.9),start:performance.now(),duration:Pt.d4.t==="r"?3960:Pt.d4.t==="n"?1640:2900}}var Ue,Pt={},xt="",Ut="",di="",zr=[],ze,Xo,ui,ml="",Un=null,Vt=null,js=0,Ss=null,bs,Qs=null;function Or(i,e,t){if(Ut)return;if(Ut=i,ml=e,Un=t,clearTimeout(Xo),ui?.terminate(),ui=null,Ys.close(),Ss=null,$s.close(),fi(""),Ms?.clear(),Vt)return DM();!St&&Jt.length&&Wt("currentGame",null);let n=p0(Ue,xt,Ut,St?.label,e,js);if(St){Un&&Un===St.side&&St.claim&&Ms?.wonMatch(St.claim),Qs=Ms?{get html(){return Ms.note()}}:null;return}xt==="pc"&&Un==="w"&&Ue.isCheckmate()&&Ms?.beatBot(ks(),Jt.map(s=>s.san),js),Qs=xt!=="pc"?null:LM(n)}var Fr=(i,e,t)=>({id:i,label:e,run:t}),Wh=(i,e)=>window.crownStartWithAd?window.crownStartWithAd(i,e):i();function LM(i){let e=g0(),t=_0();if(i){i.first&&window.crownHappy?.();let s=[Ah(i.stars)];return i.reward?s.push('<strong class="prize">Unlocked: '+i.reward+"</strong>"):i.stars<3&&s.push('<span class="note">Win without hints or undo for three stars</span>'),{get html(){return'<div class="spoils">'+s.join("")+"</div>"+(Ms?.note()||"")},actions:e?[Fr("nextBot","Next: "+e.name,()=>{Rr(e.level),Wh(()=>cn("pc"),"next")})]:[]}}let n=[];return Un==="b"&&Ue.isCheckmate()&&n.push(Fr("takeBack","Take back last move",Lg)),Un==="b"&&t&&n.push(Fr("easier","Try "+t.name+" (easier)",()=>{Rr(t.level),Wh(()=>cn("pc"),"next")})),Un==="b"&&!t&&n.push(Fr("practice","Try a mini battle",()=>{cn(""),Od(Af)})),{html:Un==="b"?'<div class="spoils"><span class="note">So close! Every battle teaches you something.</span></div>':"",actions:n}}function DM(){let i=Un==="w";if(Vt.kind==="daily"&&!i){Qs={title:"Not solved yet",again:"Try again"};return}if(Vt.kind==="daily"){let n=a0(Vt.day);n.reward&&window.crownHappy?.(),Ms?.solved(Vt.day,Jt.map(s=>s.san)),Qs={title:"Challenge solved!",again:"Play again",get html(){return'<div class="spoils"><strong class="prize">'+(n.reward?"Unlocked: "+n.reward:n.streak+"-day streak")+'</strong><span class="note">Come back tomorrow for a new one</span></div>'+(Ms?.note()||"")},actions:[Fr("nextBot","Play vs "+Pr(),()=>cn("pc"))]};return}let e=Fs.indexOf(Vt.battle),t=Fs[e+1];i&&Wt("miniBattles",[...new Set([...Dt("miniBattles",[]),Vt.battle.id])]),Qs={title:i?"Battle won!":"Not this time",again:i?"Play again":"Try again",html:"",actions:i?[t?Fr("nextBot","Next: "+t.title,()=>Af(t)):Fr("nextBot","Play vs "+Pr(),()=>cn("pc"))]:[]}}function Af(i){cn("pc",null,[],{kind:"mini",battle:i,fen:i.fen,text:i.text,label:"Mini battle \xB7 "+i.title}),qi.notify(i.tip)}function NM(){let{day:i}=ol(),[e,t]=zd[i%zd.length];cn("pc",null,[],{kind:"daily",day:i,fen:e,answer:t,text:"Checkmate in 2 moves",label:"Daily challenge"})}function UM(i){if(!Jt.length)return i.from+i.to===Vt.answer&&!i.promotion;Ue.move(i);let e=Ue.isCheckmate();return Ue.undo(),e}function Cg(){St||Vt||!tn()||Ut||Wt("currentGame",Jt.length?{mode:xt,level:ms.level,moves:Jt.map(i=>i.san),clock:t0(),helps:js}:null)}function BM(){let i=Dt("currentGame");try{i.mode==="pc"&&Rr(i.level),cn(i.mode==="local"?"local":"pc",null,i.moves),Th(i.clock),js=i.helps||0,Wn(),xt==="pc"&&Ue.turn()==="b"&&(Xo=setTimeout(Fg,500))}catch(e){console.warn("Saved game",e),Wt("currentGame",null),cn(""),qi.notify("That game could not be restored.")}}function FM(){let i=Dt("currentGame");return i?.moves?.length?(i.mode==="pc"?"Level "+i.level:"Two players")+" \xB7 Move "+(Math.floor(i.moves.length/2)+1):""}function Ig(){return xt==="pc"&&!St&&Vt?.kind!=="daily"&&Jt.length>0}function Lg(){if(!(!Ig()||Ut&&!(Un==="b"&&Ue.isCheckmate()))){clearTimeout(Xo),ui?.terminate(),ui=null,Kh(null),ze=null,Wi.hidden=!0,Gh=!1,Ci.reset(),Ut&&!Vt&&m0();do Ue.undo(),Jt.pop();while(Ue.turn()!=="w"&&Jt.length);Wo=Jt.at(-1),Vr.settle(Wo),Ut="",Un=null,ml="",Qs=null,Ss=null,js++,qi.reset(),Nd(),Yh(),Cg(),Wn()}}function kM(){if(xt!=="pc"||!Ko()||bs)return;let i=Ue.fen(),e=t=>{if(bs?.terminate(),bs=null,!t||Ut||!tn()||Ue.fen()!==i)return;let n=Ue.moves({verbose:!0}).find(s=>s.san===t);n&&(js++,Ss={from:n.from,to:n.to},fi(""))};if(Vt?.kind==="daily"){let t=Ue.moves({verbose:!0});return e((Jt.length?t.find(n=>n.san.endsWith("#")):t.find(n=>n.from+n.to===Vt.answer))?.san)}try{bs=new Worker("./bot.js"),bs.onmessage=t=>e(t.data),bs.onerror=t=>{t.preventDefault(),e()},bs.postMessage({fen:i,level:n0})}catch{e()}}function Dg(){if(!$s.active)return;let i=Jt.filter(e=>e.color==="w");i.some(e=>e.captured)||i.length>=2?$s.show(4):i.length?$s.show(3):$s.show(di?2:1)}function OM(i){if(!(Ut||!tn())){if(St){St.resign()||qi.notify("Reconnecting. Try again shortly.");return}qo(!0)||(Or(i==="w"?"Eclipse wins":"Frost wins","Resignation",i==="w"?"b":"w"),Wn())}}function zM(i){if(!(Ut||!tn())){if(St){St.draw(i)||qi.notify("Reconnecting. Try again shortly.");return}if(xt==="pc"){let e={p:1,n:3,b:3,r:5,q:9,k:0},t=Ue.board().flat().filter(Boolean),n=t.reduce((s,r)=>s+(r.color==="w"?1:-1)*e[r.type],0);if(n<3&&!(t.length<=10&&n>=0))return qi.notify(Pr()+" declined the draw.")}qo(!0)||(Or("Draw","Draw by agreement",null),Wn())}}function VM(){if(St)return St.rematch();window.crownStartWithAd?window.crownStartWithAd(gg,"next"):gg()}var gg=()=>cn(xt,null,[],Vt);function Yh(){if(Rg(),xt==="forge")return fi("");if(!xt){let i=Pt.c4=Js({color:"w",type:"r",square:"c4"}),e=Pt.f4=Js({color:"b",type:"q",square:"f4"});i.position.set(-1.29,0,0),e.position.set(1.29,0,0),i.rotation.y=.49,e.rotation.y=-.49;for(let t of[i,e])t.scale.setScalar(1.35);return fi("")}Ue.board().flat().filter(Boolean).forEach(i=>Pt[i.square]=Js(i)),fi("")}var Wo,Jt=[];function fi(i){di=i,zr=i?Ue.moves({square:i,verbose:!0}):[],bf=Ue.inCheck()?Ue.board().flat().find(e=>e?.type==="k"&&e.color===Ue.turn())?.square:null,pl(""),er(),Sf.mark(di,zr,Wo,bf,Ss),Dg(),Ng()}function Ng(){let i=Kt("#pieceInfo");if(i.hidden=!di||!!Ut||$s.active,!i.hidden){let{type:e}=Ue.get(di);i.textContent=ti[e]+"  \xB7  "+(zr.length?Rh[e]:Ue.inCheck()?"cannot protect your king":"no free squares right now")}tn()&&Vr.update(Ag())}var _g=(i,e,t)=>"<label>"+i+'<select id="'+e+'">'+Object.entries(ti).map(([n,s])=>'<option value="'+n+'" '+(t===n?"selected":"")+">"+s+"</option>").join("")+"</select></label>",yg={};Kt("#preview").onclick=()=>cn("demo");function Wn(){if(er(),window.crownPlay(!!(tn()&&!Ut&&!document.hidden)),document.body.classList.toggle("playing",tn()),document.body.classList.toggle("title",!xt),Kt("#preview").hidden=!!xt,document.body.classList.toggle("studio",xt==="forge"),document.body.classList.toggle("arena",xt==="demo"),xt==="forge"){Kt("#march")||T0(Zs,Ef,IM);return}if(xt==="demo"){Kt("#attacker")||(Zs.innerHTML='<small>COMBAT PREVIEW</small><h1>Duel arena</h1><label>Attacking faction<select id="team"><option value="w">Frost</option><option value="b">Eclipse</option></select></label><div class="fields">'+_g("Attacker","attacker","p")+_g("Defender","defender","p")+'</div><span>King defeats are exclusive to this preview.</span><button class="primary" id="duel">Play duel</button><button data-mode="forge">Armory</button><button data-mode="">Back to menu</button>',Kt("#duel").onclick=()=>{ze=null,Yh();let i=Kt("#team").value,e=Pt.d4=Js({type:Kt("#attacker").value,color:i,square:"d4"}),t=Pt.e5=Js({type:Kt("#defender").value,color:i==="w"?"b":"w",square:"e5"});ze={a:e,d:t,start:performance.now(),from:Br("d4"),to:Br("e5")};let n=e.t+t.t;yg[n]??=0,ze.plan=tf(ze,{preview:!0,ordinal:yg[n]++}),ze.duration=ze.plan.duration,Wi.hidden=!1,Kt("#duel").textContent="Replay duel"},Kt("#duel").click());return}if(xt){Dg(),Vr.mount({...Ag(),winner:Un,level:ks()+1+" \xB7 "+Pr(),history:Jt}),St?.render(Ut),qi.sync({controller:St,result:Ut,mode:xt,scenario:Vt,finale:Qs,reason:ml,winner:Un,animating:!!ze,side:St?.side||(xt==="pc"?"w":Ue.turn()),moves:Jt.length}),qo();return}Zs.innerHTML=d0(FM()),Eg?.menu(),Ms?.menu(),Kt("#botLevel").onchange=i=>{Rr(i.target.value),Wn(),Kt("#botLevel").focus({preventScroll:!0})},Ng(),qo()}function qo(i=!1){return St?(il(Ue.turn(),!Ut),!1):!tn()||Ut&&!i?(Ut&&tn()&&il(Ue.turn(),!1),!1):il(Ue.turn(),!ze,i)?(fi(""),il(Ue.turn(),!0,!0),clearTimeout(Xo),Ys.close(),Or((Ue.turn()==="w"?"Eclipse":"Frost")+" wins on time","Time expired",Ue.turn()==="w"?"b":"w"),Wn(),!0):!1}setInterval(qo,150);function cn(i,e=null,t=[],n=null){qi.reset(),Un=null,ml="",Qs=null,Vt=n,js=0,Ss=null,$s.close(),bs?.terminate(),bs=null,St&&St!==e&&St.close(),St=e,ui?.terminate(),ui=null,Kh(null),Vr.reset(e?.side),Go.reset(!0),Gi=null,Gh=!1,Ci.reset(),clearTimeout(Xo),ze=null,Wi.hidden=!0,Ys.close(),Th(n?{w:0,b:0}:void 0),xt=i,Ut="",Go.configure(),Xh.value=e?.side==="b"?180:0,Ue=new Oh(n?.fen),Jt=t.map(s=>Ue.move(s)),Wo=Jt.at(-1),i==="demo"&&Ue.clear(),i==="pc"&&!n&&!t.length&&!Dt("guided")&&!f0()&&(Ss={from:"e2",to:"e4"},$s.start()),Yh(),Wn()}Zs.onclick=i=>{let e=i.target;if(e.id==="settings")return e0();if(e.id==="history")return y0();if(e.id==="howTo")return x0();let t=e.closest("#continueGame,#openMap,#openDaily,#openMini")?.id;if(t==="continueGame")return Wh(BM,"start");if(t==="openMap")return v0({changed:Wn,play:()=>Wh(()=>cn("pc"),"start")});if(t==="openDaily")return NM();if(t==="openMini")return Od(Af);let n=i.target.closest("[data-mode]");if(n){let s=n.dataset.mode;s&&["pc","local"].includes(s)&&window.crownStartWithAd?window.crownStartWithAd(()=>cn(s),"start"):cn(s)}};Kt("#reset").onclick=()=>{Go.reset(),yf||(Xh.value=St?.side==="b"?180:0)};Kt("#reset").onpointerup=i=>{i.pointerType==="touch"&&Kt("#reset").click()};async function HM(){await A0(),cn(""),Eg?.init(),window.requestIdleCallback&&window.requestIdleCallback(Tg.prepare,{timeout:4e3}),P0().then(er).catch(()=>{}),document.addEventListener("visibilitychange",Wn),window.addEventListener("pageshow",Wn),Vh.setAnimationLoop(WM)}var Mf=new Xa;function Ko(){return tn()&&!ze&&!Ut&&(xt!=="pc"||Ue.turn()==="w")&&(!St||St.canMove(Ue.turn()))}function Ug(i){return Mf.setFromCamera({x:i.offsetX/Di.clientWidth*2-1,y:1-i.offsetY/Di.clientHeight*2},Ht),Mf.intersectObjects(Object.values(Li))[0]?.object}Di.addEventListener("pointermove",i=>{let e=Ko()&&!i.buttons&&i.pointerType==="mouse"&&Ug(i),t=e&&(Ue.get(e.name)?.color===Ue.turn()||zr.some(n=>n.to===e.name));pl(e?.name||""),i.buttons||(Di.style.cursor=t?"pointer":"")});Di.addEventListener("pointerleave",()=>pl(""));Di.onclick=i=>{if(tn()&&ze?.d&&performance.now()-ze.born>450)return Wi.onclick();if(!Ko())return;let e=Ug(i),n=e&&(Ue.get(e.name)?.color===Ue.turn()||zr.some(r=>r.to===e.name))?e:Mf.intersectObjects([...Object.values(Li),...Object.values(Pt)],!0)[0]?.object;if(!n)return;for(;n.parent!==hn;)n=n.parent;let s=n.name||Object.keys(Pt).find(r=>Pt[r]===n);Bg(s)};function Bg(i){if(!Ko()||!i)return;let e=zr.find(t=>t.to===i);if(!e){let t=Ue.get(i);fi(t?.color===Ue.turn()&&i!==di?i:""),t&&t.color!==Ue.turn()&&pl(i);return}if(e.promotion){Ys.innerHTML="<h2>Promote pawn</h2>";for(let[t,n]of Object.entries({q:"Queen",r:"Rook",b:"Bishop",n:"Knight"})){let s=document.createElement("button");s.textContent=n,Ys.append(s),s.onclick=()=>{Ys.close(),qh({from:di,to:i,promotion:t})}}Ys.showModal()}else qh({from:di,to:i})}function qh(i,e=!1){if(St&&!e){Ko()&&St.submit(i,Jt.length),fi("");return}if(ze&&kr(),qo(!0))return;if(Vt?.kind==="daily"&&Ue.turn()==="w"&&!UM(i))return js++,fi(""),qi.notify(Jt.length?"That is not checkmate. Look again!":"Not quite. Look for a stronger move!");let t=Ue.move(i);Wo=t,Jt.push(t),Ss=null,fi("");let n=Vt?.kind==="mini"&&c0(Vt.battle,Ue,t);n?Or(n[0]?"Frost wins":n[1]==="Your king was trapped"?"Eclipse wins":"Draw",n[1],n[0]?"w":n[1]==="Your king was trapped"?"b":null):!St&&Ue.isGameOver()&&(Ue.isCheckmate()?Or((t.color==="w"?"Frost":"Eclipse")+" wins","Checkmate",t.color):Or("Draw",Ue.isStalemate()?"Stalemate":Ue.isInsufficientMaterial()?"Insufficient material":Ue.isThreefoldRepetition()?"Threefold repetition":"Fifty-move rule",null));let s=Pt[t.from],r=t.captured&&Pt[t.isEnPassant()?t.to[0]+t.from[1]:t.to];if(ze={a:s,d:r,start:performance.now(),born:performance.now(),from:Br(t.from),to:Br(t.to)},Cg(),r){let o=Jt.filter(a=>a.piece===s.t&&a.captured===r.t).length-1;ze.plan=tf(ze,{ordinal:o,important:Ue.inCheck()||!!t.promotion,options:GM(s.t+r.t)}),ze.duration=ze.plan.duration}if(r&&localStorage.speed!=="0"){let o=Jt.at(-2);Q0(ze,t,o?.captured&&o.to===t.to)}if(t.isKingsideCastle()||t.isQueensideCastle()){let o=t.isKingsideCastle(),a=t.from[1],l=(o?"h":"a")+a;ze.castle={rook:Pt[l],start:Br(l),end:Br((o?"f":"d")+a)}}(r?localStorage.speed==="0":Vr.large)&&kr(),Wi.hidden=!ze?.d,Wn()}function GM(i){let{playback:e,effects:t,quality:n}=localStorage,s=localStorage.speed||"smart";if(s==="smart"){let r=Dt("seenDuels",[]);s=r.includes(i)?"3200":"6400",s==="6400"&&Wt("seenDuels",[...r,i])}return{speed:s,playback:e,effects:t,quality:n}}function kr(){if(!ze)return;if(ze.d&&Ci.reset(),Kh(null),xt==="demo"){let s=ze.a.t,r=ze.a.key[0];ze=null,Wi.hidden=!0,Yh(),Pt.e5=Js({type:s,color:r,square:"e5"});return}let i=!ze.mate&&Ue.isCheckmate()&&localStorage.speed!=="0",e=ze;if(ze=null,Wi.hidden=!0,CM(e),i){ze=og(Pt,Ue.turn(),performance.now()),ze.born=performance.now(),Wi.hidden=!1;return}let t=xt==="pc"&&!Ut&&Ue.turn()==="b",n=t&&e.walk&&!e.skipped?Math.round(1050*e.walk.scale):0;St||Nd(n),Vt&&Ut&&Un==="w"&&!Ue.isCheckmate()&&Ud(),Ue.isCheckmate()&&(St?St.side!==Ue.turn():xt==="local"||xt==="pc"&&Ue.turn()==="b")&&Ud(),t&&(Xo=setTimeout(Fg,n+280)),(Ut||St?.offer)&&Wn()}Wi.onclick=()=>{ze&&(ze.skipped=!0),kr()};function Fg(){if(xt!=="pc"||Ut||Ue.turn()!=="b")return;let i=Ue,e=Ue.fen(),t=n=>{Ue!==i||Ue.fen()!==e||(ui?.terminate(),ui=null,Ue===i&&!Ut&&xt==="pc"&&Ue.turn()==="b"&&qh(n||Ue.moves()[0]))};if(Vt?.kind==="daily"){let n,s=1/0;for(let r of Ue.moves()){Ue.move(r);let o=Ue.moves().filter(a=>a.endsWith("#")).length;Ue.undo(),o<s&&(s=o,n=r)}return t(n)}try{ui=new Worker("./bot.js"),ui.onmessage=n=>t(n.data),ui.onerror=n=>{n.preventDefault(),t()},ui.postMessage({fen:Ue.fen(),level:Vt?0:ks()})}catch{t()}}var vg=-100,xg=0,bg=0,Mg;function WM(i){if(document.hidden)return;if(Vr.large&&tn()&&!ze?.d){ze&&kr();return}let e=Gi||ze||Go.moving||Ci.active||Gh;if(!xf&&!e&&(tn()||i-vg<32))return;if(xf=!1,vg=i,Ht.up.set(0,1,0),ze?.walk){let u=ze,f=u.frame===void 0?0:Math.min(100,Math.max(0,i-u.frame));u.frame=i,u.elapsed+=f,u.start=i-u.elapsed+u.walk.total,u.walk.start=i-u.elapsed+u.walk.lead}let t=!!ze?.d;Kh(t?ze:null);let n=Di.clientWidth,s=Di.clientHeight;if(!n||!s)return;let r=localStorage.quality||"auto";(xg!==n||bg!==s||r!==Mg)&&(Mg=r,xg=n,bg=s,Vh.setDrawingBufferSize(n,s,Math.min(Math.max(devicePixelRatio,vf.matches?1:1.25),r==="low"?1:vf.matches?1.5:2,Math.sqrt((r==="low"?84e4:r==="high"?36e5:16e5)/(n*s))))),Ht.aspect=n/s;let o=Xh.value*Math.PI/180,a=Math.max(18,18.8/Ht.aspect);tn()&&Ht.aspect<1?a*=.76:s<470&&xt&&(a*=Ht.aspect<1?.86:1.07),Ht.position.set(Math.sin(o)*.57,.822,Math.cos(o)*.57).multiplyScalar(a);let l=new k(.58*Math.sin(o),.15,.58*Math.cos(o));if(fg(null),pg(null),Ci.hide(),PM(i,Pt,!xt,Ht,l,ze),tn()&&(Gh=j0(Pt,di,ze,i)),xt==="forge"){let u=Pt.d4,f=Gi?.start;if(Gi&&Ci.walk(Gi,i,Ht)){let b=Gi.to.clone();Ef(wf,Tf,!0),Pt.d4.position.copy(b)}let g=Pt.d4.position,y=Pt.d4.body.scale.y;l.copy(g),l.y=y*.526+Math.max(0,u.body.position.y)*.85;let m=Gi?Math.sin(Math.PI*(i-f)/Gi.duration):0,p=Math.max(1.18,1.06/Ht.aspect)*y*(2.02+.4*m);Ht.position.copy(l).add(new k(Math.sin(o)*p,(.12+m*.31)*y,Math.cos(o)*p))}let c=xt==="forge"?new k:null,h=0;if(ze){let{a:u,d:f,start:g,from:y,to:m}=ze;if(ze.mate){let p=Math.max(0,(i-g)/ze.duration);if(p>=1)kr();else{let b=pg(ze,p,Ht,l,Pt);p>.055&&p<.949&&(c=b)}}else if(!f)Ci.walk(ze,i,Ht)&&kr();else if(ze.walk&&i<g){let p=ze.walk,b=i<p.start?"face":i<p.start+p.duration?"approach":"guard";Hn.dataset.phase!==b&&(Hn.dataset.phase=b,Hn.dataset.title=p.label),i>=p.start&&Ci.walk(p,Math.min(i,p.start+p.duration),Ht),rf(ze,Ht,l)}else{let p=Math.max(0,(i-g)/ze.duration);if(p>=1)kr();else{ze.walk&&p<.1&&rf(ze,Ht,l),Hn.dataset.phase!=="duel"&&(Hn.dataset.phase="duel",Hn.dataset.title=ze.plan.title),p>.041&&p<.963&&(c=m.clone().addScaledVector(m.clone().sub(y).normalize(),-.52),h=Math.atan2(m.x-y.x,m.z-y.z));let b=fg(ze,p,Ht,l,Pt);!ze.plan.reduced&&b.age>=0&&!b.miss&&b.heavy&&ze.stomp!==b.index&&(Ci.stamp(b.source,b.contact,i),ze.stomp=b.index)}}}Sf.layer.visible=tn()&&!ze,Ci.tick(i,Ht),Go.switchDuel(xt==="demo"||!!ze?.d),Go.apply(Ht,l,ze?.d?ze:null);let d=tn()&&r!=="high"&&Ht.zoom<(r==="low"?2.25:1.64);for(let u of Object.values(Pt))R0(u,d&&u!==ze?.a&&u!==ze?.d&&u!==Pt[di]);Tg(c,i,h,Ht,r),Ht.lookAt(l),Ht.updateProjectionMatrix(),Vh.render(hn,Ht),window.crownReady()}HM().catch(i=>{console.error(i),window.crownFail()});})();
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
