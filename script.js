/* HD Anniversary Adventure: detailed sunset+magic forest, pixel sprites, duck, hug ending */
const intro = document.getElementById('intro');
const introCanvas = document.getElementById('intro-canvas');
const gameArea = document.getElementById('game-area');
const gameCanvas = document.getElementById('game');
const ctx = gameCanvas.getContext('2d');
const introCtx = introCanvas.getContext('2d');
const collectedEl = document.getElementById('collected');
const totalEl = document.getElementById('total');
const ending = document.getElementById('ending');
const endingCanvas = document.getElementById('ending-canvas');
const ectx = endingCanvas.getContext('2d');
const musicBtn = document.getElementById('musicBtn');

const W = gameCanvas.width, H = gameCanvas.height;
function fitIntroCanvas(){ introCanvas.width=intro.clientWidth; introCanvas.height=intro.clientHeight; }
fitIntroCanvas(); window.addEventListener('resize', fitIntroCanvas);

let iTick=0; function drawIntro(){
  const w=introCanvas.width, h=introCanvas.height;
  introCtx.clearRect(0,0,w,h);
  const sky=introCtx.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#ffd7b8'); sky.addColorStop(0.5,'#ffb7d6'); sky.addColorStop(1,'#6e73b5');
  introCtx.fillStyle=sky; introCtx.fillRect(0,0,w,h);
  const wx=w*0.62; introCtx.fillStyle='rgba(255,255,255,0.72)'; introCtx.fillRect(wx, h*0.18+Math.sin(iTick*0.03)*6, w*0.07, h*0.6);
  introCtx.beginPath(); introCtx.arc(w*0.2, h*0.26, 90+10*Math.sin(iTick*0.015), 0, Math.PI*2); introCtx.fillStyle='rgba(255,200,120,0.28)'; introCtx.fill();
  for(let i=0;i<36;i++){ introCtx.fillStyle='rgba(255,230,255,'+(0.2+0.8*Math.abs(Math.sin((iTick+i)*0.015)))+')'; const sx=(i*53+iTick*1.3)%w; const sy=(i*37+iTick*0.8)%h; introCtx.fillRect(sx,sy,3,3); }
  iTick++; requestAnimationFrame(drawIntro);
} drawIntro();

intro.addEventListener('click', ()=>{ sparkleTransition(introCtx, introCanvas.width, introCanvas.height).then(()=>{ intro.classList.add('hidden'); gameArea.classList.remove('hidden'); if(!audioCtx) initAudio(); audioCtx.resume(); musicOn=true; musicBtn.textContent='Music: On'; loop(); }); });

function sparkleTransition(c,w,h){ return new Promise(res=>{ const parts=[]; for(let i=0;i<200;i++){ parts.push({x:w/2,y:h/2,vx:(Math.random()-0.5)*10,vy:(Math.random()-0.6)*10,life:50+Math.random()*50,s:2+Math.random()*2}); } let t=0; (function frame(){ c.fillStyle='rgba(0,0,0,0.08)'; c.fillRect(0,0,w,h); parts.forEach(p=>{ if(p.life>0){ p.x+=p.vx; p.y+=p.vy; p.life--; c.fillStyle='rgba(255,240,220,'+(p.life/100)+')'; c.fillRect(p.x,p.y,p.s,p.s); }}); t++; if(t<110) requestAnimationFrame(frame); else res(); })(); }); }

const totalShards=8; totalEl.textContent=totalShards; let collected=0; collectedEl.textContent=collected;
let bgTick=0;

