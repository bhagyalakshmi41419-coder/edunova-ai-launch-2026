(()=> {
"use strict";
const root=document.getElementById("dashboard");
if(!root||document.getElementById("novaHub"))return;
const $=id=>document.getElementById(id);
const PREF_KEY="edunova-premium-prefs-v1";
const CHAT_KEY="edunova-dashboard-v1";
const defaults={theme:"violet",text:"normal",motion:true};
let prefs={...defaults};
try{prefs={...defaults,...JSON.parse(localStorage.getItem(PREF_KEY)||"{}")}}catch{}
const style=document.createElement("style");
style.textContent=`
#dashboard.nova-theme-ocean #dashNew,#dashboard.nova-theme-ocean #dashCompose button{background:linear-gradient(135deg,#28a9c5,#4266d8)!important}
#dashboard.nova-theme-ocean .nova-mark{background:linear-gradient(145deg,#8ce9ef,#398cc9 55%,#4357bc);box-shadow:0 0 48px #42b8dc55}
#dashboard.nova-theme-emerald #dashNew,#dashboard.nova-theme-emerald #dashCompose button{background:linear-gradient(135deg,#29b58b,#397b9b)!important}
#dashboard.nova-theme-emerald .nova-mark{background:linear-gradient(145deg,#9cebc4,#36a985 55%,#276a9a);box-shadow:0 0 48px #36bd9955}
#dashboard.nova-large-text #dashMessages .message{font-size:16px;line-height:1.7}
#dashboard.nova-compact #dashMessages{gap:7px;padding:2px}
#dashboard.nova-compact #dashMessages .message{padding:9px 12px}
#dashboard.nova-reduced-motion *,#dashboard.nova-reduced-motion *:before,#dashboard.nova-reduced-motion *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
#novaHub{white-space:nowrap;background:linear-gradient(135deg,#8e70f8,#3d8ebc)!important;border:0!important;font-weight:800}
#novaHubOverlay{position:fixed;inset:0;z-index:240;background:#050711d9;backdrop-filter:blur(15px);display:grid;place-items:center;padding:14px}
#novaHubPanel{width:min(860px,100%);max-height:92vh;overflow:auto;background:linear-gradient(145deg,#18243b,#111629 60%,#1b1732);border:1px solid #8191bd55;border-radius:24px;padding:clamp(16px,3vw,28px);color:#f5f7ff;box-shadow:0 32px 110px #000b}
#novaHubPanel *{box-sizing:border-box}
#novaHubPanel button,#novaHubPanel input,#novaHubPanel select{font:inherit}
#novaHubPanel button{cursor:pointer;color:#f5f7ff;background:#202d48;border:1px solid #526486;border-radius:12px;padding:10px 13px}
#novaHubPanel button:hover{border-color:#b4a6ff;background:#2b3858}
#novaHubPanel button:focus-visible,#novaHubPanel input:focus-visible,#novaHubPanel select:focus-visible{outline:2px solid #bcaeff;outline-offset:2px}
#novaHubPanel button.primary{background:linear-gradient(135deg,#8e70f8,#3d8ebc);border:0;font-weight:800}
.nh-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.nh-kicker{font-size:10px;letter-spacing:2px;font-weight:850;color:#b9aaff}
.nh-head h2{font-size:clamp(25px,4vw,34px);letter-spacing:-1px;margin:6px 0}
.nh-sub{font-size:13px;color:#b7c3d9;line-height:1.6;max-width:570px}
.nh-close{flex:0 0 auto}
.nh-search{width:100%;margin:18px 0 14px;padding:13px 15px;background:#0c1425;color:white;border:1px solid #465a7b;border-radius:14px}
.nh-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.nh-card{min-width:0;padding:15px;border:1px solid #405477;border-radius:16px;background:linear-gradient(145deg,#1e2d48,#151d32)}
.nh-card .nh-icon{font-size:22px}
.nh-card h3{margin:8px 0 5px;font-size:14px}
.nh-card p{margin:0 0 12px;color:#b3bfd5;font-size:12px;line-height:1.5}
.nh-card button{width:100%}
.nh-section{margin-top:20px}
.nh-section h3{font-size:14px;margin:0 0 9px}
.nh-actions{display:flex;flex-wrap:wrap;gap:8px}
.nh-note{font-size:11px;color:#9eacc5;line-height:1.55;margin-top:10px}
.nh-settings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.nh-setting{padding:13px;border:1px solid #405477;border-radius:14px;background:#151f34}
.nh-setting label{display:block;font-size:12px;color:#c7d2e7;margin-bottom:7px}
.nh-setting select{width:100%;padding:10px;border-radius:10px;background:#0c1425;color:white;border:1px solid #465a7b}
.nh-status{min-height:18px;margin-top:10px;color:#aee9d5;font-size:12px}
.nh-shortcut{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #34445f;font-size:12px;color:#c2cde0}
.nh-shortcut kbd{background:#0b1425;border:1px solid #4c5e7b;border-radius:6px;padding:3px 7px;color:#f3f5ff}
@media(max-width:640px){#novaHubOverlay{padding:6px}#novaHubPanel{border-radius:17px;padding:14px}.nh-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.nh-settings{grid-template-columns:1fr}}
@media(max-width:390px){.nh-grid{grid-template-columns:1fr}}
`;
document.head.append(style);
function applyPrefs(){
 root.classList.remove("nova-theme-ocean","nova-theme-emerald","nova-large-text","nova-compact","nova-reduced-motion");
 if(prefs.theme==="ocean"||prefs.theme==="emerald")root.classList.add("nova-theme-"+prefs.theme);
 if(prefs.text==="large")root.classList.add("nova-large-text");
 if(prefs.text==="compact")root.classList.add("nova-compact");
 if(prefs.motion===false)root.classList.add("nova-reduced-motion");
}
function savePrefs(){try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch{}applyPrefs()}
applyPrefs();
const launch=document.createElement("button");
launch.type="button";launch.id="novaHub";launch.textContent="✦ Nova Hub";
launch.setAttribute("aria-haspopup","dialog");
$("dashTabs").insertBefore(launch,$("dashPlus"));
const tools=[
 {icon:"📷",name:"Study Camera",desc:"Turn a photo of a study question into a guided explanation.",target:"Study Camera"},
 {icon:"📝",name:"Exam Simulator",desc:"Generate a practice quiz and check your answers.",target:"Exam Simulator"},
 {icon:"🖼️",name:"Image Studio",desc:"Create original images from a text prompt.",target:"Image Studio"},
 {icon:"🎬",name:"Video Studio",desc:"Open the video creation workspace when a provider is configured.",target:"Video Studio"},
 {icon:"🌌",name:"Learning Universe",desc:"Missions, planner, flashcards, focus timer and Code Lab.",target:"Learning Universe"},
 {icon:"🎙️",name:"Voice input",desc:"Speak a prompt instead of typing.",target:"🎙 Voice"},
 {icon:"🔊",name:"Read last answer",desc:"Listen to the latest assistant response.",target:"Read reply"},
 {icon:"📘",name:"Offline Study Kit",desc:"Open saved revision notes and local creative tools.",target:"Offline tools"}
];
function findTool(label){
 const all=[...document.querySelectorAll("#dashMain button"),...document.querySelectorAll("#dashTabs button"),...document.querySelectorAll("#dashSide button")];
 return all.find(b=>b.textContent.trim().includes(label));
}
function openHub(focusSearch=false){
 if($("novaHubOverlay"))return;
 const overlay=document.createElement("div");overlay.id="novaHubOverlay";
 overlay.innerHTML='<section id="novaHubPanel" role="dialog" aria-modal="true" aria-labelledby="nhTitle"><div class="nh-head"><div><div class="nh-kicker">EDUNOVA · PREMIUM WORKSPACE</div><h2 id="nhTitle">Your AI universe, in one place.</h2><div class="nh-sub">Jump into your tools, personalize your workspace, and keep control of your conversations. Your current features stay right where they are.</div></div><button class="nh-close" id="nhClose" aria-label="Close Nova Hub">✕</button></div><input class="nh-search" id="nhSearch" type="search" placeholder="Find a tool or action…  (Ctrl + K)" aria-label="Search tools and actions"><div class="nh-grid" id="nhGrid"></div><div class="nh-section"><h3>Workspace controls</h3><div class="nh-actions"><button id="nhNew">＋ New chat</button><button id="nhSearchChats">⌕ Search conversations</button><button id="nhSettings">⚙ Appearance & settings</button></div></div><div class="nh-section"><h3>Conversation portability</h3><div class="nh-actions"><button class="primary" id="nhExport">↓ Export chat backup</button><button id="nhImport">↑ Import chat backup</button><input id="nhFile" type="file" accept="application/json,.json" hidden></div><div class="nh-note">Backups are JSON files. Imported chats are merged with the chats on this device; existing conversations are not overwritten. Keep backup files private because they may contain your chat content.</div><div class="nh-status" id="nhStatus" role="status"></div></div><div class="nh-section"><h3>Keyboard shortcuts</h3><div class="nh-shortcut"><span>Open Nova Hub / command search</span><kbd>Ctrl / ⌘ + K</kbd></div><div class="nh-shortcut"><span>Start a new chat</span><kbd>Ctrl / ⌘ + Shift + N</kbd></div><div class="nh-shortcut"><span>Close this panel</span><kbd>Esc</kbd></div></div></section>';
 document.body.append(overlay);
 const q=id=>overlay.querySelector("#"+id);
 const grid=q("nhGrid");
 function renderTools(filter=""){
  grid.replaceChildren();
  const query=filter.trim().toLowerCase();
  const matches=tools.filter(t=>(t.name+" "+t.desc).toLowerCase().includes(query));
  matches.forEach(t=>{
   const card=document.createElement("article");card.className="nh-card";
   const icon=document.createElement("div");icon.className="nh-icon";icon.textContent=t.icon;
   const title=document.createElement("h3");title.textContent=t.name;
   const desc=document.createElement("p");desc.textContent=t.desc;
   const go=document.createElement("button");go.className="primary";go.textContent="Open tool";
   go.addEventListener("click",()=>{overlay.remove();const target=findTool(t.target);if(target)target.click();else if(t.target==="Offline tools")$("dashTools")?.click();else{const status=$("dashStatus");if(status)status.textContent=t.name+" is not available in this view yet."; }});
   card.append(icon,title,desc,go);grid.append(card);
  });
  if(!matches.length){const empty=document.createElement("p");empty.className="nh-note";empty.textContent="No matching tools. Try another search.";grid.append(empty)}
 }
 renderTools();
 q("nhSearch").addEventListener("input",()=>renderTools(q("nhSearch").value));
 q("nhClose").onclick=()=>{overlay.remove();launch.focus()};
 overlay.addEventListener("click",e=>{if(e.target===overlay)q("nhClose").click()});
 q("nhNew").onclick=()=>{overlay.remove();$("dashNew").click()};
 q("nhSearchChats").onclick=()=>{overlay.remove();$("dashSearch").focus()};
 q("nhSettings").onclick=()=>openSettings(overlay);
 q("nhExport").onclick=exportChats;
 q("nhImport").onclick=()=>q("nhFile").click();
 q("nhFile").addEventListener("change",()=>importChats(q("nhFile").files?.[0],q("nhStatus")));
 q("nhSearch").focus();
 if(focusSearch)q("nhSearch").focus();
}
function readChats(){
 try{const value=JSON.parse(localStorage.getItem(CHAT_KEY)||"[]");return Array.isArray(value)?value:[]}catch{return []}
}
function exportChats(){
 const data=readChats();
 const backup={app:"EduNova AI",formatVersion:1,exportedAt:new Date().toISOString(),chats:data};
 const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");
 a.href=url;a.download="edunova-chats-backup.json";document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1200);
 const status=$("nhStatus");if(status)status.textContent="Backup exported. Keep the file somewhere private.";
}
async function importChats(file,status){
 if(!file)return;
 if(file.size>5*1024*1024){status.textContent="Backup is too large. Choose a file under 5 MB.";return}
 status.textContent="Checking backup…";
 try{
  const data=JSON.parse(await file.text());
  if(!data||data.app!=="EduNova AI"||data.formatVersion!==1||!Array.isArray(data.chats)||data.chats.length>200)throw Error("This is not a supported EduNova backup.");
  const allowedModes=["Study AI","Coding AI","Writing AI","Research AI"];
  const imported=[];
  for(const c of data.chats){
   if(!c||typeof c.title!=="string"||!Array.isArray(c.messages)||c.messages.length>100)throw Error("A conversation in this backup is invalid.");
   const messages=c.messages.map(m=>{
    if(!m||!["user","assistant"].includes(m.role)||typeof m.content!=="string"||m.content.length>10000)throw Error("A message in this backup is invalid.");
    return {role:m.role,content:m.content};
   });
   imported.push({id:crypto.randomUUID(),title:c.title.slice(0,60)||"Imported chat",mode:allowedModes.includes(c.mode)?c.mode:"Study AI",messages,busy:false,updatedAt:Number.isFinite(c.updatedAt)?c.updatedAt:Date.now()});
  }
  const existing=readChats();
  const merged=[...imported,...existing].slice(0,60);
  localStorage.setItem(CHAT_KEY,JSON.stringify(merged));
  status.textContent="Imported "+imported.length+" conversations. Refreshing workspace…";
  setTimeout(()=>location.reload(),700);
 }catch(e){status.textContent=e.message||"Could not import this backup."}
}
function openSettings(parent){
 const old=parent.querySelector("#nhSettingsOverlay");if(old)old.remove();
 const o=document.createElement("div");o.id="nhSettingsOverlay";
 o.style.cssText="position:fixed;inset:0;z-index:2;background:#050711cc;display:grid;place-items:center;padding:12px";
 o.innerHTML='<section style="width:min(500px,100%);background:#17233a;border:1px solid #60749a;border-radius:18px;padding:18px;color:#f5f7ff;box-shadow:0 20px 70px #0009" role="dialog" aria-modal="true" aria-labelledby="nhSettingsTitle"><div class="nh-head"><div><div class="nh-kicker">MAKE IT YOURS</div><h2 id="nhSettingsTitle">Appearance & settings</h2></div><button id="nhSettingsClose" aria-label="Close settings">✕</button></div><div class="nh-settings"><div class="nh-setting"><label for="nhTheme">Accent theme</label><select id="nhTheme"><option value="violet">Nova Violet</option><option value="ocean">Ocean Blue</option><option value="emerald">Emerald</option></select></div><div class="nh-setting"><label for="nhText">Reading layout</label><select id="nhText"><option value="normal">Comfort</option><option value="large">Large text</option><option value="compact">Compact</option></select></div></div><div class="nh-section"><label style="display:flex;gap:9px;align-items:center;font-size:13px"><input id="nhMotion" type="checkbox"> Reduce animations and motion</label></div><div class="nh-actions" style="margin-top:16px"><button class="primary" id="nhSavePrefs">Save preferences</button><button id="nhResetPrefs">Reset defaults</button></div><div class="nh-note">Preferences are stored only in this browser on this device. No account or cloud sync is created by this setting.</div><div class="nh-status" id="nhPrefStatus"></div></section>';
 parent.append(o);
 const q=id=>o.querySelector("#"+id);
 q("nhTheme").value=prefs.theme;q("nhText").value=prefs.text;q("nhMotion").checked=prefs.motion===false;
 q("nhSettingsClose").onclick=()=>o.remove();
 q("nhSavePrefs").onclick=()=>{prefs={theme:q("nhTheme").value,text:q("nhText").value,motion:!q("nhMotion").checked};savePrefs();q("nhPrefStatus").textContent="Your preferences have been saved on this device."};
 q("nhResetPrefs").onclick=()=>{prefs={...defaults};q("nhTheme").value=prefs.theme;q("nhText").value=prefs.text;q("nhMotion").checked=false;savePrefs();q("nhPrefStatus").textContent="Default appearance restored."};
 q("nhTheme").focus();
}
launch.addEventListener("click",()=>openHub());
document.addEventListener("keydown",e=>{
 const mod=e.ctrlKey||e.metaKey;
 if(mod&&e.key.toLowerCase()==="k"){e.preventDefault();if(!$("novaHubOverlay"))openHub(true);else $("nhSearch")?.focus()}
 if(mod&&e.shiftKey&&e.key.toLowerCase()==="n"){e.preventDefault();$("dashNew")?.click()}
 if(e.key==="Escape"&&$("novaHubOverlay"))$("nhClose")?.click();
});
})();