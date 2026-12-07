var WA="77018042784",S=SND,an=null,beat=false,kickT=0;
window.ambient=function(A,out){var bus=A.createGain();bus.gain.value=0;an=A.createAnalyser();an.fftSize=64;bus.connect(an);an.connect(out);window._bus=bus;var step=0,next=A.currentTime+.1,bpm=124;var m=function(n){return 440*Math.pow(2,(n-69)/12)},bass=[33,33,36,31];
 (function sch(){while(next<A.currentTime+.15){var s=60/bpm/4,b=step%16,bar=Math.floor(step/16)%4;
  if(b%4==0){var o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(150,next);o.frequency.exponentialRampToValueAtTime(45,next+.12);g.gain.setValueAtTime(.55,next);g.gain.exponentialRampToValueAtTime(.001,next+.28);o.connect(g);g.connect(bus);o.start(next);o.stop(next+.3);kickT=next}
  if(b%4==2){var h=A.createBufferSource();h.buffer=S.noiseBuf(.08);var hf=A.createBiquadFilter();hf.type="highpass";hf.frequency.value=8000;var hg=A.createGain();hg.gain.setValueAtTime(.12,next);hg.gain.exponentialRampToValueAtTime(.001,next+.07);h.connect(hf);hf.connect(hg);hg.connect(bus);h.start(next)}
  if(b==4||b==12){var c=A.createBufferSource();c.buffer=S.noiseBuf(.2);var cf=A.createBiquadFilter();cf.type="bandpass";cf.frequency.value=1500;var cg=A.createGain();cg.gain.setValueAtTime(.18,next);cg.gain.exponentialRampToValueAtTime(.001,next+.15);c.connect(cf);cf.connect(cg);cg.connect(bus);c.start(next)}
  if(b%2==1){var o2=A.createOscillator(),g2=A.createGain(),f2=A.createBiquadFilter();o2.type="sawtooth";o2.frequency.value=m(bass[bar]+12*(b%4==3?1:0));f2.type="lowpass";f2.frequency.value=600+300*Math.sin(step/8);f2.Q.value=8;g2.gain.setValueAtTime(.09,next);g2.gain.exponentialRampToValueAtTime(.001,next+s*1.6);o2.connect(f2);f2.connect(g2);g2.connect(bus);o2.start(next);o2.stop(next+s*2)}
  if(b==0&&bar%2==0)[60,64,67].forEach(function(n){var o3=A.createOscillator(),g3=A.createGain();o3.type="square";o3.frequency.value=m(n+(bar==2?-2:0));g3.gain.setValueAtTime(.025,next);g3.gain.exponentialRampToValueAtTime(.001,next+s*6);o3.connect(g3);g3.connect(bus);o3.start(next);o3.stop(next+s*7)});
  next+=s;step++}setTimeout(sch,40)})()};
function setBeat(on){beat=on;if(on&&!S.on)S.set(true);if(window._bus&&S.ctx)window._bus.gain.setTargetAtTime(on?.8:0,S.ctx.currentTime,.2);$("#drop").textContent=on?T("❚❚ Пауза","❚❚ Тоқтату"):T("▶ Включить бит","▶ Битті қос")}
$("#drop").onclick=function(){setBeat(!beat)};
document.addEventListener("click",function f(e){if(e.target.closest(".snd")||e.target.id=="drop")return;document.removeEventListener("click",f);setTimeout(function(){if(S.on&&!beat)setBeat(true)},50)});
/* EQ + lasers */
var eq=$("#eq");for(var i=0;i<32;i++)eq.appendChild(document.createElement("i"));var bars=$$("#eq i"),data=new Uint8Array(32);
var cv=$("#lz"),cx=cv.getContext("2d"),W,H;function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener("resize",rs);var t0=0;
(function loop(t){var lvl=.2;if(an&&beat){an.getByteFrequencyData(data);bars.forEach(function(b,k){b.style.height=(6+data[k]/255*94)+"%"});lvl=data[2]/255}else bars.forEach(function(b,k){b.style.height=(6+8*Math.abs(Math.sin(t/600+k*.4)))+"%"});
 cx.fillStyle="rgba(6,3,13,.35)";cx.fillRect(0,0,W,H);var cols=["#ff2fd0","#2fe8ff","#5cff6b"];for(var k=0;k<6;k++){var a=Math.sin(t/1400+k)*.9,x0=W*(k%3)/2,y0=-10;cx.strokeStyle=cols[k%3];cx.globalAlpha=.18+lvl*.5;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x0+Math.sin(a)*H*1.4,y0+Math.cos(a)*H*1.4);cx.stroke()}cx.globalAlpha=1;
 if(beat&&lvl>.75){cx.fillStyle="rgba(255,255,255,.05)";cx.fillRect(0,0,W,H)}requestAnimationFrame(loop)})(0);
/* free-entry countdowns */
function cd(el,h){var d=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Almaty"})),tgt=new Date(d);tgt.setHours(h%24,0,0,0);if(h==24)tgt.setDate(tgt.getDate()+(d.getHours()>=4?1:0));if(h==24&&d.getHours()<4)tgt.setHours(0);
 var diff=(tgt-d)/1000,open=d.getHours()>=20||d.getHours()<5;if(diff<=0||diff>8*3600){el.textContent=T("уже платно","ақылы");el.classList.add("off");return}el.classList.remove("off");var hh=Math.floor(diff/3600),mm=Math.floor(diff%3600/60),ss=Math.floor(diff%60);el.textContent=(hh?hh+":":"")+String(mm).padStart(2,"0")+":"+String(ss).padStart(2,"0")}
setInterval(function(){cd($("#cG"),22);cd($("#cF"),24)},1000);
/* masquerade cursor */
$("#mask").onclick=function(){document.body.classList.toggle("masked");S.tone(880,.2,"triangle",.07);S.tone(1320,.3,"triangle",.06,.1)};addEventListener("pointermove",function(e){var m=$("#masq");m.style.left=e.clientX+"px";m.style.top=e.clientY+"px"});
$$("#why button").forEach(function(b){b.onclick=function(){$$("#why button").forEach(function(x){x.classList.remove("on")});b.classList.add("on")}});$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хотим в event bar 🪩","Повод: "+$("#why .on").dataset.v,"Дата: "+($("#d").value||"—"),"Гостей: "+$("#n").value]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