function drawParallax(){
  const g1=ctx.createLinearGradient(0,0,0,H); g1.addColorStop(0,'#ffd7b8'); g1.addColorStop(0.5,'#ffb7d6'); g1.addColorStop(1,'#6e73b5'); ctx.fillStyle=g1; ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(90,70,120,0.45)'; for(let i=0;i<3;i++){ ctx.beginPath(); const off=(bgTick*0.2+i*220)%W; ctx.ellipse(100+off,200,280,120,0,0,Math.PI*2); ctx.fill(); }
  ctx.fillStyle='rgba(100,150,140,0.25)'; for(let i=0;i<3;i++){ ctx.beginPath(); const off=(bgTick*0.4+i*260)%W; ctx.ellipse(60+off,260,340,140,0,0,Math.PI*2); ctx.fill(); }
  ctx.save(); ctx.globalCompositeOperation='screen'; ctx.fillStyle='rgba(255,200,140,0.08)'; for(let r=0;r<10;r++){ ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(W,120+r*26+Math.sin((bgTick+r)*0.03)*30); ctx.lineTo(W,120+(r+1)*26+Math.sin((bgTick+r+1)*0.03)*30); ctx.closePath(); ctx.fill(); } ctx.restore();
  ctx.fillStyle='rgba(255,255,255,0.75)'; ctx.fillRect(W*0.62,H*0.18+Math.sin(bgTick*0.05)*4,72,H*0.56);
  ctx.fillStyle='rgba(255,220,200,0.1)'; ctx.fillRect(W*0.55,H*0.68,240,36);
}

const clumps=[]; for(let i=0;i<28;i++){ clumps.push({x:40+Math.random()*(W-80), y:80+Math.random()*(H-180), r:22+Math.random()*36}); }
const lanterns=[]; for(let i=0;i<6;i++){ lanterns.push({x:80+Math.random()*(W-160), y:120+Math.random()*(H-220)}); }

function drawForest(){
  clumps.forEach(t=>{ ctx.fillStyle='rgba(30,80,50,0.95)'; ctx.beginPath(); ctx.ellipse(t.x,t.y,t.r,t.r*0.7,0,0,Math.PI*2); ctx.fill(); ctx.fillStyle='rgba(255,220,255,0.05)'; ctx.beginPath(); ctx.ellipse(t.x,t.y,t.r*1.6,t.r*1.2,0,0,Math.PI*2); ctx.fill(); });
  for(let s=0;s<6;s++){ ctx.fillStyle='rgba(120,110,100,0.7)'; ctx.beginPath(); const x=W*0.58+s*28, y=H*0.64+Math.sin((bgTick+s)*0.2)*2; ctx.ellipse(x,y,16,10,0,0,Math.PI*2); ctx.fill(); }
  lanterns.forEach(l=>{ ctx.fillStyle='rgba(230,180,120,0.9)'; ctx.fillRect(l.x-2,l.y-10,4,12); ctx.fillStyle='rgba(255,210,160,0.6)'; ctx.beginPath(); ctx.arc(l.x,l.y-14,4+Math.sin((bgTick+l.x)*0.05)*1.5,0,Math.PI*2); ctx.fill(); });
}

const fireflies=[]; for(let i=0;i<40;i++){ fireflies.push({x:Math.random()*W,y:Math.random()*H,t:Math.random()*100}); }
function drawFireflies(){ fireflies.forEach(f=>{ f.t+=0.02; f.x+=Math.sin(f.t)*0.3; f.y+=Math.cos(f.t*0.7)*0.2; ctx.fillStyle='rgba(255,220,255,'+(0.2+0.8*Math.abs(Math.sin(f.t)))+')'; ctx.fillRect(f.x,f.y,3,3); }); }

const player={x:W*0.25,y:H-120,frame:0,speed:2.8,moving:false};
const duck={x:player.x-26,y:player.y+6,t:0,frame:0};

function drawPlayer(px,py,frame){
  const step=Math.floor(frame)%3;
  ctx.fillStyle='rgba(0,0,0,0.2)'; ctx.fillRect(px-12,py+16,32,6);
  ctx.fillStyle='#5b3b2a'; ctx.fillRect(px-8,py+14+(step==1?1:0),8,4); ctx.fillRect(px+2,py+14+(step==2?1:0),8,4);
  ctx.fillStyle='#b68f6b'; ctx.fillRect(px-8,py-2,18,20);
  ctx.fillStyle='rgba(100,70,50,0.9)'; ctx.fillRect(px-10,py-4,22,18);
  ctx.fillStyle='rgba(255,210,160,0.8)'; ctx.fillRect(px-9,py+2,3,2); ctx.fillRect(px+8,py+2,3,2);
  ctx.fillStyle='#f1d6c5'; ctx.fillRect(px-6,py-16,14,12);
  ctx.fillStyle='#2b2b2b'; ctx.fillRect(px-6,py-18,14,6);
  ctx.fillStyle='#111'; ctx.fillRect(px-2,py-11,2,2); ctx.fillRect(px+2,py-11,2,2);
}

