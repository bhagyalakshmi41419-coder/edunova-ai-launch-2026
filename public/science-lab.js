(()=>{"use strict";
const labs=[
{name:"Pendulum",unit:"Length (m)",min:.2,max:2,step:.1,val:1,calc:x=>({label:"Period",value:(2*Math.PI*Math.sqrt(x/9.81)).toFixed(2)+" s",formula:"T = 2π√(L/g)"}),kind:"pendulum"},
{name:"Ohm’s law",unit:"Voltage (V)",min:1,max:12,step:1,val:6,calc:x=>({label:"Current (10 Ω resistor)",value:(x/10).toFixed(2)+" A",formula:"I = V/R; R = 10 Ω"}),kind:"circuit"},
{name:"Spring",unit:"Force (N)",min:1,max:20,step:1,val:5,calc:x=>({label:"Extension (k = 20 N/m)",value:(x/20).toFixed(2)+" m",formula:"x = F/k"}),kind:"spring"},
{name:"Motion",unit:"Time (s)",min:1,max:10,step:1,val:3,calc:x=>({label:"Distance (speed 5 m/s)",value:(5*x).toFixed(1)+" m",formula:"d = vt; v = 5 m/s"}),kind:"motion"}
];
const style=document.createElement("style");style.textContent="#scienceLab{position:fixed;inset:0;z-index:10001;background:#0b1326;color:#eef4ff;overflow:auto;padding:clamp(14px,4vw,48px);font:16px/1.5 system-ui}#scienceLab *{box-sizing:border-box}#scienceLab button,#scienceLab input,#scienceLab select{font:inherit}#scienceLab button,#scienceLaunch{background:#263e68;color:white;border:1px solid #627da9;border-radius:10px;padding:10px 16px;cursor:pointer}#scienceLab .sl-panel{background:#16233d;border:1px solid #364969;border-radius:18px;padding:20px;margin:16px 0}#scienceLab .sl-wrap{max-width:950px;margin:auto}#scienceLab canvas{width:100%;height:auto;background:#0a1429;border-radius:12px}#scienceLab input{width:100%}#scienceLab select{background:#172743;color:white;padding:10px;border-radius:8px}#scienceLab .sl-muted{color:#b6c7e3}";document.head.append(style);
const launch=document.createElement("button");launch.id="scienceLaunch";launch.type="button";launch.textContent="⚗ Science Lab";const actions=document.querySelector(".header-actions");if(!actions)return;actions.append(launch);
let root,frame,lab=0,start=0,paused=false,elapsed=0;
function close(){cancelAnimationFrame(frame);root?.remove();root=null;launch.focus()}
function open(){if(root)return;root=document.createElement("section");root.id="scienceLab";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","Science Virtual Experimental Studio");
root.innerHTML='<div class="sl-wrap"><button id="slClose">← Back to EduNova</button><p class="sl-muted">EDUNOVA / VIRTUAL LAB</p><h1>Science Experimental Studio</h1><p>Explore interactive physics models. Adjust a variable and observe the result.</p><label>Experiment <select id="slSelect"></select></label><div class="sl-panel"><canvas id="slCanvas" width="800" height="360" aria-label="Illustration of the experiment"></canvas><p id="slLabel"></p><input id="slRange" type="range" aria-label="Experiment variable"><p id="slResult" aria-live="polite"></p><button id="slPause">Pause</button> <button id="slReset">Reset</button></div><p class="sl-muted">Educational simulations using idealized models; not a substitute for real laboratory measurements.</p></div>';
document.body.append(root);const q=id=>root.querySelector("#"+id),sel=q("slSelect"),range=q("slRange"),canvas=q("slCanvas"),c=canvas.getContext("2d");
labs.forEach((l,i)=>{const o=document.createElement("option");o.value=i;o.textContent=l.name;sel.append(o)});
function update(){const l=labs[lab],x=Number(range.value),r=l.calc(x);q("slLabel").textContent=l.unit+": "+x;q("slResult").textContent=r.label+": "+r.value+" · "+r.formula}
function setup(){const l=labs[lab];range.min=l.min;range.max=l.max;range.step=l.step;range.value=l.val;elapsed=0;start=performance.now();paused=false;q("slPause").textContent="Pause";update()}
function line(x,y,a,b){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
function ball(x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function draw(now){if(!root)return;const l=labs[lab],v=Number(range.value);if(!paused)elapsed=(now-start)/1000; c.clearRect(0,0,800,360);c.strokeStyle="#7dd3fc";c.fillStyle="#a78bfa";c.lineWidth=5;c.lineCap="round";
if(l.kind==="pendulum"){const len=65+v*85,angle=.55*Math.cos(elapsed*Math.sqrt(9.81/v)),x=400+len*Math.sin(angle),y=40+len*Math.cos(angle);line(330,40,470,40);line(400,40,x,y);ball(x,y,17)}
if(l.kind==="circuit"){line(180,100,620,100);line(620,100,620,270);line(620,270,180,270);line(180,100,180,160);line(180,210,180,270);line(145,160,215,160);line(160,210,200,210);c.fillStyle="#233b5b";c.fillRect(340,80,120,40);c.strokeRect(340,80,120,40);c.fillStyle="#fff";c.font="22px system-ui";c.fillText("10 Ω",375,109);c.fillText(v+" V",85,190)}
if(l.kind==="spring"){line(100,70,100,290);let x=420+v*12;c.beginPath();c.moveTo(100,180);for(let i=1;i<=20;i++)c.lineTo(100+(x-100)*i/20,180+(i%2?22:-22));c.stroke();c.fillRect(x,145,60,70)}
if(l.kind==="motion"){line(80,260,720,260);let d=Math.min(elapsed,v),x=80+600*d/v;c.fillRect(x,210,55,35);ball(x+10,250,10);ball(x+45,250,10);c.fillStyle="#fff";c.font="22px system-ui";c.fillText("Time: "+d.toFixed(1)+" / "+v+" s",80,80)}
frame=requestAnimationFrame(draw)}
sel.onchange=()=>{lab=Number(sel.value);setup()};range.oninput=setup;q("slReset").onclick=setup;q("slPause").onclick=()=>{paused=!paused;if(!paused)start=performance.now()-elapsed*1000;q("slPause").textContent=paused?"Resume":"Pause"};q("slClose").onclick=close;root.addEventListener("keydown",e=>{if(e.key==="Escape")close()});setup();frame=requestAnimationFrame(draw);q("slClose").focus()}
launch.onclick=open;
})();