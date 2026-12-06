const $=id=>document.getElementById(id),cv=$('c'),ctx=cv.getContext('2d');
const vid=document.createElement('video');vid.playsInline=true;vid.muted=true;
let W,H,U,swap=false,started=false,shake=0,flash=0,V={ox:0,oy:0,dw:1,dh:1},hp_pts=[];
function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;U=H/720}
addEventListener('resize',resize);resize();
$('sw').onclick=()=>{swap=!swap;$('sw').textContent=swap?'Swapped ✓':'Swap hands'};
setTimeout(()=>$('hint').style.opacity=.35,20000);

const COL={blue:'70,160,255',red:'255,50,60',purple:'190,80,255'};
const RATE={blue:6,red:6,purple:16};
const act={};for(const k in COL)act[k]={x:0,y:0,R:60,pw:1,tx:0,ty:0,tR:60,seen:-1e9,c:0,on:false,rt:0,fired:false};
const P=[],RG=[],EN=[];let G,pj=false;
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),R2=Math.random;
function sp(x,y,vx,vy,l,c,s){if(P.length<1800)P.push({x,y,vx,vy,l,m:l,c,s})}
function ring(x,y,r1,r2,l,c,w){RG.push({x,y,r1,r2,l,m:l,c,w})}
function burst(x,y,n,c,v){for(let i=0;i<n;i++){const a=R2()*6.28,s=v*(.3+R2());sp(x,y,Math.cos(a)*s,Math.sin(a)*s,.4+R2()*.5,c,3+R2()*3)}}

function reset(){G={hp:100,en:100,lock:false,score:0,wave:0,q:[],t:0,over:false,ban:0,txt:'',kills:0};EN.length=0;P.length=0;RG.length=0;$('over').style.display='none';nextWave()}
function nextWave(){const n=++G.wave,boss=n%3==0,cnt=6+Math.floor(n*3.5);G.q=[];
 for(let i=0;i<cnt;i++)G.q.push({t:G.t+1.5+i*.33,boss:false});
 if(boss){G.q.push({t:G.t+3,boss:true});if(n>=6)G.q.push({t:G.t+8,boss:true})}
 G.ban=2.6;G.txt=boss?'⚠ BOSS WAVE '+n:'WAVE '+n}
function spawnE(boss){let x,y,s=R2();
 if(s<.6){x=R2()*W;y=-40}else if(s<.8){x=-40;y=R2()*H*.5}else{x=W+40;y=R2()*H*.5}
 const w=G.wave,hp=boss?500+w*100:28+w*4;
 EN.push({x,y,vx:0,vy:0,boss,r:(boss?50:15)*U,hp,mhp:hp,sp:(boss?30:50+Math.min(w*3,50))*U*(.8+R2()*.4),hit:0,seed:R2()*9,lk:'blue'})}