function drawDuck(px,py,frame){
  const step=Math.floor(frame)%4; const bob=(step==1||step==3)?1:0;
  ctx.fillStyle='#fff2b8'; ctx.fillRect(px-6,py-4+bob,12,8);
  ctx.fillStyle='#fff2b8'; ctx.fillRect(px-4,py-10+bob,8,6);
  ctx.fillStyle='#ffb347'; ctx.fillRect(px+4,py-8+bob,4,3);
  ctx.fillStyle='#111'; ctx.fillRect(px-1,py-8+bob,2,2);
  if(step==2){ ctx.fillStyle='#fff7d0'; ctx.fillRect(px-8,py-6+bob,4,3); }
}

const keys={}; window.addEventListener('keydown', e=>keys[e.key.toLowerCase()]=true); window.addEventListener('keyup', e=>keys[e.key.toLowerCase()]=false);
const btns=document.querySelectorAll('#joystick .btn'); const active={up:false,down:false,left:false,right:false};
btns.forEach(b=>{ const d=b.dataset.dir; b.addEventListener('pointerdown',e=>{e.preventDefault(); active[d]=true;}); b.addEventListener('pointerup',e=>{e.preventDefault(); active[d]=false;}); b.addEventListener('pointerout',e=>{e.preventDefault(); active[d]=false;}); b.addEventListener('pointercancel',e=>{e.preventDefault(); active[d]=false;}); });

const shards=[]; for(let i=0;i<totalShards;i++){ shards.push({x:60+Math.random()*(W-120), y:80+Math.random()*(H-180), r:12, collected:false}); }

