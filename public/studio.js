(()=>{
const root=document.getElementById('dashboard');if(!root)return;
const bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;flex-wrap:wrap;padding:8px 0';
const main=document.getElementById('dashMain');main.insertBefore(bar,main.firstChild);
const status=document.createElement('span');status.style.cssText='font-size:12px;color:#c4b5df;align-self:center';bar.append(status);
const prompt=document.getElementById('dashPrompt');
function btn(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;bar.insertBefore(b,status);return b}
const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,auto=false;
const voice=btn('🎙 Voice',()=>{if(!Rec){status.textContent='Voice input is not supported in this browser.';return}if(rec){rec.stop();return}
rec=new Rec();rec.lang='en-IN';rec.interimResults=false;rec.onstart=()=>{status.textContent='Listening…';voice.textContent='■ Stop'};rec.onresult=e=>{prompt.value+=(prompt.value?' ':'')+e.results[0][0].transcript;prompt.focus()};rec.onerror=e=>{status.textContent='Microphone: '+e.error};rec.onend=()=>{rec=null;voice.textContent='🎙 Voice';if(status.textContent==='Listening…')status.textContent='Review your message, then send.'};try{rec.start()}catch(e){rec=null;status.textContent='Microphone unavailable.'}});
btn('🔊 Read reply',()=>{const msgs=[...document.querySelectorAll('#dashMessages .assistant')];if(!msgs.length){status.textContent='No reply to read yet.';return}if(!('speechSynthesis'in window)){status.textContent='Speech playback unavailable.';return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(msgs[msgs.length-1].textContent);u.lang='en-IN';speechSynthesis.speak(u)});
btn('■ Silence',()=>{if('speechSynthesis'in window)speechSynthesis.cancel();if(rec)rec.stop()});
function studio(kind){
const overlay=document.createElement('div');overlay.style.cssText='position:fixed;inset:0;z-index:100;background:#000a;display:grid;place-items:center;padding:16px';
const panel=document.createElement('section');panel.style.cssText='background:#19132a;color:#fff;border:1px solid #554273;border-radius:20px;padding:20px;width:min(540px,100%);max-height:90vh;overflow:auto;display:grid;gap:12px';
const title=document.createElement('h2');title.textContent=kind==='image'?'Image Studio':'Video Studio';
const limits=document.createElement('p');limits.textContent=kind==='image'?'Daily limit: 3 images per network.':'Daily limit: 1 video per network.';limits.style.cssText='font-size:13px;color:#c4b5df;margin:0';
const input=document.createElement('textarea');input.placeholder='Describe what you want to generate…';input.rows=4;input.maxLength=3000;input.style.cssText='width:100%;padding:12px;border-radius:10px;background:#100c1d;color:white;border:1px solid #554273;font:inherit';
const result=document.createElement('div');result.setAttribute('aria-live','polite');
const go=document.createElement('button');go.textContent='Generate';const close=document.createElement('button');close.textContent='Close';close.onclick=()=>overlay.remove();
go.onclick=async()=>{if(!input.value.trim())return;go.disabled=true;result.textContent='Generating…';try{const r=await fetch('/api/studio/'+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:input.value})});const d=await r.json();if(!r.ok)throw Error(d.error||'Generation failed');if(d.usage)limits.textContent='Today: '+d.usage.used+' / '+d.usage.limit+' used · '+d.usage.remaining+' remaining';result.replaceChildren();if(kind==='image'&&d.image){const img=document.createElement('img');img.src=d.image;img.style.cssText='width:100%;border-radius:12px';result.append(img);const a=document.createElement('a');a.href=d.image;a.download=d.image.startsWith('data:image/jpeg')?'edunova-image.jpg':'edunova-image.png';a.textContent='Download image';result.append(a);if(d.provider)limits.textContent+=' · Generated with '+(d.provider==='backup'?'backup AI':'primary AI')}else if(kind==='video'&&d.video){const v=document.createElement('video');v.src=d.video;v.controls=true;v.style.width='100%';result.append(v)}else throw Error('The service returned no media. Please try again.');}catch(e){result.textContent=e.message}finally{go.disabled=false}};
panel.append(title,limits,input,go,result,close);overlay.append(panel);document.body.append(overlay);input.focus();
}
btn('🖼 Image Studio',()=>studio('image'));
const videoButton=btn('🎬 Video Studio · checking…',()=>studio('video'));
videoButton.disabled=true;videoButton.style.opacity='.55';videoButton.style.cursor='not-allowed';
fetch('/api/health',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(health=>{
  if(health?.capabilities?.videoGeneration){
    videoButton.disabled=false;videoButton.textContent='🎬 Video Studio';videoButton.style.opacity='';videoButton.style.cursor='pointer';videoButton.title='';
  }else{
    videoButton.textContent='🎬 Video Studio · not connected';
    videoButton.title='Video generation is unavailable until the account owner connects a video provider.';
  }
}).catch(()=>{
  videoButton.textContent='🎬 Video Studio · unavailable';
  videoButton.title='Could not check video provider status.';
});
})();