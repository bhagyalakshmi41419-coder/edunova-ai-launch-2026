(()=>{
const main=document.querySelector('main'), app=document.querySelector('.app');
const root=document.createElement('section');root.id='dashboard';app.insertBefore(root,main);main.hidden=true;
const style=document.createElement('style');style.textContent=`
#dashboard{display:flex;min-height:72vh;margin-top:20px;border:1px solid #30264a;border-radius:18px;overflow:hidden;background:#100c1d}
#dashSide{width:230px;flex-shrink:0;background:#171128;padding:14px;display:flex;flex-direction:column;gap:10px;border-right:1px solid #30264a}
#dashboard button,#dashMode{color:#f7f3ff;background:#241b38;border:1px solid #403255;border-radius:10px;padding:10px;cursor:pointer}
#dashboard button:hover,#dashboard button.sel{background:#50348c;border-color:#a17cff}
#dashSide h3{font-size:13px;color:#b8a9d0;margin:8px 0}
#dashHistory{display:flex;flex-direction:column;gap:6px;max-height:42vh;overflow:auto}
#dashHistory button{text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#dashMain{min-width:0;flex:1;display:flex;flex-direction:column;padding:16px;gap:12px}
#dashTabs{display:flex;gap:6px;overflow:auto;align-items:center}
#dashTabs button{white-space:nowrap}
#dashMessages{flex:1;min-height:240px;max-height:55vh;overflow:auto;display:flex;flex-direction:column;gap:12px}
#dashMessages .message{display:block}
#dashCompose{display:flex;gap:8px;align-items:end}
#dashPrompt{flex:1;min-width:0;resize:vertical;background:#1a1429;color:white;border:1px solid #49375f;border-radius:12px;padding:12px;font:inherit}
#dashWelcome{margin:auto;text-align:center;padding:25px 5px}
#dashWelcome h1{font-size:30px}
#dashModes{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:16px}
#dashToggle{display:none}
#dashStatus{font-size:12px;color:#b8a9d0}
@media(max-width:700px){#dashboard{position:relative}#dashSide{display:none;position:absolute;z-index:5;top:0;bottom:0;left:0;box-shadow:8px 0 30px #0009}#dashboard.sideopen #dashSide{display:flex}#dashToggle{display:block}#dashMain{padding:10px}}
`;document.head.append(style);
root.innerHTML='<aside id="dashSide"><button id="dashNew">＋ New chat</button><h3>Dashboard</h3><button id="dashTools">📘 Offline tools</button><h3>Chat history</h3><div id="dashHistory"></div></aside><div id="dashMain"><div id="dashTabs"><button id="dashToggle">☰</button><span id="tabList" style="display:flex;gap:6px"></span><button id="dashPlus" title="New tab">＋</button></div><div id="dashMessages"></div><div id="dashStatus"></div><form id="dashCompose"><textarea id="dashPrompt" rows="2" placeholder="Ask EduNova anything..."></textarea><button type="submit">Send ➤</button></form></div>';
const $=id=>document.getElementById(id);
let chats=[],active=null;
try{const s=JSON.parse(localStorage.getItem('edunova-dashboard-v1')||'[]');if(Array.isArray(s))chats=s.filter(c=>c&&Array.isArray(c.messages)&&typeof c.id==='string');}catch{}
function save(){try{localStorage.setItem('edunova-dashboard-v1',JSON.stringify(chats));}catch{}}
function current(){return chats.find(c=>c.id===active)}
function newChat(){const c={id:crypto.randomUUID(),title:'New chat',mode:'Study AI',messages:[],busy:false};chats.unshift(c);active=c.id;save();render();root.classList.remove('sideopen');}
function button(label,fn,sel){const b=document.createElement('button');b.textContent=label;if(sel)b.classList.add('sel');b.onclick=fn;return b;}
function render(){
 const c=current();if(!c)return;
 $('tabList').replaceChildren();$('dashHistory').replaceChildren();
 chats.forEach(x=>{const pick=()=>{active=x.id;render();root.classList.remove('sideopen')};$('tabList').append(button(x.title.slice(0,20),pick,x===c));$('dashHistory').append(button(x.title,pick,x===c));});
 const area=$('dashMessages');area.replaceChildren();
 if(!c.messages.length){const w=document.createElement('div');w.id='dashWelcome';w.innerHTML='<h1>Welcome to EduNova</h1><p>Choose your AI assistant and start a conversation.</p><div id="dashModes"></div>';area.append(w);['Study AI','Coding AI','Writing AI','Research AI'].forEach(m=>$('dashModes').append(button(m,()=>{c.mode=m;save();render()},c.mode===m)));}
 else c.messages.forEach(m=>{const d=document.createElement('div');d.className='message '+m.role;d.textContent=m.content;area.append(d)});
 const mode=document.createElement('select');mode.id='dashMode';['Study AI','Coding AI','Writing AI','Research AI'].forEach(m=>{const o=document.createElement('option');o.textContent=m;o.selected=m===c.mode;mode.append(o)});mode.onchange=()=>{c.mode=mode.value;save();render()};$('dashStatus').replaceChildren(mode);if(c.busy)$('dashStatus').append(' Thinking…');$('dashCompose').querySelector('button').disabled=!!c.busy;area.scrollTop=area.scrollHeight;
}
$('dashNew').onclick=newChat;$('dashPlus').onclick=newChat;$('dashToggle').onclick=()=>root.classList.toggle('sideopen');
$('dashTools').onclick=()=>{root.hidden=true;root.style.display='none';main.hidden=false;let b=$('backDash');if(!b){b=button('← Dashboard',()=>{main.hidden=true;root.hidden=false;root.style.display='flex'});b.id='backDash';main.prepend(b)}};
async function send(e){e.preventDefault();const c=current(),t=$('dashPrompt').value.trim();if(!c||c.busy||!t)return;$('dashPrompt').value='';if(!c.messages.length)c.title=t.slice(0,36);c.messages.push({role:'user',content:t});c.busy=true;save();render();
try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:c.mode,messages:c.messages.slice(-12)})});const d=await r.json();if(!r.ok||!d.reply)throw Error(d.error||'AI unavailable');c.messages.push({role:'assistant',content:d.reply});}catch(err){c.messages.push({role:'assistant',content:'Could not get a reply: '+err.message});}finally{c.busy=false;save();render();}}
$('dashCompose').onsubmit=send;$('dashPrompt').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('dashCompose').requestSubmit()}};
if(!chats.length)newChat();else{chats.forEach(c=>c.busy=false);active=chats[0].id;render()}
})();