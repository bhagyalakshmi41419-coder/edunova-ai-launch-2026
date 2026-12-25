(()=>{
const main=document.getElementById('dashMain');if(!main)return;
const bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
const b=document.createElement('button');b.textContent='📷 Study Camera';b.type='button';bar.append(b);main.prepend(bar);
b.onclick=()=>{
const overlay=document.createElement('div');overlay.style.cssText='position:fixed;inset:0;z-index:120;background:#000b;display:grid;place-items:center;padding:16px';
const panel=document.createElement('section');panel.style.cssText='background:#19132a;color:white;border:1px solid #554273;border-radius:18px;padding:20px;width:min(520px,100%);max-height:90vh;overflow:auto;display:grid;gap:12px';
const title=document.createElement('h2');title.textContent='EduNova Study Camera';
const note=document.createElement('p');note.textContent='Upload a textbook question or use your camera. The image is sent to the AI service for explanation. Avoid personal details.';
const file=document.createElement('input');file.type='file';file.accept='image/*';file.setAttribute('capture','environment');
const preview=document.createElement('img');preview.style.cssText='max-width:100%;max-height:220px;display:none;object-fit:contain';
const q=document.createElement('textarea');q.placeholder='What would you like explained? (optional)';q.maxLength=1000;q.style.cssText='padding:10px;background:#241b38;color:white;border:1px solid #554273;border-radius:10px';
const go=document.createElement('button');go.textContent='Explain question';go.disabled=true;
const close=document.createElement('button');close.textContent='Close';close.onclick=()=>overlay.remove();
const out=document.createElement('div');out.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';out.setAttribute('aria-live','polite');
let data='',seq=0;
file.onchange=async()=>{const id=++seq;data='';go.disabled=true;preview.style.display='none';out.textContent='';if(!file.files[0])return;try{const bitmap=await createImageBitmap(file.files[0]);if(id!==seq){bitmap.close();return}const scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(bitmap.width*scale));c.height=Math.max(1,Math.round(bitmap.height*scale));c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close();data=c.toDataURL('image/jpeg',0.82);if(data.length>2900000)throw Error('Image too large');preview.src=data;preview.style.display='block';go.disabled=false;}catch(e){out.textContent='Could not read image. Try a smaller JPG or PNG.'}};
go.onclick=async()=>{if(!data)return;go.disabled=true;out.textContent='Explaining…';try{const r=await fetch('/api/study-camera',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({image:data,question:q.value})});const d=await r.json();if(!r.ok)throw Error(d.error||'Request failed');out.textContent=d.reply;}catch(e){out.textContent=e.message}finally{go.disabled=!data}};
panel.append(title,note,file,preview,q,go,out,close);overlay.append(panel);document.body.append(overlay);
};
})();