function update(dt,now){
 G.t+=dt;
 for(let i=G.q.length-1;i>=0;i--)if(G.q[i].t<=G.t){spawnE(G.q[i].boss);G.q.splice(i,1)}
 let drain=0;
 for(const k in act){const a=act[k];
  a.on=!G.lock&&now-a.seen<130;
  a.c=a.on?a.c+(1-a.c)*Math.min(1,dt*6):a.c*Math.max(0,1-dt*8);if(a.c<.02)a.c=0;
  const f=1-Math.exp(-dt*25);a.x+=(a.tx-a.x)*f;a.y+=(a.ty-a.y)*f;a.R+=(a.tR-a.R)*.25;
  drain+=a.c*a.pw*RATE[k];
  if(a.c>=.5&&!a.fired){a.fired=true;
   if(k=='purple'){flash=.7;shake=Math.max(shake,34);ring(a.x,a.y,a.R*.5,a.R*9,.8,COL.purple,14);burst(a.x,a.y,80,COL.purple,a.R*6)}
   else if(k=='red'){shake=Math.max(shake,16);ring(a.x,a.y,a.R*.5,a.R*7,.6,COL.red,10);burst(a.x,a.y,40,COL.red,a.R*5)}
   else{shake=Math.max(shake,8);ring(a.x,a.y,a.R*6,a.R*.5,.6,COL.blue,8)}
  }else if(a.c<.2)a.fired=false;
  if(a.c<.05)continue;
  const R=a.R*a.c,x=a.x,y=a.y,n=v=>Math.floor(v*a.c*a.pw*dt*60+R2());
  a.rt-=dt;
  if(k=='blue'){
   for(let i=n(6);i>0;i--){const an=R2()*6.28,r=R*(2.2+R2()*2.4),co=Math.cos(an),si=Math.sin(an);sp(x+co*r,y+si*r,-co*r*1.8-si*r*2.4,-si*r*1.8+co*r*2.4,.5,COL.blue,3)}
   if(a.rt<=0){a.rt=.25;ring(x,y,R*4.2,R*.6,.5,COL.blue,4)}
   shake=Math.max(shake,2*a.c*a.pw)
  }else if(k=='red'){
   for(let i=n(8);i>0;i--){const an=R2()*6.28,s=R*(3+R2()*5);sp(x,y,Math.cos(an)*s,Math.sin(an)*s,.45,COL.red,3.5)}
   if(a.rt<=0){a.rt=.2;ring(x,y,R*.6,R*4.5,.5,COL.red,6)}
   shake=Math.max(shake,4*a.c*a.pw)
  }else{
   for(let i=n(10);i>0;i--){const an=R2()*6.28,r=R*(3+R2()*3),co=Math.cos(an),si=Math.sin(an);sp(x+co*r,y+si*r,-co*r*2.4-si*r*3,-si*r*2.4+co*r*3,.5,COL.purple,4)}
   for(let i=n(8);i>0;i--){const an=R2()*6.28,s=R*(3+R2()*5);sp(x,y,Math.cos(an)*s,Math.sin(an)*s,.5,R2()<.5?COL.blue:COL.red,3.5)}
   if(a.rt<=0){a.rt=.28;ring(x,y,R*.6,R*5.5,.6,COL.purple,12)}
   shake=Math.max(shake,12*a.c*a.pw)
  }
 }
 if(drain==0)G.en=Math.min(100,G.en+14*dt);else G.en-=drain*dt;
 if(G.en<=0){G.en=0;G.lock=true}if(G.lock&&G.en>=25)G.lock=false;

 const bx=W/2,by=H-24*U;
 for(let i=EN.length-1;i>=0;i--){const e=EN[i],m=e.boss?3.5:1;let dmg=0;
  for(const k in act){const a=act[k];if(a.c<.05)continue;
   const dx=a.x-e.x,dy=a.y-e.y,dd=Math.hypot(dx,dy)||1,R=a.R*a.c,ux=dx/dd,uy=dy/dd,pw=a.c*a.pw;
   if(k=='blue'){const rg=R*4;if(dd<rg){const f=(1-dd/rg)*1500*pw/m;e.vx+=ux*f*dt;e.vy+=uy*f*dt}
    if(dd<R*1.5){dmg+=55*pw;e.lk=k}}
   else if(k=='red'){const rg=R*4.5;if(dd<rg){const f=(1-dd/rg)*2600*pw/m;e.vx-=ux*f*dt;e.vy-=uy*f*dt}
    if(dd<R*2.6){dmg+=50*pw*(1.2-dd/(R*2.6));e.lk=k}}
   else{const rg=R*5.5;if(dd<rg){const f=(1-dd/rg)*3800*pw/Math.sqrt(m);e.vx+=ux*f*dt;e.vy+=uy*f*dt}
    if(dd<R*2.4){dmg+=320*pw;e.lk=k;if(!e.boss&&dd<R*.6)e.hp=0}}
  }
  if(dmg>0){e.hp-=dmg*dt;e.hit=.08;if(R2()<dt*50)sp(e.x+(R2()-.5)*e.r,e.y+(R2()-.5)*e.r,(R2()-.5)*300,(R2()-.5)*300,.35,COL[e.lk],3)}
  e.hit-=dt;
  const bdx=bx-e.x,bdy=by-e.y,bd=Math.hypot(bdx,bdy)||1;
  e.x+=(bdx/bd*e.sp+e.vx)*dt;e.y+=(bdy/bd*e.sp+e.vy)*dt;
  const dm=Math.exp(-1.8*dt);e.vx*=dm;e.vy*=dm;
  e.x=Math.max(-80,Math.min(W+80,e.x));e.y=Math.max(-80,Math.min(H+40,e.y));
  if(bd<e.r+22*U){G.hp-=e.boss?30:6;shake=Math.max(shake,e.boss?30:12);burst(e.x,e.y,20,'255,60,60',300);EN.splice(i,1);
   if(G.hp<=0){G.hp=0;G.over=true;$('final').textContent='Wave '+G.wave+' · Score '+G.score;$('over').style.display='flex'}continue}
  if(e.hp<=0){G.kills++;G.score+=e.boss?300:10;G.en=Math.min(100,G.en+(e.boss?25:1.5));
   burst(e.x,e.y,e.boss?140:18,COL[e.lk],e.boss?700:350);ring(e.x,e.y,e.r*.5,e.r*(e.boss?6:3),.5,COL[e.lk],e.boss?10:3);
   shake=Math.max(shake,e.boss?30:3);if(e.boss)flash=.4;EN.splice(i,1)}
 }
 if(!G.q.length&&!EN.length&&!G.over)nextWave();
 G.ban=Math.max(0,G.ban-dt);
}
function fxStep(dt){
 for(let i=P.length-1;i>=0;i--){const q=P[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt;if(q.l<=0)P.splice(i,1)}
 for(let i=RG.length-1;i>=0;i--){RG[i].l-=dt;if(RG[i].l<=0)RG.splice(i,1)}
 shake*=Math.exp(-6*dt);flash=Math.max(0,flash-dt*1.5);
}

function glow(x,y,r,c,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.3,`rgba(${c},${a*.85})`);g.addColorStop(1,`rgba(${c},0)`);
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function drawE(e,t){const r=e.r,n=e.boss?16:10;ctx.save();ctx.translate(e.x,e.y);
 if(e.boss){ctx.fillStyle='#1a0626';ctx.strokeStyle='#b030ff';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*r*.5,-r*.7);ctx.lineTo(s*r*.9,-r*1.5);ctx.lineTo(s*r*.2,-r*.9);ctx.fill()}}
 ctx.beginPath();
 for(let i=0;i<=n;i++){const a=i/n*6.283,rr=r*(i%2?.78+.1*Math.sin(t*5+e.seed+i):1+.12*Math.sin(t*3+i+e.seed));ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}
 ctx.closePath();ctx.fillStyle=e.hit>0?'#fff':e.boss?'#1a0626':'#150a1e';ctx.fill();
 ctx.strokeStyle=e.boss?'#c040ff':'#8a30aa';ctx.lineWidth=e.boss?3:2;ctx.stroke();
 ctx.fillStyle='#ff2040';const eyes=e.boss?[[-.35,-.2],[.35,-.2],[-.15,.15],[.15,.15]]:[[-.3,-.1],[.3,-.1]];
 for(const[ex,ey]of eyes){ctx.beginPath();ctx.arc(ex*r,ey*r,r*(e.boss?.12:.15),0,7);ctx.fill()}
 if(e.boss||e.hp<e.mhp){const w=r*2.2,y=-r*(e.boss?1.7:1.5);ctx.fillStyle='#000a';ctx.fillRect(-w/2,y,w,e.boss?8:4);
  ctx.fillStyle=e.boss?'#ff3050':'#c050ff';ctx.fillRect(-w/2,y,w*Math.max(0,e.hp/e.mhp),e.boss?8:4)}
 ctx.restore()}

