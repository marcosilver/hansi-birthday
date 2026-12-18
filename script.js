const canvas = document.getElementById('celebration');
const ctx = canvas.getContext('2d');
let W, H, particles = [], balloons = [], animationId;
function resize(){W=canvas.width=innerWidth*devicePixelRatio;H=canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);W=innerWidth;H=innerHeight}
addEventListener('resize',resize);resize();

function burst(x=Math.random()*W,y=Math.random()*H*.55){
  const colors=['#ff91c8','#ffe6a4','#b9a6ff','#8de5df','#ffffff'];
  for(let i=0;i<65;i++){const a=Math.PI*2*i/65, speed=1.2+Math.random()*3.2;particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:65+Math.random()*30,color:colors[Math.floor(Math.random()*colors.length)],size:1.5+Math.random()*2.4})}
}
function addBalloon(){balloons.push({x:Math.random()*W,y:H+40,r:12+Math.random()*12,speed:.45+Math.random()*.65,color:['#ff8fc7','#a994ff','#ffd98d','#82ded8'][Math.floor(Math.random()*4)],sway:Math.random()*4})}
function draw(){
  ctx.clearRect(0,0,W,H);
  particles=particles.filter(p=>p.life>0);
  for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;ctx.globalAlpha=Math.min(1,p.life/35);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}
  ctx.globalAlpha=1;
  for(const b of balloons){b.y-=b.speed;b.x+=Math.sin(b.y/35+b.sway)*.35;ctx.globalAlpha=.65;ctx.fillStyle=b.color;ctx.beginPath();ctx.ellipse(b.x,b.y,b.r*.78,b.r,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#ffffff88';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(b.x,b.y+b.r);ctx.quadraticCurveTo(b.x+5,b.y+b.r+13,b.x,b.y+b.r+26);ctx.stroke()}
  balloons=balloons.filter(b=>b.y>-60);ctx.globalAlpha=1;
  animationId=requestAnimationFrame(draw);
}
draw();setInterval(()=>{if(Math.random()>.3)burst(Math.random()*W,Math.random()*H*.42)},1900);setInterval(addBalloon,1700);

document.getElementById('openLetter').addEventListener('click',()=>{document.getElementById('letter').scrollIntoView({behavior:'smooth'});burst(W/2,H*.42)});
const gift=document.getElementById('giftButton');
gift.addEventListener('click',()=>{gift.classList.toggle('open');const result=document.getElementById('giftResult');if(gift.classList.contains('open')){result.textContent='Bất ngờ nè! Chúc Hansi tuổi mới ngập tràn tiếng cười, may mắn và những chuyến phiêu lưu thật vui!';for(let i=0;i<4;i++)setTimeout(()=>burst(W/2+(Math.random()-.5)*180,H*.55),i*180)}else result.textContent='Hộp quà đã được gói lại. Nhấn lần nữa nếu muốn mở nhé!'});

// Giai điệu chúc mừng nguyên bản bằng Web Audio API, không cần tải tệp nhạc.
let audioCtx=null, playing=false, melodyTimer=null, noteIndex=0;
const melody=[523.25,523.25,587.33,523.25,698.46,659.25,523.25,523.25,587.33,523.25,783.99,698.46];
function playNote(freq,when){const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(.11,when+.025);gain.gain.exponentialRampToValueAtTime(.0001,when+.34);osc.connect(gain);gain.connect(audioCtx.destination);osc.start(when);osc.stop(when+.36)}
const soundBtn=document.getElementById('soundBtn');
soundBtn.addEventListener('click',async()=>{if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')await audioCtx.resume();playing=!playing;soundBtn.textContent=playing?'♫ Tắt nhạc':'♫ Bật nhạc';soundBtn.setAttribute('aria-pressed',String(playing));if(playing){const tick=()=>{if(!playing)return;playNote(melody[noteIndex%melody.length],audioCtx.currentTime);noteIndex++;melodyTimer=setTimeout(tick,390)};tick()}else clearTimeout(melodyTimer)});