function drawShards(){ shards.forEach(s=>{ if(s.collected) return; ctx.save(); ctx.globalCompositeOperation='screen'; ctx.fillStyle='rgba(255,200,240,0.08)'; ctx.beginPath(); ctx.moveTo(s.x-12, s.y-60); ctx.lineTo(s.x+12, s.y-60); ctx.lineTo(s.x+24, s.y); ctx.lineTo(s.x-24, s.y); ctx.closePath(); ctx.fill(); ctx.restore(); const grd=ctx.createRadialGradient(s.x,s.y,2,s.x,s.y,18); grd.addColorStop(0,'#fff6de'); grd.addColorStop(0.6,'#ffc6f2'); grd.addColorStop(1,'rgba(160,100,200,0.08)'); ctx.fillStyle=grd; ctx.beginPath(); ctx.arc(s.x,s.y,s.r+6,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(s.x, s.y-7); ctx.lineTo(s.x+6,s.y); ctx.lineTo(s.x, s.y+7); ctx.lineTo(s.x-6,s.y); ctx.closePath(); ctx.fill(); }); }

const particles=[];
function pickupShard(s){ s.collected=true; collected++; collectedEl.textContent=collected; for(let i=0;i<26;i++){ particles.push({x:s.x,y:s.y,vx:(Math.random()-0.5)*4,vy:(Math.random()-0.9)*4,life:40+Math.random()*30}); } playChime(); if(collected>=totalShards) finishGame(); }
function drawParticles(){ for(let i=particles.length-1;i>=0;i--){ const p=particles[i]; p.x+=p.vx; p.y+=p.vy; p.life--; ctx.fillStyle='rgba(255,240,220,'+(p.life/60)+')'; ctx.fillRect(p.x,p.y,2,2); if(p.life<=0) particles.splice(i,1); } }
function checkPickups(){ shards.forEach(s=>{ if(s.collected) return; const dx=player.x-s.x, dy=player.y-s.y; if(Math.hypot(dx,dy)<s.r+16){ pickupShard(s); } }); }

// Ending (hug + photo)
function drawPixelPerson(c, x, y, colors){ c.fillStyle='#4b3426'; c.fillRect(x-8,y+18,8,4); c.fillRect(x+2,y+18,8,4); c.fillStyle='#b68f6b'; c.fillRect(x-8,y,18,20); c.fillStyle='#6e4e3a'; c.fillRect(x-10,y-2,22,18); c.fillStyle='#f1d6c5'; c.fillRect(x-6,y-14,14,12); c.fillStyle='#2b2b2b'; c.fillRect(x-6,y-16,14,6); c.fillStyle='#111'; c.fillRect(x-2,y-9,2,2); c.fillRect(x+2,y-9,2,2); }
function drawPixelPrincess(c, x, y, opt){ c.fillStyle=opt.dress; c.fillRect(x-8,y,18,22); c.fillStyle='rgba(255,255,255,0.7)'; c.fillRect(x-8,y+18,18,2); c.fillStyle='#f1d6c5'; c.fillRect(x-6,y-14,14,12); c.fillStyle=opt.hair; c.fillRect(x-6,y-16,14,6); if(opt.glasses){ c.fillStyle='#222'; c.fillRect(x-4,y-10,4,2); c.fillRect(x+2,y-10,4,2); c.fillRect(x,y-9,2,1);} c.fillStyle='#111'; c.fillRect(x-2,y-9,2,2); c.fillRect(x+2,y-9,2,2); }

function drawHugEnding(){
  ectx.clearRect(0,0,endingCanvas.width, endingCanvas.height);
  const g=ectx.createRadialGradient(endingCanvas.width/2, endingCanvas.height/2, 20, endingCanvas.width/2, endingCanvas.height/2, 400);
  g.addColorStop(0,'rgba(255,220,200,0.15)'); g.addColorStop(1,'rgba(0,0,0,0.85)'); ectx.fillStyle=g; ectx.fillRect(0,0,endingCanvas.width, endingCanvas.height);
  const cx=endingCanvas.width/2, cy=endingCanvas.height/2+40;
  ectx.fillStyle='rgba(0,0,0,0.22)'; ectx.fillRect(cx-40, cy+24, 90, 8);
  drawPixelPerson(ectx, cx-16, cy-10, {});
  drawPixelPrincess(ectx, cx+2, cy-10, {dress:'#f6c6ff', hair:'#3a2a2a', glasses:true});
  ectx.fillStyle='#f1d6c5'; ectx.fillRect(cx-6, cy-4, 12, 4);
  for(let i=0;i<80;i++){ ectx.fillStyle='rgba(255,220,255,'+(Math.random()*0.8)+')'; ectx.fillRect(cx-140+Math.random()*280, cy-140+Math.random()*220, 2,2); }
  const img=new Image(); img.src='final_photo.jpg'; img.onload=()=>{ ectx.save(); ectx.globalAlpha=0.0; let a=0.0; (function fade(){ a=Math.min(1,a+0.03); ectx.clearRect(30,30,endingCanvas.width-60, endingCanvas.height-160); drawBase(); ectx.globalAlpha=a; const w=endingCanvas.width-60, h=Math.floor(w*(img.height/img.width||0.66)); ectx.drawImage(img, 30, 60, w, Math.min(h, endingCanvas.height-120)); ectx.restore(); if(a<1) requestAnimationFrame(fade); })(); function drawBase(){ const g2=ectx.createRadialGradient(endingCanvas.width/2, endingCanvas.height/2, 20, endingCanvas.width/2, endingCanvas.height/2, 400); g2.addColorStop(0,'rgba(255,220,200,0.15)'); g2.addColorStop(1,'rgba(0,0,0,0.85)'); ectx.fillStyle=g2; ectx.fillRect(0,0,endingCanvas.width, endingCanvas.height); ectx.fillStyle='rgba(0,0,0,0.22)'; ectx.fillRect(cx-40, cy+24, 90, 8); drawPixelPerson(ectx, cx-16, cy-10, {}); drawPixelPrincess(ectx, cx+2, cy-10, {dress:'#f6c6ff', hair:'#3a2a2a', glasses:true}); ectx.fillStyle='#f1d6c5'; ectx.fillRect(cx-6, cy-4, 12, 4); for(let i=0;i<80;i++){ ectx.fillStyle='rgba(255,220,255,0.5)'; ectx.fillRect(cx-140+Math.random()*280, cy-140+Math.random()*220, 2,2); } } };
}

let audioCtx, masterGain, musicOn=false;
function initAudio(){ if(audioCtx) return; audioCtx = new (window.AudioContext||window.webkitAudioContext)(); masterGain=audioCtx.createGain(); masterGain.gain.value=0.12; masterGain.connect(audioCtx.destination); const pad=audioCtx.createOscillator(); pad.type='sine'; pad.frequency.value=220; const padGain=audioCtx.createGain(); padGain.gain.value=0.02; pad.connect(padGain); padGain.connect(masterGain); pad.start(); const lfo=audioCtx.createOscillator(); lfo.frequency.value=0.06; const lfoGain=audioCtx.createGain(); lfoGain.gain.value=28; lfo.connect(lfoGain); lfoGain.connect(pad.frequency); lfo.start(); function pluck(){ const o=audioCtx.createOscillator(); o.type='triangle'; const g=audioCtx.createGain(); g.gain.value=0.06; o.connect(g); g.connect(masterGain); o.frequency.value = 420 + Math.random()*160; o.start(); g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime+1.5); o.stop(audioCtx.currentTime+1.6); } setInterval(pluck, 3200+Math.random()*1800); }
musicBtn.addEventListener('click', ()=>{ if(!audioCtx) initAudio(); if(!musicOn){ audioCtx.resume(); musicOn=true; musicBtn.textContent='Music: On'; } else { audioCtx.suspend(); musicOn=false; musicBtn.textContent='Music: Off'; } });