function bolt(x1,y1,x2,y2){ctx.beginPath();ctx.moveTo(x1,y1);for(let i=1;i<7;i++){const t=i/7;ctx.lineTo(x1+(x2-x1)*t+(R2()-.5)*40,y1+(y2-y1)*t+(R2()-.5)*40)}ctx.lineTo(x2,y2);ctx.stroke()}

function draw(t){
 ctx.save();ctx.translate((R2()-.5)*shake,(R2()-.5)*shake);
 ctx.globalCompositeOperation='source-over';
 if(vid.videoWidth){ctx.save();ctx.translate(V.ox+V.dw,V.oy);ctx.scale(-1,1);ctx.drawImage(vid,0,0,V.dw,V.dh);ctx.restore()}
 ctx.fillStyle='rgba(5,0,18,.55)';ctx.fillRect(-40,-40,W+80,H+80);
 const vg=ctx.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.95);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,12,.75)');ctx.fillStyle=vg;ctx.fillRect(-40,-40,W+80,H+80);
 // barrier
 const by=H-24*U;ctx.globalCompositeOperation='lighter';
 const bg=ctx.createLinearGradient(0,by-40*U,0,H);bg.addColorStop(0,'rgba(80,200,255,0)');bg.addColorStop(1,`rgba(80,200,255,${.25+.1*Math.sin(t*4)})`);ctx.fillStyle=bg;ctx.fillRect(0,by-40*U,W,H);
 ctx.strokeStyle='rgba(140,220,255,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,by+10*U);ctx.lineTo(W,by+10*U);ctx.stroke();
 ctx.globalCompositeOperation='source-over';
 for(const p of hp_pts){ctx.fillStyle='rgba(255,255,255,.45)';for(const q of p){ctx.beginPath();ctx.arc(q.x,q.y,2.5,0,7);ctx.fill()}}
 if(G)for(const e of EN)drawE(e,t);
 ctx.globalCompositeOperation='lighter';
 for(const r of RG){const u=1-r.l/r.m,rr=r.r1+(r.r2-r.r1)*u;ctx.strokeStyle=`rgba(${r.c},${(1-u)*.9})`;ctx.lineWidth=r.w*(1-u)+1;ctx.beginPath();ctx.arc(r.x,r.y,rr,0,7);ctx.stroke()}
 for(const q of P){const u=q.l/q.m;ctx.fillStyle=`rgba(${q.c},${u})`;ctx.beginPath();ctx.arc(q.x,q.y,q.s*u+1,0,7);ctx.fill()}
 for(const k in act){const a=act[k];if(a.c<.04)continue;const R=a.R*a.c,x=a.x,y=a.y;
  if(k=='blue'){
   glow(x,y,R*3,COL.blue,.5);glow(x,y,R*1.4,COL.blue,1);glow(x,y,R*.5,'200,230,255',1);
   for(let i=0;i<3;i++){ctx.save();ctx.translate(x,y);ctx.rotate(t*2.5+i*1.05);ctx.scale(1,.32);ctx.strokeStyle='rgba(150,205,255,.85)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,R*(1.3+i*.3),0,7);ctx.stroke();ctx.restore()}
  }else if(k=='red'){
   glow(x,y,R*3.2,COL.red,.5);glow(x,y,R*1.4,COL.red,1);glow(x,y,R*.5,'255,220,200',1);
   ctx.strokeStyle='rgba(255,90,90,.7)';ctx.lineWidth=3;
   for(let i=0;i<16;i++){const an=i/16*6.283+t*.8,r1=R*1.1,r2=R*(1.8+R2()*1.2);ctx.beginPath();ctx.moveTo(x+Math.cos(an)*r1,y+Math.sin(an)*r1);ctx.lineTo(x+Math.cos(an)*r2,y+Math.sin(an)*r2);ctx.stroke()}
  }else{
   glow(x,y,R*4,COL.purple,.55);glow(x,y,R*1.8,COL.purple,1);
   ctx.globalCompositeOperation='source-over';ctx.fillStyle='#050008';ctx.beginPath();ctx.arc(x,y,R*.5,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';
   ctx.strokeStyle='rgba(235,180,255,.95)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,R*.5,0,7);ctx.stroke();
   for(let i=0;i<4;i++){ctx.strokeStyle=`rgba(210,140,255,${.8-i*.15})`;ctx.lineWidth=6-i;ctx.beginPath();const s=t*(3+i)+i*2;ctx.arc(x,y,R*(1.0+i*.3),s,s+2.2);ctx.stroke()}
   const oa=t*7;glow(x+Math.cos(oa)*R*.95,y+Math.sin(oa)*R*.95,R*.5,COL.blue,1);glow(x-Math.cos(oa)*R*.95,y-Math.sin(oa)*R*.95,R*.5,COL.red,1);
   ctx.strokeStyle='rgba(230,190,255,.9)';ctx.lineWidth=2;let nb=0;
   for(const e of EN){if(nb<6&&Math.hypot(e.x-x,e.y-y)<R*5.5){bolt(x,y,e.x,e.y);nb++}}
  }
 }
 ctx.globalCompositeOperation='source-over';
 if(flash>0){ctx.fillStyle=`rgba(230,200,255,${Math.min(.75,flash)})`;ctx.fillRect(-40,-40,W+80,H+80)}
 ctx.restore();
 hud();
}
function bar(x,y,w,h,v,c1,c2,label){ctx.fillStyle='#000a';ctx.fillRect(x,y,w,h);const g=ctx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(x,y,w*v,h);
 ctx.strokeStyle='#fff6';ctx.strokeRect(x,y,w,h);ctx.fillStyle='#fff';ctx.font='bold 11px system-ui';ctx.textAlign='left';ctx.fillText(label,x+6,y+h-5)}
function hud(){if(!G)return;
 bar(W-250,50,230,18,G.en/100,'#2a7bff','#c050ff',G.lock?'CURSED ENERGY DEPLETED':'CURSED ENERGY');
 bar(W-250,76,230,18,G.hp/100,'#ff3050','#ffa040','BARRIER');
 ctx.fillStyle='#fff';ctx.font='bold 20px system-ui';ctx.textAlign='left';ctx.fillText('WAVE '+G.wave+'   SCORE '+G.score,14,66);
 if(G.ban>0){ctx.globalAlpha=Math.min(1,G.ban);ctx.textAlign='center';ctx.font='900 '+Math.round(54*Math.max(.6,U))+'px system-ui';ctx.fillStyle=G.txt[0]=='⚠'?'#ff4060':'#9cf';ctx.fillText(G.txt,W/2,H*.3);ctx.globalAlpha=1}
}

// ---------- hand gestures ----------
function onResults(res){
 const now=performance.now(),L=res.multiHandLandmarks||[];
 const vw=vid.videoWidth,vh=vid.videoHeight,sc=Math.max(W/vw,H/vh),dw=vw*sc,dh=vh*sc;
 V={ox:(W-dw)/2,oy:(H-dh)/2,dw,dh};
 $('st').textContent=L.length?'':'show your hands';
 const hs=L.map((lm,i)=>{
  const p=lm.map(q=>({x:V.ox+dw-q.x*dw,y:V.oy+q.y*dh})),ps=d(p[0],p[9]);
  const ext=(t,b)=>d(p[t],p[0])>d(p[b],p[0])*1.15;
  const idx=ext(8,6),mid=ext(12,10),ring=ext(16,14),pink=ext(20,18);
  const label=res.multiHandedness&&res.multiHandedness[i]?res.multiHandedness[i].label:'Left';
  return{p,ps,idx,mid,ring,pink,open:idx&&mid&&ring&&pink,right:(label==='Left')!==swap,
   c:{x:(p[9].x+p[12].x)/2,y:(p[9].y+p[12].y)/2}}});
 hp_pts=hs.map(h=>h.p);
 const want={};
 const put=(k,x,y,R,pw)=>{if(!want[k]||want[k].pw<pw)want[k]={x,y,R,pw}};
 const big=h=>Math.max(75*U,Math.min(h.ps*1.5,230*U));
 const open=hs.filter(h=>h.open);
 if(open.length==2){
  const a=open[0],b=open[1],dist=d(a.c,b.c)/((a.ps+b.ps)/2);
  if(dist<3.2)pj=true;else if(dist>4.6)pj=false;
  if(pj)put('purple',(a.c.x+b.c.x)/2,(a.c.y+b.c.y)/2,Math.max(120*U,Math.min((a.ps+b.ps)*1.2,330*U)),1);
  else{const[l,r]=a.c.x<b.c.x?[a,b]:[b,a];put('blue',r.c.x,r.c.y,big(r),1);put('red',l.c.x,l.c.y,big(l),1)}
 }else{
  pj=false;
  for(const h of hs){const p=h.p;
   if(h.open){h.right?put('blue',h.c.x,h.c.y,big(h),1):put('red',h.c.x,h.c.y,big(h),1)}
   else if(h.idx&&!h.mid&&!h.ring&&!h.pink)put('blue',p[8].x,p[8].y,h.ps*.55,.35);
   else if(h.mid&&!h.idx&&!h.ring&&!h.pink)put('red',p[12].x,p[12].y,h.ps*.55,.35);
   else if(h.idx&&h.mid&&!h.ring&&!h.pink){
    const gap=d(p[8],p[12])/h.ps;
    if(gap>.32)h.v=true;else if(gap<.22)h.v=false;
    if(gap>.27){put('blue',p[8].x,p[8].y,h.ps*.45,.35);put('red',p[12].x,p[12].y,h.ps*.45,.35)}
    else put('purple',(p[8].x+p[12].x)/2,(p[8].y+p[12].y)/2,h.ps*1.2,.6)}
  }
 }
 for(const k in want){const a=act[k],w=want[k];
  if(a.c<.05&&now-a.seen>130){a.x=w.x;a.y=w.y;a.R=w.R}
  a.tx=w.x;a.ty=w.y;a.tR=w.R;a.pw=w.pw;a.seen=now}
}

let last=performance.now();
function frame(now){requestAnimationFrame(frame);
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!started)return;
 if(G&&!G.over)update(dt,performance.now());
 fxStep(dt);draw(now/1000)}
requestAnimationFrame(frame);

$('go').onclick=async()=>{
 try{
  vid.srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:1280,height:720},audio:false});
  await vid.play();
  const hands=new Hands({locateFile:f=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${f}`});
  hands.setOptions({maxNumHands:2,modelComplexity:1,minDetectionConfidence:.6,minTrackingConfidence:.5});
  hands.onResults(onResults);
  $('start').style.display='none';reset();started=true;
  (async function loop(){if(vid.readyState>=2)await hands.send({image:vid});requestAnimationFrame(loop)})();
 }catch(e){alert('Camera error: '+e.message)}
};
$('again').onclick=reset;
