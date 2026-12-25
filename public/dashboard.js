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
#dashboard{background:radial-gradient(ellipse at 55% 0%,#302052 0%,#100c1d 52%);box-shadow:0 24px 80px #0005;border-color:#443360}
#dashSide{background:linear-gradient(180deg,#201630,#110d20)}
#dashMain{background:radial-gradient(ellipse at 80% 10%,#492b7033,transparent 50%)}
#dashWelcome{max-width:660px;width:100%;padding:28px 12px}
.nova-mark{width:76px;height:76px;display:grid;place-items:center;margin:0 auto 22px;border-radius:25px;font-size:40px;color:white;background:linear-gradient(145deg,#b794ff,#7446df 55%,#3c9fce);box-shadow:0 0 48px #8d5bff66;animation:novaFloat 4s ease-in-out infinite}
.nova-kicker{font-size:11px;font-weight:800;letter-spacing:2px;color:#bfa8ff}
#dashWelcome h1{font-size:clamp(28px,4vw,46px);letter-spacing:-1.5px;margin:12px 0;background:linear-gradient(100deg,#fff,#cbb7ff,#83d7ed);color:transparent;background-clip:text}
#dashWelcome p{color:#c0b4d3;line-height:1.6;max-width:460px;margin:0 auto 22px}
#dashModes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:480px;margin:20px auto 0}
#dashModes button{padding:16px 10px;background:linear-gradient(135deg,#2d2146,#19132b);border:1px solid #4b386a;border-radius:15px;font-weight:650;transition:transform .2s,border-color .2s}
#dashModes button:hover{transform:translateY(-3px);border-color:#ad8aff}
#dashCompose{padding:10px;border:1px solid #554174;border-radius:17px;background:#1b142c;box-shadow:0 8px 30px #0004}
#dashCompose textarea{border:0;background:transparent;outline:none}
#dashCompose button,#dashNew{background:linear-gradient(135deg,#986bff,#6542cf);border:0;color:white;font-weight:700}
#dashTabs{padding-bottom:10px;border-bottom:1px solid #392c50}
#dashHistory button{background:transparent}
#novaIdeas{margin:22px auto 0;color:#c8b8e4;font-size:12px}#novaPrompts{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:9px}#novaPrompts button{font-size:11px;border-radius:99px;background:#201833;color:#d8c9f5;padding:8px 12px}
#dashModes button,#novaPrompts button,#dashNew,#dashCompose button{transition:transform .18s,box-shadow .18s,background .18s}
#dashModes button:active,#novaPrompts button:active,#dashNew:active,#dashCompose button:active{transform:scale(.96)}
#dashModes button:hover,#dashNew:hover,#dashCompose button:hover{box-shadow:0 5px 22px #9166ff55}
#dashCompose:focus-within{border-color:#b699ff;box-shadow:0 0 0 3px #9467ff33}
#dashMessages .message{animation:novaAppear .22s ease-out}
@keyframes novaAppear{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){#dashMessages .message,#dashModes button,#novaPrompts button,#dashNew,#dashCompose button{animation:none;transition:none}}
@keyframes novaFloat{50%{transform:translateY(-5px)}}
@media(prefers-reduced-motion:reduce){.nova-mark{animation:none}#dashModes button{transition:none}}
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
 if(!c.messages.length){const w=document.createElement('div');w.id='dashWelcome';w.innerHTML='<div class="nova-mark" aria-hidden="true">✦</div><div class="nova-kicker">EDUNOVA · AI LEARNING SPACE</div><h1>What will you learn today?</h1><p>Explore subjects, write code, research ideas and learn at your own pace.</p><div id="dashModes"></div><div id="novaIdeas"><span>✨ Try a quick start</span><div id="novaPrompts"></div></div>';area.append(w);['Study AI','Coding AI','Writing AI','Research AI'].forEach((m,i)=>{const b=button(['📚','💻','✍️','🔎'][i]+'  '+m,()=>{c.mode=m;save();render()},c.mode===m);b.title=['Understand subjects','Learn and debug code','Improve your writing','Explore topics'][i];$('dashModes').append(b)}); ['Explain a difficult topic simply','Quiz me on a subject','Help me write a story'].forEach(t=>{const b=button(t,()=>{$('dashPrompt').value=t;$('dashPrompt').focus()});$('novaPrompts').append(b)});}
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