const keys={}; window.addEventListener('keydown',e=>keys[e.key.toLowerCase()]=true); window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const btns=document.querySelectorAll('#joystick .btn'); const active={up:false,down:false,left:false,right:false};
btns.forEach(b=>{const d=b.dataset.dir; b.addEventListener('pointerdown',e=>{e.preventDefault(); active[d]=true;}); b.addEventListener('pointerup',e=>{e.preventDefault(); active[d]=false;}); b.addEventListener('pointerout',e=>{e.preventDefault(); active[d]=false;}); b.addEventListener('pointercancel',e=>{e.preventDefault(); active[d]=false;}); });

const player={x:W*0.25,y:H-120,frame:0,speed:2.8,moving:false};
const duck={x:player.x-26,y:player.y+6,t:0,frame:0};
const shards=[]; for(let i=0;i<totalShards;i++){ shards.push({x:60+Math.random()*(W-120), y:80+Math.random()*(H-180), r:12, collected:false}); }
const particles=[];

function update(){ let mx=0,my=0; if(keys['arrowup']||keys['w']||active.up) my-=1; if(keys['arrowdown']||keys['s']||active.down) my+=1; if(keys['arrowleft']||keys['a']||active.left) mx-=1; if(keys['arrowright']||keys['d']||active.right) mx+=1; if(mx!==0&&my!==0){mx*=0.7071;my*=0.7071;} if(mx!==0||my!==0){player.moving=true;} else player.moving=false; player.x+=mx*player.speed; player.y+=my*player.speed; player.x=Math.max(18,Math.min(W-18,player.x)); player.y=Math.max(18,Math.min(H-18,player.y)); duck.x+=(player.x-28-duck.x)*0.1; duck.y+=(player.y+10-duck.y)*0.1; duck.t+=0.2; duck.frame+=0.25; if(player.moving) player.frame+=0.3; else player.frame+=0.07; checkPickups(); bgTick++; }
function render(){ ctx.clearRect(0,0,W,H); drawParallax(); drawForest(); drawShards(); drawFireflies(); drawPlayer(player.x,player.y,player.frame); drawDuck(duck.x,duck.y,duck.frame); drawParticles(); }
let running=true; function loop(){ if(!running) return; update(); render(); requestAnimationFrame(loop); }
function pickupShard(s){ s.collected=true; collected++; collectedEl.textContent=collected; for(let i=0;i<26;i++){ particles.push({x:s.x,y:s.y,vx:(Math.random()-0.5)*4,vy:(Math.random()-0.9)*4,life:40+Math.random()*30}); } playChime(); if(collected>=totalShards) finishGame(); }
function drawParticles(){ for(let i=particles.length-1;i>=0;i--){ const p=particles[i]; p.x+=p.vx; p.y+=p.vy; p.life--; ctx.fillStyle='rgba(255,240,220,'+(p.life/60)+')'; ctx.fillRect(p.x,p.y,2,2); if(p.life<=0) particles.splice(i,1); } }
function checkPickups(){ shards.forEach(s=>{ if(s.collected) return; const dx=player.x-s.x, dy=player.y-s.y; if(Math.hypot(dx,dy)<s.r+16){ pickupShard(s); } }); }

