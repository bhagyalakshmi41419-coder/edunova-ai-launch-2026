(()=>{"use strict";
const labs=[
{name:"Pendulum",unit:"Length (m)",min:.2,max:2,step:.1,val:1,calc:x=>({label:"Period",value:(2*Math.PI*Math.sqrt(x/9.81)).toFixed(2)+" s",formula:"T = 2π√(L/g)"}),kind:"pendulum"},
{name:"Ohm’s law",unit:"Voltage (V)",min:1,max:12,step:1,val:6,calc:x=>({label:"Current (10 Ω resistor)",value:(x/10).toFixed(2)+" A",formula:"I = V/R; R = 10 Ω"}),kind:"circuit"},
{name:"Spring",unit:"Force (N)",min:1,max:20,step:1,val:5,calc:x=>({label:"Extension (k = 20 N/m)",value:(x/20).toFixed(2)+" m",formula:"x = F/k"}),kind:"spring"},
{name:"Motion",unit:"Time (s)",min:1,max:10,step:1,val:3,calc:x=>({label:"Distance (speed 5 m/s)",value:(5*x).toFixed(1)+" m",formula:"d = vt; v = 5 m/s"}),kind:"motion"}
];

const model=(name,unit,min,max,step,val,label,formula,fn,subject)=>({name,unit,min,max,step,val,kind:"model",subject,calc:x=>({label,value:fn(x),formula})});
const add=(...args)=>labs.push(model(...args));
const n=(x,d=2)=>Number(x.toFixed(d));
add("Free fall","Time (s)",0,5,.1,2,"Distance","h = ½gt² (g = 9.81 m/s²)",t=>n(4.905*t*t)+" m","Physics");
add("Kinetic energy","Speed (m/s)",0,30,1,10,"Energy (mass 2 kg)","KE = ½mv²",v=>n(v*v)+" J","Physics");
add("Gravitational energy","Height (m)",0,20,1,5,"Potential energy (mass 1 kg)","PE = mgh",h=>n(9.81*h)+" J","Physics");
add("Force and acceleration","Force (N)",0,30,1,10,"Acceleration (mass 3 kg)","a = F/m",f=>n(f/3)+" m/s²","Physics");
add("Wave frequency","Frequency (Hz)",1,20,1,5,"Wavelength (speed 20 m/s)","λ = v/f",f=>n(20/f)+" m","Physics");
add("Sound wavelength","Frequency (Hz)",20,2000,20,440,"Wavelength (speed 343 m/s)","λ = v/f",f=>n(343/f,3)+" m","Physics");
add("Refraction","Incidence angle (degrees)",0,80,1,30,"Refraction into glass","θ₂ = arcsin(sin θ₁ / 1.5)",a=>n(Math.asin(Math.sin(a*Math.PI/180)/1.5)*180/Math.PI)+"°","Physics");
add("Reflection","Incidence angle (degrees)",0,85,1,30,"Reflection angle","θr = θi",a=>a+"°","Physics");
add("Density","Mass (g)",10,500,10,100,"Density (volume 100 cm³)","ρ = m/V",m=>n(m/100)+" g/cm³","Physics");
add("Pressure","Force (N)",10,500,10,100,"Pressure (area 0.1 m²)","P = F/A",f=>n(f/.1)+" Pa","Physics");
add("Electrical power","Current (A)",0,5,.1,1,"Power (voltage 12 V)","P = VI",i=>n(12*i)+" W","Physics");
add("Series resistance","Second resistance (Ω)",1,20,1,5,"Total (first resistor 10 Ω)","R = R₁ + R₂",r=>n(10+r)+" Ω","Physics");
add("Parallel resistance","Second resistance (Ω)",1,20,1,5,"Total (first resistor 10 Ω)","1/R = 1/R₁ + 1/R₂",r=>n(1/(.1+1/r))+" Ω","Physics");
add("Heat energy","Temperature rise (°C)",0,80,1,20,"Heat for 100 g water","Q = mcΔT; c = 4.18 J/g°C",t=>n(418*t)+" J","Physics");
add("Solution concentration","Solute mass (g)",0,50,1,10,"Mass concentration (1 L solution)","C = mass / volume",m=>m+" g/L","Chemistry");
add("Molarity","Moles of solute",0,2,.05,.5,"Concentration (2 L solution)","M = n/V",m=>n(m/2,3)+" mol/L","Chemistry");
add("Dilution","Final volume (mL)",100,1000,50,500,"Final concentration (100 mL of 1 M)","C₁V₁ = C₂V₂",v=>n(100/v,3)+" M","Chemistry");
add("Acidic pH","pH",0,7,.1,3,"Hydrogen ion concentration","[H⁺] = 10⁻ᵖᴴ",p=>Math.pow(10,-p).toExponential(2)+" mol/L","Chemistry");
add("Alkaline pH","pH",7,14,.1,10,"Hydroxide concentration (25°C)","[OH⁻] = 10^(pH−14)",p=>Math.pow(10,p-14).toExponential(2)+" mol/L","Chemistry");
add("Gas pressure","Volume (L)",1,10,.5,5,"Pressure (constant temperature)","P₁V₁ = P₂V₂; P₁V₁ = 10 atm·L",v=>n(10/v)+" atm","Chemistry");
add("Ideal gas temperature","Temperature (K)",200,600,10,300,"Pressure (1 mol, 25 L)","P = nRT/V",t=>n(.082057*t/25)+" atm","Chemistry");
add("Molar mass of water","Water amount (mol)",0,5,.1,1,"Mass","m = nM; M ≈ 18 g/mol",v=>n(v*18)+" g","Chemistry");
add("Population growth","Time (years)",0,20,1,5,"Population (initial 100, 5% annual growth)","N = 100(1.05)ᵗ",t=>Math.round(100*Math.pow(1.05,t))+" organisms","Biology");
add("Cell growth model","Cell divisions",0,12,1,4,"Cells from one starting cell","N = 2ⁿ",v=>Math.pow(2,v)+" cells","Biology");
add("Heart rate","Minutes",0,30,1,5,"Estimated beats (72 bpm)","Beats = rate × time",v=>72*v+" beats","Biology");
add("Magnification","Eyepiece (×)",5,20,5,10,"Total magnification (objective 40×)","M = eyepiece × objective",v=>v*40+"×","Biology");
add("Diffusion model","Time (s)",0,100,5,25,"Mean squared displacement (D = 1 µm²/s, 1D)","⟨x²⟩ = 2Dt",t=>n(2*t)+" µm²","Biology");
add("Photosynthesis model","Light level (%)",0,100,5,50,"Relative rate (illustrative)","Rate = light / (light + 25) × 100",v=>n(100*v/(v+25))+"%","Biology");

const style=document.createElement("style");style.textContent="#scienceLab{position:fixed;inset:0;z-index:10001;background:#0b1326;color:#eef4ff;overflow:auto;padding:clamp(14px,4vw,48px);font:16px/1.5 system-ui}#scienceLab *{box-sizing:border-box}#scienceLab button,#scienceLab input,#scienceLab select{font:inherit}#scienceLab button,#scienceLaunch{background:#263e68;color:white;border:1px solid #627da9;border-radius:10px;padding:10px 16px;cursor:pointer}#scienceLab .sl-panel{background:#16233d;border:1px solid #364969;border-radius:18px;padding:20px;margin:16px 0}#scienceLab .sl-wrap{max-width:950px;margin:auto}#scienceLab canvas{width:100%;height:auto;background:#0a1429;border-radius:12px}#scienceLab input{width:100%}#scienceLab select{background:#172743;color:white;padding:10px;border-radius:8px}#scienceLab .sl-muted{color:#b6c7e3}#scienceLab .sl-ai{margin-top:20px;padding:16px;border:1px solid #435779;border-radius:14px;background:#101d34}#scienceLab .sl-ai h2{font-size:18px;margin:0 0 6px}#scienceLab #slQuestion{width:100%;padding:12px;margin:8px 0;background:#0b1429;color:#fff;border:1px solid #53698c;border-radius:9px}#scienceLab #slAiAnswer{white-space:pre-wrap;line-height:1.6;color:#e3edff}#scienceLab #slAsk:disabled{opacity:.6;cursor:wait}";document.head.append(style);
const launch=document.createElement("button");launch.id="scienceLaunch";launch.type="button";launch.textContent="⚗ Science Lab";const actions=document.querySelector(".header-actions");if(!actions)return;actions.append(launch);
let root,frame,lab=0,start=0,paused=false,elapsed=0;
function close(){cancelAnimationFrame(frame);root?.remove();root=null;launch.focus()}
function open(){if(root)return;root=document.createElement("section");root.id="scienceLab";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","Science Virtual Experimental Studio");
root.innerHTML='<div class="sl-wrap"><button id="slClose">← Back to EduNova</button><p class="sl-muted">EDUNOVA / VIRTUAL LAB</p><h1>Science Experimental Studio</h1><p>Explore interactive physics, chemistry and biology models. Adjust a variable and observe the result.</p><label>Experiment <select id="slSelect"></select></label><div class="sl-panel"><canvas id="slCanvas" width="800" height="360" aria-label="Illustration of the experiment"></canvas><p id="slLabel"></p><input id="slRange" type="range" aria-label="Experiment variable"><p id="slResult" aria-live="polite"></p><div class="sl-ai"><h2>✦ Ask the EduNova Lab AI</h2><p class="sl-muted">Get a simple explanation of this model, its formula, and your current result.</p><input id="slQuestion" type="text" maxlength="300" placeholder="Ask a question about this experiment…" aria-label="Ask the Lab AI"><button id="slAsk" type="button">Explain with AI</button><p id="slAiAnswer" aria-live="polite"></p></div><button id="slPause">Pause</button> <button id="slReset">Reset</button></div><p class="sl-muted">Educational simulations using idealized models; not a substitute for real laboratory measurements.</p></div>';
document.body.append(root);const q=id=>root.querySelector("#"+id),sel=q("slSelect"),range=q("slRange"),canvas=q("slCanvas"),c=canvas.getContext("2d");
q("slAsk").onclick=async()=>{const question=q("slQuestion").value.trim()||"Explain this experiment simply, including the formula and what the result means.";const l=labs[lab],reading=l.calc(Number(range.value));const ask=q("slAsk"),answer=q("slAiAnswer");ask.disabled=true;ask.textContent="Thinking…";answer.textContent="The Lab AI is preparing an explanation…";try{const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:"Science AI",messages:[{role:"user",content:"You are EduNova Lab AI, a friendly school science tutor. Explain safely and clearly at a grade 10 level. This is an idealized educational simulation, not a real lab procedure. Experiment: "+l.name+". Subject: "+(l.subject||"Physics")+". Variable: "+l.unit+" = "+range.value+". Result: "+reading.label+" = "+reading.value+". Formula: "+reading.formula+". Student question: "+question}]})});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"AI request failed ("+response.status+")");if(typeof data.reply!=="string"||!data.reply.trim())throw new Error("The AI returned an empty explanation.");answer.textContent=data.reply}catch(error){answer.textContent="Could not reach the Lab AI: "+error.message+". Check your connection and try again."}finally{ask.disabled=false;ask.textContent="Explain with AI"}};
labs.forEach((l,i)=>{const o=document.createElement("option");o.value=i;o.textContent=(l.subject?l.subject+" · ":"Physics · ")+l.name;sel.append(o)});
function update(){const l=labs[lab],x=Number(range.value),r=l.calc(x);q("slLabel").textContent=l.unit+": "+x;q("slResult").textContent=r.label+": "+r.value+" · "+r.formula}
function setup(){const l=labs[lab];range.min=l.min;range.max=l.max;range.step=l.step;range.value=l.val;elapsed=0;start=performance.now();paused=false;q("slPause").textContent="Pause";update()}
function line(x,y,a,b){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
function ball(x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function draw(now){if(!root)return;const l=labs[lab],v=Number(range.value);if(!paused)elapsed=(now-start)/1000; c.clearRect(0,0,800,360);c.strokeStyle="#7dd3fc";c.fillStyle="#a78bfa";c.lineWidth=5;c.lineCap="round";
if(l.kind==="model"){const r=l.calc(v);c.fillStyle="#a78bfa";c.font="bold 26px system-ui";c.fillText(l.subject+" simulation",45,55);c.fillStyle="#dce9ff";c.font="22px system-ui";c.fillText(l.name,45,100);const ratio=(v-l.min)/(l.max-l.min);c.fillStyle="#263e68";c.fillRect(45,150,710,32);c.fillStyle="#60c9ee";c.fillRect(45,150,710*ratio,32);c.fillStyle="#fff";c.font="bold 32px system-ui";c.fillText(r.value,45,245,710);c.font="18px system-ui";c.fillText(r.label,45,290,710);}
if(l.kind==="pendulum"){const len=65+v*85,angle=.55*Math.cos(elapsed*Math.sqrt(9.81/v)),x=400+len*Math.sin(angle),y=40+len*Math.cos(angle);line(330,40,470,40);line(400,40,x,y);ball(x,y,17)}
if(l.kind==="circuit"){line(180,100,620,100);line(620,100,620,270);line(620,270,180,270);line(180,100,180,160);line(180,210,180,270);line(145,160,215,160);line(160,210,200,210);c.fillStyle="#233b5b";c.fillRect(340,80,120,40);c.strokeRect(340,80,120,40);c.fillStyle="#fff";c.font="22px system-ui";c.fillText("10 Ω",375,109);c.fillText(v+" V",85,190)}
if(l.kind==="spring"){line(100,70,100,290);let x=420+v*12;c.beginPath();c.moveTo(100,180);for(let i=1;i<=20;i++)c.lineTo(100+(x-100)*i/20,180+(i%2?22:-22));c.stroke();c.fillRect(x,145,60,70)}
if(l.kind==="motion"){line(80,260,720,260);let d=Math.min(elapsed,v),x=80+600*d/v;c.fillRect(x,210,55,35);ball(x+10,250,10);ball(x+45,250,10);c.fillStyle="#fff";c.font="22px system-ui";c.fillText("Time: "+d.toFixed(1)+" / "+v+" s",80,80)}
frame=requestAnimationFrame(draw)}
sel.onchange=()=>{lab=Number(sel.value);setup()};range.oninput=setup;q("slReset").onclick=setup;q("slPause").onclick=()=>{paused=!paused;if(!paused)start=performance.now()-elapsed*1000;q("slPause").textContent=paused?"Resume":"Pause"};q("slClose").onclick=close;root.addEventListener("keydown",e=>{if(e.key==="Escape")close()});setup();frame=requestAnimationFrame(draw);q("slClose").focus()}
launch.onclick=open;
})();