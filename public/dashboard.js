(()=>{
"use strict";
const main=document.querySelector("main"),app=document.querySelector(".app");
if(!main||!app||document.getElementById("dashboard"))return;
const root=document.createElement("section");root.id="dashboard";root.setAttribute("aria-label","EduNova workspace");app.insertBefore(root,main);main.hidden=true;
const style=document.createElement("style");style.textContent=`
#dashboard{display:flex;min-height:74vh;margin-top:20px;border:1px solid #403257;border-radius:20px;overflow:hidden;background:radial-gradient(ellipse at 65% 0%,#302052,#100c1d 58%);box-shadow:0 24px 80px #0005;color:#f7f3ff}
#dashSide{width:248px;flex-shrink:0;background:linear-gradient(180deg,#201630,#110d20);padding:14px;display:flex;flex-direction:column;gap:10px;border-right:1px solid #382b50}
#dashboard button,#dashMode{color:#f7f3ff;background:#241b38;border:1px solid #49385f;border-radius:11px;padding:10px;cursor:pointer;font:inherit}
#dashboard button:hover,#dashboard button.sel{background:#50348c;border-color:#ad8aff}
#dashboard button:focus-visible,#dashMode:focus-visible,#dashPrompt:focus-visible{outline:2px solid #c6adff;outline-offset:2px}
#dashSide h3{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#b8a9d0;margin:10px 2px 2px}
#dashHistory{display:flex;flex-direction:column;gap:6px;max-height:42vh;overflow:auto}
.dash-history-row{display:flex;gap:4px;align-items:center}.dash-history-pick{flex:1;min-width:0;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dash-history-action{flex:0 0 auto;padding:8px!important;font-size:12px!important}
#dashSearch{width:100%;padding:10px 11px;border:1px solid #49375f;border-radius:10px;background:#100c1d;color:white}
#dashMain{min-width:0;flex:1;display:flex;flex-direction:column;padding:16px;gap:12px}
#dashTabs{display:flex;gap:6px;overflow:auto;align-items:center;padding-bottom:10px;border-bottom:1px solid #392c50}
#tabList{display:flex;gap:6px;min-width:0;flex:1;overflow:auto}
#dashTabs button{white-space:nowrap}
#dashMessages{flex:1;min-height:280px;max-height:58vh;overflow:auto;display:flex;flex-direction:column;gap:12px;padding:4px}
#dashMessages .message{display:block;white-space:pre-wrap;overflow-wrap:anywhere}
#dashCompose{display:flex;gap:8px;align-items:end;padding:10px;border:1px solid #554174;border-radius:17px;background:#1b142c;box-shadow:0 8px 30px #0004}
#dashPrompt{flex:1;min-width:0;resize:vertical;max-height:180px;background:transparent;color:white;border:0;outline:none;padding:8px;font:inherit}
#dashCompose button,#dashNew{background:linear-gradient(135deg,#986bff,#6542cf);border:0;color:white;font-weight:700}
#dashWelcome{max-width:660px;width:100%;margin:auto;text-align:center;padding:28px 12px}
.nova-mark{width:76px;height:76px;display:grid;place-items:center;margin:0 auto 22px;border-radius:25px;font-size:40px;color:white;background:linear-gradient(145deg,#b794ff,#7446df 55%,#3c9fce);box-shadow:0 0 48px #8d5bff66}
.nova-kicker{font-size:11px;font-weight:800;letter-spacing:2px;color:#bfa8ff}
#dashWelcome h1{font-size:clamp(28px,4vw,46px);letter-spacing:-1.5px;margin:12px 0;background:linear-gradient(100deg,#fff,#cbb7ff,#83d7ed);color:transparent;background-clip:text}
#dashWelcome p{color:#c0b4d3;line-height:1.6;max-width:460px;margin:0 auto 22px}
.nova-founder{margin:18px auto 0!important;color:#8f83a6!important;font-size:11px!important;letter-spacing:.25px}.nova-founder strong{color:#cbb8f5;font-weight:700}
#dashModes,#novaPrompts{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:14px}
#dashModes button{padding:12px 14px;background:linear-gradient(135deg,#2d2146,#19132b);font-weight:650}
#novaIdeas{margin:22px auto 0;color:#c8b8e4;font-size:12px}
#novaPrompts button{font-size:11px;border-radius:99px;background:#201833;color:#d8c9f5;padding:8px 12px}
#dashStatus{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12px;color:#b8a9d0}
#dashMode{padding:7px 9px}
#dashCompose:focus-within{border-color:#b699ff;box-shadow:0 0 0 3px #9467ff33}
#dashMessages .message{animation:novaAppear .22s ease-out}
@keyframes novaAppear{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:700px){#dashboard{position:relative;min-height:78vh}#dashSide{display:none;position:absolute;z-index:5;top:0;bottom:0;left:0;width:min(280px,85%);box-shadow:8px 0 30px #0009;overflow:auto}#dashboard.sideopen #dashSide{display:flex}#dashMain{padding:10px}#dashMessages{min-height:240px;max-height:60vh}#dashToggle{display:block!important}}
@media(min-width:701px){#dashToggle{display:none!important}}
@media(prefers-reduced-motion:reduce){#dashMessages .message{animation:none}}
`;style.textContent += "\n#dashSide{position:relative}\n.dash-brand{display:flex;align-items:center;gap:10px;padding:5px 7px 14px;margin-bottom:4px;border-bottom:1px solid #e5ebf2;color:#17263c;font-weight:750;font-size:16px;letter-spacing:-.3px}\n.dash-brand img{width:31px;height:31px;border-radius:10px;display:block}\n.dash-founder-card{display:flex;align-items:center;gap:10px;margin-top:auto;padding:12px 8px 6px;border-top:1px solid #e5ebf2;min-width:0}\n.dash-founder-avatar{width:36px;height:36px;flex:0 0 36px;border-radius:50%;display:grid;place-items:center;background:#eaf2ff;color:#2563eb;border:1px solid #d5e5fa;font-size:12px;font-weight:800}\n.dash-founder-copy{display:flex;flex-direction:column;gap:3px;min-width:0}\n.dash-founder-copy strong{font-size:12px;color:#17263c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dash-founder-copy span{font-size:10px;color:#718096}\n@media(max-width:700px){.dash-founder-card{margin-top:18px}}\n";style.textContent += "\n/* GPT-inspired clean workspace theme */\n#dashboard{background:#fff;color:#202123;border:1px solid #e5e7eb;border-radius:18px;box-shadow:0 12px 40px #11182712}\n#dashSide{background:#f7f7f8;border-right:1px solid #e5e7eb;color:#202123}\n#dashSide h3{color:#737780}\n#dashboard button,#dashMode{background:transparent;color:#34363a;border-color:transparent;border-radius:10px}\n#dashboard button:hover,#dashboard button.sel{background:#e9eaec;border-color:transparent;color:#17191c}\n#dashSide #dashNew{background:#fff;border:1px solid #d9dce1;color:#202123;font-weight:650}\n#dashSide #dashNew:hover{background:#eceef1}\n#dashSearch{background:#fff;color:#202123;border:1px solid #d9dce1}\n#dashMain{background:#fff}\n#dashTabs{border-bottom:1px solid #eceef0}\n#dashTabs button{color:#3c4046}\n#dashMessages{color:#202123}\n#dashMessages .message.user{background:#f1f2f4;color:#202123;border:0;border-radius:16px}\n#dashMessages .message.assistant{background:transparent;color:#202123;border:0;padding-left:4px}\n#dashCompose{background:#fff;border:1px solid #d9dce1;box-shadow:0 4px 18px #1118270d;border-radius:22px}\n#dashPrompt{color:#202123}\n#dashPrompt::placeholder{color:#858b95}\n#dashCompose button{background:#202123;color:#fff;border:0;border-radius:12px}\n#dashCompose button:hover{background:#3b3d42;color:#fff}\n#dashStatus{color:#777e88}\n#dashWelcome h1{background:none;color:#202123;-webkit-text-fill-color:#202123}\n#dashWelcome p{color:#6b7280}\n.nova-kicker{color:#64748b}\n.nova-mark{background:linear-gradient(145deg,#e8efff,#9ab7ed 55%,#416eb7);color:#24456f;box-shadow:0 8px 28px #416eb722}\n#dashModes button{background:#fff;border:1px solid #e0e3e8;color:#343a43}\n#dashModes button:hover{background:#f5f7fa;border-color:#b9c8dc}\n#novaPrompts button{background:#fff;border:1px solid #e0e3e8;color:#4b5563}\n#novaPrompts button:hover{background:#f5f7fa}\n.dash-brand{color:#202123;border-bottom-color:#e5e7eb}\n.dash-founder-card{border-top-color:#e5e7eb}\n.dash-founder-copy strong{color:#202123}\n.dash-founder-copy span{color:#737780}\n.dash-founder-avatar{background:#e8efff;color:#315b9b;border-color:#d5e1f4}\n@media(max-width:700px){#dashSide{background:#f7f7f8;box-shadow:8px 0 30px #11182720}}\n";document.head.append(style);
root.innerHTML='<aside id="dashSide"><div class="dash-brand"><img src="/icons/edunova.svg" alt=""><span>EduNova AI</span></div><button id="dashNew" type="button">＋ New chat</button><h3>Workspace</h3><button id="dashTools" type="button">📘 Offline tools</button><h3>Find a chat</h3><input id="dashSearch" type="search" placeholder="Search history…" aria-label="Search chat history"><h3>Recent chats</h3><div id="dashHistory" aria-live="polite"></div><button id="dashClearHistory" type="button">Clear all chats</button><div class="dash-founder-card"><div class="dash-founder-avatar">HS</div><div class="dash-founder-copy"><strong>Himakarthik Saladagu</strong><span>Founder · EduNova AI</span></div></div></aside><div id="dashMain"><div id="dashTabs"><button id="dashToggle" type="button" aria-label="Open navigation">☰</button><span id="tabList"></span><button id="dashPlus" type="button" title="New chat" aria-label="New chat">＋</button></div><div id="dashMessages" aria-live="polite"></div><div id="dashStatus"></div><form id="dashCompose"><textarea id="dashPrompt" rows="2" maxlength="10000" placeholder="Ask EduNova anything…" aria-label="Message EduNova"></textarea><button type="submit">Send ➤</button></form></div>';
const $=id=>document.getElementById(id);
const exportChats=document.createElement("button");
exportChats.type="button";
exportChats.textContent="↓ Export chats";
exportChats.title="Download your saved EduNova chats as a JSON backup";
$("dashSide").insertBefore(exportChats,$("dashClearHistory"));
exportChats.addEventListener("click",()=>{
 const backup={app:"EduNova AI",formatVersion:1,exportedAt:new Date().toISOString(),chats};
 const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);
 const link=document.createElement("a");
 link.href=url;link.download="edunova-chats-backup.json";
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
 $("dashStatus").lastChild.textContent="Chat backup downloaded to your device.";
});
let chats=[],active=null;
try{const saved=JSON.parse(localStorage.getItem("edunova-dashboard-v1")||"[]");if(Array.isArray(saved))chats=saved.filter(c=>c&&Array.isArray(c.messages)&&typeof c.id==="string").slice(0,60)}catch{}
const makeId=()=>window.crypto&&crypto.randomUUID?crypto.randomUUID():"chat-"+Date.now()+"-"+Math.random().toString(36).slice(2);
function save(){try{localStorage.setItem("edunova-dashboard-v1",JSON.stringify(chats))}catch{$("dashStatus").textContent="Storage is full. Export or remove older chats to save more."}}
function current(){return chats.find(c=>c.id===active)}
function newChat(){const c={id:makeId(),title:"New chat",mode:"Study AI",messages:[],busy:false,updatedAt:Date.now()};chats.unshift(c);active=c.id;save();render();root.classList.remove("sideopen");$("dashPrompt").focus()}
function button(label,fn,selected=false,cls=""){const b=document.createElement("button");b.type="button";b.textContent=label;if(selected)b.classList.add("sel");if(cls)b.className=cls; b.addEventListener("click",fn);return b}
function switchChat(id){active=id;render();root.classList.remove("sideopen")}
function render(){
 const c=current();if(!c){newChat();return}
 $("tabList").replaceChildren();$("dashHistory").replaceChildren();
 chats.forEach(x=>{$("tabList").append(button(x.title.slice(0,24),()=>switchChat(x.id),x.id===active))});
 const q=$("dashSearch").value.trim().toLowerCase();
 chats.filter(x=>!q||x.title.toLowerCase().includes(q)||x.messages.some(m=>String(m.content||"").toLowerCase().includes(q))).forEach(x=>{
  const row=document.createElement("div");row.className="dash-history-row";
  row.append(button(x.title,()=>switchChat(x.id),x.id===active,"dash-history-pick"));
  row.append(button("✎",()=>{const next=prompt("Rename this chat:",x.title);if(next&&next.trim()){x.title=next.trim().slice(0,60);save();render()}},false,"dash-history-action"));
  row.append(button("×",()=>{if(!confirm("Delete this chat from this device?"))return;chats=chats.filter(v=>v.id!==x.id);if(active===x.id)active=chats[0]?.id||null;save();render()},false,"dash-history-action"));
  $("dashHistory").append(row);
 });
 const area=$("dashMessages");area.replaceChildren();
 if(!c.messages.length){
  const w=document.createElement("div");w.id="dashWelcome";w.innerHTML='<div class="nova-mark" aria-hidden="true">✦</div><div class="nova-kicker">EDUNOVA · AI LEARNING SPACE</div><h1>What will you learn today?</h1><p>Explore subjects, write code, research ideas and learn at your own pace.</p><p class="nova-founder">Founded &amp; created by <strong>Himakarthik Saladagu</strong></p><div id="dashModes"></div><div id="novaIdeas"><span>✨ Try a quick start</span><div id="novaPrompts"></div></div>';area.append(w);
  ["Study AI","Coding AI","Writing AI","Research AI","Math AI","Language AI","Document AI","Presentation AI","Creative AI","Data AI","Career AI","Debate AI","Quiz AI","Flashcards AI","Study Planner AI","Science Lab AI"].forEach((m,i)=>$("dashModes").append(button((["📚","💻","✍️","🔎"][i]||"✦")+"  "+m,()=>{c.mode=m;save();render()},c.mode===m)));
  ["Explain a difficult topic simply","Quiz me on a subject","Help me write a story"].forEach(t=>$("novaPrompts").append(button(t,()=>{$("dashPrompt").value=t;$("dashPrompt").focus()})));
 }else c.messages.forEach(m=>{const d=document.createElement("div");d.className="message "+m.role;d.textContent=m.content;area.append(d)});
 const mode=document.createElement("select");mode.id="dashMode";mode.setAttribute("aria-label","Assistant mode");["Study AI","Coding AI","Writing AI","Research AI","Math AI","Language AI","Document AI","Presentation AI","Creative AI","Data AI","Career AI","Debate AI","Quiz AI","Flashcards AI","Study Planner AI","Science Lab AI"].forEach(m=>{const o=document.createElement("option");o.textContent=m;o.value=m;o.selected=m===c.mode;mode.append(o)});mode.onchange=()=>{c.mode=mode.value;save()};$("dashStatus").replaceChildren(mode);
 const info=document.createElement("span");info.textContent=c.busy?"Working on your answer…":"Checking AI service…"; $("dashStatus").append(info);
 $("dashCompose").querySelector('button[type="submit"]').disabled=!!c.busy;area.scrollTop=area.scrollHeight;
}

// GPT-style left navigation: switch the active assistant mode from the sidebar.
const featureGroup=document.createElement("div");featureGroup.id="dashFeatureNav";
const featureHeading=document.createElement("h3");featureHeading.textContent="Explore EduNova";featureGroup.append(featureHeading);
const features=[["✦","AI Chat","Study AI"],["📚","Study AI","Study AI"],["🌐","Web & Research","Research AI"],["🧪","Science Lab AI","Science Lab AI"],["📝","Quiz Generator","Quiz AI"],["🗂","Flashcards","Flashcards AI"],["📅","Study Planner","Study Planner AI"],["∑","Math AI","Math AI"],["💻","Coding AI","Coding AI"],["✍️","Writing Studio","Writing AI"],["🎨","Creative Studio","Creative AI"],["📄","Documents","Document AI"],["📊","Presentations","Presentation AI"],["🗣️","Languages","Language AI"],["🎯","Career Guidance","Career AI"]];
features.forEach(([icon,label,mode])=>{const b=document.createElement("button");b.type="button";b.className="dash-feature";b.textContent=icon+"  "+label;b.addEventListener("click",()=>{const c=current();if(!c)return;c.mode=mode;save();render();root.classList.remove("sideopen");$("dashPrompt").focus()});featureGroup.append(b)});
const nexAgentsLink=button("🤖  NexAgents",()=>{window.location.href="/agents.html"});nexAgentsLink.className="dash-feature";featureGroup.append(nexAgentsLink);
$("dashSide").insertBefore(featureGroup,$("dashSide").querySelector("h3:nth-of-type(1)")?.nextSibling||$("dashHistory"));
$("dashNew").onclick=newChat;$("dashPlus").onclick=newChat;$("dashToggle").onclick=()=>root.classList.toggle("sideopen");
$("dashSearch").addEventListener("input",()=>render());
$("dashClearHistory").onclick=()=>{if(!chats.length||!confirm("Delete every saved EduNova dashboard chat from this device?"))return;chats=[];active=null;save();newChat()};
$("dashTools").onclick=()=>{root.hidden=true;root.style.display="none";main.hidden=false;let b=$("backDash");if(!b){b=button("← Dashboard",()=>{main.hidden=true;root.hidden=false;root.style.display="flex"});b.id="backDash";main.prepend(b)}};
async function send(e){
 e.preventDefault();const c=current(),t=$("dashPrompt").value.trim();if(!c||c.busy||!t)return;
 $("dashPrompt").value="";if(!c.messages.length)c.title=t.slice(0,36);c.messages.push({role:"user",content:t});c.updatedAt=Date.now();c.busy=true;save();render();
 const pending=document.createElement("div");pending.className="message assistant";pending.textContent="Connecting to EduNova…";$("dashMessages").append(pending);
 try{
  const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:c.mode,messages:c.messages.slice(-8)})});
  if(!r.ok){const err=await r.json().catch(()=>({}));throw Error(err.error||"AI service unavailable")}
  if(r.headers.get("content-type")?.includes("text/event-stream")){
   if(!r.body)throw Error("The AI stream was unavailable");
   const reader=r.body.getReader(),decoder=new TextDecoder();let buffer="",answer="";
   const consumeLine=line=>{
    if(!line.startsWith("data:"))return;
    const raw=line.slice(5).trim();if(!raw||raw==="[DONE]")return;
    let event;try{event=JSON.parse(raw)}catch{return}
    if(event.error)throw Error(event.error.message||"The AI stream returned an error");
    const delta=event.choices?.[0]?.delta?.content;
    if(typeof delta==="string"&&delta){answer+=delta;pending.textContent=answer;$("dashMessages").scrollTop=$("dashMessages").scrollHeight}
   };
   while(true){const part=await reader.read();if(part.done)break;buffer+=decoder.decode(part.value,{stream:true});const lines=buffer.split("\n");buffer=lines.pop()||"";for(const line of lines)consumeLine(line)}
   buffer+=decoder.decode();if(buffer.trim())consumeLine(buffer.trim());
   if(!answer.trim())throw Error("The model returned an empty response");
   c.messages.push({role:"assistant",content:answer});
  }else{
   const data=await r.json().catch(()=>({}));
   if(typeof data.reply!=="string"||!data.reply.trim())throw Error(data.error||"AI service unavailable");
   c.messages.push({role:"assistant",content:data.reply});
  }
 }catch(err){c.messages.push({role:"assistant",content:"I couldn't get a reply: "+(err&&err.message?err.message:"Please try again.")})}
 finally{c.busy=false;c.updatedAt=Date.now();save();render();$("dashPrompt").focus()}
}
$("dashCompose").addEventListener("submit",send);$("dashPrompt").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("dashCompose").requestSubmit()}});
if(!chats.length)newChat();else{chats.forEach(c=>c.busy=false);active=chats[0].id;render()}
(async()=>{
 const info=$("dashStatus").querySelector("span");
 try{
  const response=await fetch("/api/health",{cache:"no-store"});
  const health=await response.json();
  if(!response.ok)throw Error("unavailable");
  info.textContent=health.status==="ready"
   ?"AI service connected · Provider usage limits may apply · Chats saved on this device"
   :"AI interface ready · Model provider needs configuration · Usage depends on provider";
 }catch{info.textContent="AI service status unavailable · Check connection · Chats saved on this device"}
})();
})();