function finishGame(){ ending.classList.remove('hidden'); running=false; drawHugEnding(); }
document.getElementById('restart').addEventListener('click', ()=>{ shards.forEach(s=>{ s.collected=false; s.x=60+Math.random()*(W-120); s.y=80+Math.random()*(H-180); }); collected=0; collectedEl.textContent=collected; ending.classList.add('hidden'); running=true; loop(); });
gameCanvas.addEventListener('click', ()=>{ if(!audioCtx) initAudio(); if(audioCtx.state==='suspended') audioCtx.resume(); musicOn=true; musicBtn.textContent='Music: On'; });

// Helpers for ending
function drawPixelPerson(c,x,y,colors){ c.fillStyle='#4b3426'; c.fillRect(x-8,y+18,8,4); c.fillRect(x+2,y+18,8,4); c.fillStyle='#b68f6b'; c.fillRect(x-8,y,18,20); c.fillStyle='#6e4e3a'; c.fillRect(x-10,y-2,22,18); c.fillStyle='#f1d6c5'; c.fillRect(x-6,y-14,14,12); c.fillStyle='#2b2b2b'; c.fillRect(x-6,y-16,14,6); c.fillStyle='#111'; c.fillRect(x-2,y-9,2,2); c.fillRect(x+2,y-9,2,2); }
function drawPixelPrincess(c,x,y,opt){ c.fillStyle=opt.dress; c.fillRect(x-8,y,18,22); c.fillStyle='rgba(255,255,255,0.7)'; c.fillRect(x-8,y+18,18,2); c.fillStyle='#f1d6c5'; c.fillRect(x-6,y-14,14,12); c.fillStyle=opt.hair; c.fillRect(x-6,y-16,14,6); if(opt.glasses){ c.fillStyle='#222'; c.fillRect(x-4,y-10,4,2); c.fillRect(x+2,y-10,4,2); c.fillRect(x,y-9,2,1);} c.fillStyle='#111'; c.fillRect(x-2,y-9,2,2); c.fillRect(x+2,y-9,2,2); }

// Audio
let audioCtx, masterGain, musicOn=false;
function initAudio(){ if(audioCtx) return; audioCtx=new (window.AudioContext||window.webkitAudioContext)(); masterGain=audioCtx.createGain(); masterGain.gain.value=0.12; masterGain.connect(audioCtx.destination); const pad=audioCtx.createOscillator(); pad.type='sine'; pad.frequency.value=220; const padGain=audioCtx.createGain(); padGain.gain.value=0.02; pad.connect(padGain); padGain.connect(masterGain); pad.start(); const lfo=audioCtx.createOscillator(); lfo.frequency.value=0.06; const lfoGain=audioCtx.createGain(); lfoGain.gain.value=28; lfo.connect(lfoGain); lfoGain.connect(pad.frequency); lfo.start(); function pluck(){ const o=audioCtx.createOscillator(); o.type='triangle'; const g=audioCtx.createGain(); g.gain.value=0.06; o.connect(g); g.connect(masterGain); o.frequency.value=420+Math.random()*160; o.start(); g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime+1.5); o.stop(audioCtx.currentTime+1.6);} setInterval(pluck, 3200+Math.random()*1800); }
musicBtn.addEventListener('click', ()=>{ if(!audioCtx) initAudio(); if(!musicOn){ audioCtx.resume(); musicOn=true; musicBtn.textContent='Music: On'; } else { audioCtx.suspend(); musicOn=false; musicBtn.textContent='Music: Off'; } });

// Preload
const preload=new Image(); preload.src='final_photo.jpg';
