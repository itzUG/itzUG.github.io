window.CROWN_PORTAL=true;window.CROWN_SOCKET="";window.CROWN_OFFLINE=true;
// The upload build sets CROWN_PORTAL and optionally CROWN_SOCKET.
const loading=document.getElementById('loading')
const statusLine=loading.querySelector('p')
const retry=loading.querySelector('button')
retry.onclick=()=>location.reload()
let sdk,playing=false,ready=false
function fail(){
 if(ready)return
 statusLine.textContent='The battlefield could not load. Check your connection and WebGL support.'
 retry.hidden=false
}
function script(src){
 return new Promise((resolve,reject)=>{
 const tag=document.createElement('script')
 tag.onload=resolve;tag.onerror=reject;tag.src=src
 document.head.append(tag)
 })
}
window.crownFail=fail
function report(event){
 try{sdk?.game[event]()}catch(e){console.warn(event,e)}
}
function audioSettings(settings){
 window.portalMuted=!!settings?.muteAudio
 window.dispatchEvent(new Event('portalvolume'))
}
window.crownPlay=active=>{
 if(playing===active)return
 playing=active
 report(active?'gameplayStart':'gameplayStop')
}
window.crownReady=()=>{
 if(ready)return
 ready=true
 report('loadingStop')
 loading.remove()
}
window.addEventListener('pagehide',()=>window.crownPlay(false))
async function boot(){
 if(window.CROWN_PORTAL&&!window.CROWN_OFFLINE){
 try{
 await Promise.race([
 (async()=>{
 await script('https://sdk.crazygames.com/crazygames-sdk-v3.js')
 await window.CrazyGames.SDK.init()
 })(),
 new Promise((_,reject)=>setTimeout(()=>reject(new Error('SDK timeout')),8000))
 ])
 sdk=window.CrazyGames.SDK
 report('loadingStart')
 audioSettings(sdk.game.settings)
 sdk.game.addSettingsChangeListener(audioSettings)
 }catch(error){console.warn('SDK unavailable',error)}
 }
 statusLine.textContent='Preparing the battlefield…'
 await script('./play.js')
 setTimeout(fail,15000)
}
boot().catch(fail)
