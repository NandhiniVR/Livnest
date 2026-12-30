/* ===== OCEAN BACKGROUND: smooth shallow-water wave physics, Gerstner swells, realistic splashes & wake =====
   Three blues only for the water. Scroll progress of the first frame drives the water level. */
(function(){
'use strict';
var NAVY='#0E3854',SLATE='#3A7198',AQUA='#F9F8F6',ALAB='#F9F8F6';
var wc=document.getElementById('water'),pc=document.getElementById('parts');
var wx=wc.getContext('2d'),px=pc.getContext('2d');
var W=0,H=0,prevW=0,dpr=1;
function clamp(v,a,b){return v<a?a:v>b?b:v}
function lerp(a,b,t){return a+(b-a)*t}

/* Pre-rendered glow sprites for fast 60fps mobile & desktop particles */
function makeGlow(col){
 var c=document.createElement('canvas');c.width=64;c.height=64;
 var g=c.getContext('2d'),rg=g.createRadialGradient(32,32,0,32,32,32);
 rg.addColorStop(0,col);rg.addColorStop(0.35,col);rg.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=rg;g.fillRect(0,0,64,64);return c}
var glowSlate=makeGlow('rgba(58,113,152,0.85)'),glowAlab=makeGlow('rgba(249,248,246,0.92)');

function resize(){
 dpr=Math.min(window.devicePixelRatio||1,1.75);
 W=window.innerWidth;H=window.innerHeight;
 [wc,pc].forEach(function(c){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr)});
 wx.setTransform(dpr,0,0,dpr,0,0);px.setTransform(dpr,0,0,dpr,0,0);
 if(!parts.length||Math.abs(W-prevW)>60){prevW=W;initParts()}
}

/* ---- Smooth 1D spring-coupled wave solver (traveling ripples without jagged ringing) ---- */
var NC=160,SUB=1/120;
var h=new Float32Array(NC+1),hPrev=new Float32Array(NC+1),v=new Float32Array(NC+1);
var TENSION=260,SPRING=5.5,DAMP=2.4;
var scrollSlosh=0;
function step(){
 var i;
 for(i=0;i<=NC;i++)hPrev[i]=h[i];
 for(i=1;i<NC;i++){
  var lap=h[i-1]-2*h[i]+h[i+1];
  var acc=TENSION*lap-SPRING*h[i]-DAMP*v[i]+scrollSlosh*(i<NC/2?-0.08:0.08);
  v[i]+=acc*SUB;
 }
 scrollSlosh*=0.94;
 /* reflective soft edges */
 h[0]=h[1]*0.92;h[NC]=h[NC-1]*0.92;
 for(i=1;i<NC;i++){
  h[i]=clamp(h[i]+v[i]*SUB,-1.4,1.4);
 }
 /* gentle spatial smoothing keeps crests silky even under fast cursor movement */
 for(i=1;i<NC;i++){
  h[i]=h[i]*0.985+(h[i-1]+h[i+1])*0.0075;
 }
}
function disturb(xp,amp,wid,velAmp){
 var c=xp/Math.max(1,W)*NC,k=wid||4.5;
 var i0=Math.max(1,Math.floor(c-k*3)),i1=Math.min(NC-1,Math.ceil(c+k*3));
 for(var i=i0;i<=i1;i++){
  var d=i-c,g=Math.exp(-d*d/(k*k));
  h[i]=clamp(h[i]+amp*g,-1.4,1.4);
  if(velAmp)v[i]+=velAmp*g;
 }
}

/* Coherent Gerstner ocean swells (smooth, rolling crests) */
var SW=[
 {A:18,L:920,w:.92,Q:.55,d:1},
 {A:10,L:560,w:1.34,Q:.48,d:-1},
 {A:5.5,L:340,w:1.82,Q:.42,d:1},
 {A:2.4,L:210,w:2.4,Q:.32,d:-1}
];
var SURF_PX=72,level=0.12,levelT=0.12,levelVel=0,y0=H,prog=0;
var surfCol=new Float32Array(NC+1);
function surfaceAtX(xp){
 var c=clamp(xp/Math.max(1,W)*NC,0,NC);
 var i0=Math.floor(c),i1=Math.min(NC,i0+1),f=c-i0;
 return lerp(surfCol[i0]||y0,surfCol[i1]||y0,f);
}

var bubbles=[],drops=[];
function newBubble(first){return{x:Math.random()*Math.max(320,W),y:first?y0+Math.random()*(H-y0):H+Math.random()*60,vx:0,r:1+Math.random()*2.8,vy:28+Math.random()*55,buoy:28+Math.random()*55,ph:Math.random()*6.28,sp:1+Math.random()*2}}
for(var b=0;b<70;b++)bubbles.push(newBubble(true));
function plungeBubble(xp,yp,flow){
 if(bubbles.length<140)bubbles.push({x:xp+(Math.random()-.5)*18,y:yp+5,vx:(Math.random()-.5)*95*flow,vy:-(110+Math.random()*150)*flow,buoy:45+Math.random()*75,r:1.2+Math.random()*3.0,ph:Math.random()*6.28,sp:2+Math.random()*2})
}
function splash(xp,yp,n,power,biasVx){
 var bx=biasVx||0;
 for(var k=0;k<n;k++){
  var a=-Math.PI/2+(Math.random()-.5)*1.45,sp=(.4+Math.random()*.85)*power;
  if(drops.length<160)drops.push({
   x:xp+(Math.random()-.5)*10,
   y:yp-2,
   vx:Math.cos(a)*sp*.55+bx*(.4+Math.random()*.5),
   vy:Math.sin(a)*sp,
   r:1.3+Math.random()*2.3,
   life:1
  });
 }
}

/* ---- pointer, touch & gyroscope 3D motion ---- */
var M={x:-999,y:-999,px:-999,py:-999,t:0,ring:0,on:false,wasIn:false};
var rings=[];
function addRing(x,y,max,delay){rings.push({x:x,y:y,r:0,max:max,d:delay||0})}
var rx=0,ry=0,trx=0,try_=0;
var gyro={on:false,b0:null,g0:null,rx:0,ry:0};

/* ---- 2D Eulerian cursor fluid simulation (velocity + vorticity + pressure + dye) ---- */
var FW=48,FH=28,FN=FW*FH;
var fvx=new Float32Array(FN),fvy=new Float32Array(FN),fvx0=new Float32Array(FN),fvy0=new Float32Array(FN);
var fdiv=new Float32Array(FN),fp=new Float32Array(FN),fdye=new Float32Array(FN),fdye0=new Float32Array(FN),fcurl=new Float32Array(FN);
var fCan=document.createElement('canvas');fCan.width=FW;fCan.height=FH;
var fCtx=fCan.getContext('2d'),fImg=fCtx.createImageData(FW,FH);

function splatFluid(cx,cy,vx,vy,amt){
 var gx=cx/Math.max(1,W)*FW,gy=cy/Math.max(1,H)*FH;
 var r=2.8,x0=Math.max(1,Math.floor(gx-r)),x1=Math.min(FW-2,Math.ceil(gx+r));
 var y0_=Math.max(1,Math.floor(gy-r)),y1=Math.min(FH-2,Math.ceil(gy+r));
 for(var j=y0_;j<=y1;j++){
  for(var i=x0;i<=x1;i++){
   var d2=(i-gx)*(i-gx)+(j-gy)*(j-gy),w=Math.exp(-d2/2.2),id=i+j*FW;
   fvx[id]=clamp(fvx[id]+vx*w,-18,18);
   fvy[id]=clamp(fvy[id]+vy*w,-18,18);
   fdye[id]=Math.min(1,fdye[id]+amt*w);
  }
 }
}
function advect(b,d,d0,vx,vy,dt){
 var dt0x=dt*FW*0.55,dt0y=dt*FH*0.55;
 for(var j=1;j<FH-1;j++){
  for(var i=1;i<FW-1;i++){
   var id=i+j*FW,x=clamp(i-dt0x*vx[id],0.5,FW-1.5),y=clamp(j-dt0y*vy[id],0.5,FH-1.5);
   var i0=x|0,i1=i0+1,j0=y|0,j1=j0+1,s1=x-i0,s0=1-s1,t1=y-j0,t0=1-t1;
   d[id]=s0*(t0*d0[i0+j0*FW]+t1*d0[i0+j1*FW])+s1*(t0*d0[i1+j0*FW]+t1*d0[i1+j1*FW]);
  }
 }
}
function stepFluid(dt){
 var i,j,id;
 for(j=1;j<FH-1;j++){for(i=1;i<FW-1;i++){id=i+j*FW;fcurl[id]=(fvy[id+1]-fvy[id-1])-(fvx[id+FW]-fvx[id-FW])}}
 for(j=1;j<FH-1;j++){
  for(i=1;i<FW-1;i++){
   id=i+j*FW;
   var dx=Math.abs(fcurl[id+1])-Math.abs(fcurl[id-1]),dy=Math.abs(fcurl[id+FW])-Math.abs(fcurl[id-FW]);
   var len=Math.hypot(dx,dy)+1e-5;
   fvx[id]+=((dy/len)*fcurl[id])*dt*2.4;
   fvy[id]-=((dx/len)*fcurl[id])*dt*2.4;
  }
 }
 for(j=1;j<FH-1;j++){for(i=1;i<FW-1;i++){id=i+j*FW;fdiv[id]=-0.5*(fvx[id+1]-fvx[id-1]+fvy[id+FW]-fvy[id-FW]);fp[id]=0}}
 for(var k=0;k<6;k++){
  for(j=1;j<FH-1;j++){for(i=1;i<FW-1;i++){id=i+j*FW;fp[id]=(fdiv[id]+fp[id-1]+fp[id+1]+fp[id-FW]+fp[id+FW])*0.25}}
 }
 for(j=1;j<FH-1;j++){for(i=1;i<FW-1;i++){id=i+j*FW;fvx[id]-=0.5*(fp[id+1]-fp[id-1]);fvy[id]-=0.5*(fp[id+FW]-fp[id-FW])}}
 fvx0.set(fvx);fvy0.set(fvy);fdye0.set(fdye);
 advect(1,fvx,fvx0,fvx0,fvy0,dt);advect(2,fvy,fvy0,fvx0,fvy0,dt);advect(0,fdye,fdye0,fvx,fvy,dt);
 var vd=Math.exp(-dt*1.2),dd=Math.exp(-dt*1.65);
 for(i=0;i<FN;i++){fvx[i]*=vd;fvy[i]*=vd;fdye[i]*=dd}
}
function sampleFluid(sx,sy){
 var gx=clamp(sx/Math.max(1,W)*FW,0,FW-1.01),gy=clamp(sy/Math.max(1,H)*FH,0,FH-1.01);
 var i0=gx|0,j0=gy|0,id=i0+j0*FW;
 return{vx:fvx[id],vy:fvy[id]}
}
function drawFluid(){
 var d=fImg.data,has=false;
 for(var j=0;j<FH;j++){
  var uw=(j/FH*H)>y0;
  for(var i=0;i<FW;i++){
   var id=i+j*FW,v_=clamp(fdye[id],0,1),p=id*4;
   if(v_>0.01)has=true;
   if(uw){d[p]=140;d[p+1]=238;d[p+2]=248;d[p+3]=(v_*105)|0}
   else{d[p]=38;d[p+1]=154;d[p+2]=184;d[p+3]=(v_*70)|0}
  }
 }
 if(!has)return;
 fCtx.putImageData(fImg,0,0);
 px.save();px.imageSmoothingEnabled=true;px.imageSmoothingQuality='high';
 px.drawImage(fCan,0,0,W,H);px.restore();
}

function handleMove(cx,cy){
 var now=performance.now(),dt=Math.max(8,now-M.t);
 var prevX=M.px<-900?cx:M.px,prevY=M.py<-900?cy:M.py;
 var dx=cx-prevX,dy=cy-prevY;
 var sp=Math.hypot(dx,dy)/dt*1000;
 M.x=cx;M.y=cy;M.px=cx;M.py=cy;M.t=now;M.on=true;
 splatFluid(cx,cy,dx*0.32,dy*0.32,clamp(sp*0.0005,0.06,0.5));

 var sf=surfaceAtX(cx),inWater=cy>=sf-14,nearSurface=Math.abs(cy-sf)<48;
 var crossed=(!M.wasIn&&inWater)||(M.wasIn&&!inWater);
 M.wasIn=inWater;

 if(crossed&&sp>120){
  /* pointer plunged through or emerged from the water surface */
  var impact=clamp(sp*0.0005,0.12,0.55);
  disturb(cx,-impact*0.7,4.5,-impact*3.2);
  splash(cx,sf,Math.min(10,Math.round(3+sp*0.006)),clamp(220+sp*0.18,220,420),dx*5);
  plungeBubble(cx,sf,clamp(sp*0.001,0.3,1.1));
  addRing(cx,sf,150+Math.min(sp*0.05,90));
 }else if(inWater||nearSurface){
  /* moving through the water creates a smooth bow wake + trailing bubbles */
  var dirX=dx>=0?1:-1;
  var wake=clamp(sp*0.00022,0,0.22)*(nearSurface?1.25:0.75);
  disturb(cx+dirX*22,wake*0.65,4.2,wake*1.8);
  disturb(cx-dirX*16,-wake,4.8,-wake*2.1);
  if(nearSurface&&sp>340&&Math.random()<0.45){
   splash(cx,sf,2,clamp(160+sp*0.12,160,310),dx*4);
  }
  if(inWater&&sp>220&&Math.random()<0.35){
   plungeBubble(cx,Math.max(sf+8,cy),clamp(sp*0.0008,0.25,0.9));
  }
  if(now-M.ring>110&&Math.hypot(dx,dy)>6){
   M.ring=now;addRing(cx,cy,110+Math.min(sp*0.05,90));
  }
 }
 try_=(cx/Math.max(1,W)-.5)*18;trx=-(cy/Math.max(1,H)-.5)*14;
}
function handleTap(cx,cy){
 M.x=cx;M.y=cy;M.px=cx;M.py=cy;M.on=true;
 for(var a=0;a<6;a++){var ang=a*1.047;splatFluid(cx+Math.cos(ang)*14,cy+Math.sin(ang)*14,Math.cos(ang)*5,Math.sin(ang)*5,0.45)}
 var sf=surfaceAtX(cx);
 if(cy>=sf-90){
  disturb(cx,-0.48,5.0,-3.5);
  splash(cx,sf,10,390,0);
  plungeBubble(cx,sf,0.9);plungeBubble(cx,sf,0.7);
 }else{
  disturb(cx,-0.16,5.5,-1.2);
 }
 addRing(cx,cy,280,0);addRing(cx,cy,280,110);addRing(cx,cy,280,220);
 try_=(cx/Math.max(1,W)-.5)*14;trx=-(cy/Math.max(1,H)-.5)*10;
}

window.addEventListener('pointermove',function(e){if(e.pointerType!=='touch')handleMove(e.clientX,e.clientY)},{passive:true});
window.addEventListener('pointerdown',function(e){if(e.pointerType!=='touch')handleTap(e.clientX,e.clientY);askGyro()},{passive:true});
window.addEventListener('touchstart',function(e){if(e.touches.length){var tc=e.touches[0];M.px=tc.clientX;M.py=tc.clientY;M.t=performance.now();handleTap(tc.clientX,tc.clientY)}askGyro()},{passive:true});
window.addEventListener('touchmove',function(e){if(e.touches.length){var tc=e.touches[0];handleMove(tc.clientX,tc.clientY)}},{passive:true});
window.addEventListener('touchend',function(){M.px=-999;M.py=-999;M.on=false;M.wasIn=false},{passive:true});
document.addEventListener('pointerleave',function(){M.x=-999;M.y=-999;M.on=false;M.wasIn=false});

var gyroAsked=false;
function bindGyro(){
 window.addEventListener('deviceorientation',function(e){
  if(e.beta===null||e.gamma===null)return;
  if(gyro.b0===null){gyro.b0=e.beta;gyro.g0=e.gamma}
  gyro.b0=lerp(gyro.b0,e.beta,0.012);gyro.g0=lerp(gyro.g0,e.gamma,0.012);
  gyro.rx=clamp((e.beta-gyro.b0)*0.45,-12,12);
  gyro.ry=clamp((e.gamma-gyro.g0)*0.55,-14,14);
  gyro.on=true;
 },{passive:true});
}
function askGyro(){
 if(gyroAsked)return;gyroAsked=true;
 if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
  DeviceOrientationEvent.requestPermission().then(function(st){if(st==='granted')bindGyro()}).catch(function(){});
 }else if('DeviceOrientationEvent' in window){bindGyro()}
}

/* ---- 3D particles ---- */
var parts=[],FOC=700,camX=0,camY=0;
function initParts(){
 var n=W<700?80:160;parts=[];
 for(var i=0;i<n;i++){
  var z=200+Math.random()*1200,r=Math.random();
  parts.push({nx:(Math.random()-.5)*1.3,ny:(Math.random()-.5)*1.3,z:z,ox:0,oy:0,vx:0,vy:0,
   type:r<.6?0:r<.82?1:2,ci:i%3,ph:Math.random()*6.28,s:1.4+Math.random()*2.2,vz:6+Math.random()*10})}
}
function star(c,x,y,s){
 c.beginPath();c.moveTo(x,y-s);c.quadraticCurveTo(x,y,x+s,y);c.quadraticCurveTo(x,y,x,y+s);
 c.quadraticCurveTo(x,y,x-s,y);c.quadraticCurveTo(x,y,x,y-s);c.closePath()
}
/* 3D particles & pointer ripples (active on hero, fades out when scrolling down to products) */
function drawParts(dt,t){
 px.clearRect(0,0,W,H);
 stepFluid(dt);
 drawFluid();
 var cx=W/2,cy=H/2,R=190,i,p;
 var tx=M.on?(M.x-cx)*.22:(gyro.on?gyro.ry*8:0);
 var ty=M.on?(M.y-cy)*.22:(gyro.on?gyro.rx*7:0);
 camX+=(tx-camX)*Math.min(1,dt*3.5);
 camY+=(ty-camY)*Math.min(1,dt*3.5);
 for(i=0;i<parts.length;i++){
  p=parts[i];p.z-=p.vz*dt;if(p.z<160){p.z=1400;p.ox=0;p.oy=0}
  var sc=FOC/p.z;
  var wx_=p.nx*W*p.z/FOC+p.ox+Math.sin(t*.4+p.ph)*14;
  var wy_=p.ny*H*p.z/FOC+p.oy+Math.cos(t*.35+p.ph)*14;
  var sx=cx+wx_*sc-camX*sc*1.4,sy=cy+wy_*sc-camY*sc*1.4;
  var fv=sampleFluid(sx,sy);
  p.vx+=fv.vx*18*dt*(p.z/FOC);p.vy+=fv.vy*18*dt*(p.z/FOC);
  if(M.on){
   var dx=sx-M.x,dy=sy-M.y,d=Math.hypot(dx,dy);
   if(d<R&&d>0.5){var f=(1-d/R);f=f*f;p.vx+=dx/d*f*220*dt*(p.z/FOC);p.vy+=dy/d*f*220*dt*(p.z/FOC)}
  }
  for(var q=0;q<rings.length;q++){
   var rg=rings[q];if(rg.d>0)continue;
   var rd=Math.hypot(sx-rg.x,sy-rg.y),bd2=Math.abs(rd-rg.r);
   if(bd2<42&&rd>1){var fq=(1-bd2/42)*(1-rg.r/rg.max)*70*dt*(p.z/FOC);p.vx+=(sx-rg.x)/rd*fq;p.vy+=(sy-rg.y)/rd*fq}
  }
  p.vx+=-p.ox*1.6*dt;p.vy+=-p.oy*1.6*dt;p.vx*=0.94;p.vy*=0.94;p.ox+=p.vx*60*dt;p.oy+=p.vy*60*dt;
  if(sx<-40||sx>W+40||sy<-40||sy>H+40)continue;
  var uw=sy>surfaceAtX(sx),col=uw?(p.ci===1?SLATE:ALAB):(p.ci===1?SLATE:NAVY);
  var a=clamp(1.15-p.z/1500,.12,.9)*(.65+.35*Math.sin(t*1.7+p.ph)),r=p.s*sc;
  px.globalAlpha=a;px.fillStyle=col;px.strokeStyle=col;
  if(p.type===0){px.beginPath();px.arc(sx,sy,Math.max(.6,r),0,6.283);px.fill()}
  else if(p.type===1){star(px,sx,sy,r*3.4+1);px.fill()}
  else{
   var gr=r*6+3;px.globalAlpha=a*.65;px.drawImage(uw?glowAlab:glowSlate,sx-gr,sy-gr,gr*2,gr*2);
   px.globalAlpha=a;px.fillStyle=uw?ALAB:SLATE;px.beginPath();px.arc(sx,sy,Math.max(1,r*.9),0,6.283);px.fill()
  }
 }
 for(i=rings.length-1;i>=0;i--){
  var g2=rings[i];if(g2.d>0){g2.d-=dt*1000;continue}
  g2.r+=(g2.max-g2.r)*Math.min(1,dt*3.2)+dt*30;
  var life=1-g2.r/g2.max;if(life<.02){rings.splice(i,1);continue}
  px.strokeStyle=g2.y>surfaceAtX(g2.x)?ALAB:SLATE;px.lineWidth=1.4;
  px.globalAlpha=life*.55;px.beginPath();px.arc(g2.x,g2.y,g2.r,0,6.283);px.stroke();
  px.globalAlpha=life*.3;px.beginPath();px.arc(g2.x,g2.y,g2.r*.62,0,6.283);px.stroke();
  px.globalAlpha=life*.16;px.beginPath();px.arc(g2.x,g2.y,g2.r*.34,0,6.283);px.stroke()
 }
 px.globalAlpha=1;
}

/* ---- 3D-layered water render: smooth Gerstner swells + subsurface glow + caustics ---- */
var WXo=0,WYo=0;
function wave(x,t,sc,p0){
 var dx=0,dy=0,k,s,c,kk,ph,w;
 for(k=0;k<SW.length;k++){
  w=SW[k];kk=6.2832/w.L;ph=kk*x-w.d*w.w*t+p0+k*1.7;s=Math.sin(ph);c=Math.cos(ph);
  dy-=w.A*sc*s;dx+=w.d*w.Q*w.A*sc*c
 }
 WXo=x+dx;WYo=dy
}
var BACK=[
 {off:-36,sc:.58,a:.22,p0:3.5,sp:.95,z:.54,col:'rgba(58,113,152,'},
 {off:-16,sc:.82,a:.42,p0:5.1,sp:1.22,z:.78,col:'rgba(58,113,152,'}
];
var nextGust=1.4;
function drawWater(dt,t,alpha){
 levelVel+=(levelT-level)*42*dt;
 levelVel*=Math.exp(-dt*6.5);
 level+=levelVel*dt;
 y0=H-level*(H+110);
 if(t>nextGust){nextGust=t+2.4+Math.random()*2.2;disturb(Math.random()*W,(Math.random()-.5)*.12,11+Math.random()*6)}
 wx.clearRect(0,0,W,H);
 var i,k,x0,X=new Float32Array(NC+1),Y=new Float32Array(NC+1);
 var wScale=clamp(W/900,.68,1.15);
 var breath=wScale*(1+.2*Math.sin(t*.31)+.12*Math.sin(t*.73+1.3));
 var pxOff=-camX*0.22,pyOff=-camY*0.14;
 for(i=0;i<=NC;i++){
  x0=i/NC*W;wave(x0+pxOff,t,breath,0);
  var hv=lerp(hPrev[i],h[i],alpha);
  var yy=y0+pyOff-hv*SURF_PX+WYo;
  var edge=Math.min(i,NC-i);
  if(edge<5)yy-=4.5*Math.exp(-edge*0.7);
  surfCol[i]=yy;X[i]=WXo-pxOff;Y[i]=yy
 }
 if(y0>H+60)return;
 /* distant layered swells for clear depth & motion */
 for(k=0;k<BACK.length;k++){
  var L=BACK[k],yBase=y0+L.off+pyOff*L.z;if(yBase>H+40)continue;
  var xShift=pxOff*L.z;
  wx.beginPath();wx.moveTo(-10,H+10);
  var bx0,by0,bx1,by1;
  for(i=0;i<=NC;i+=2){
   wave(i/NC*W+xShift,t*L.sp,L.sc*breath,L.p0);
   bx1=WXo-xShift;by1=yBase+WYo;
   if(i===0){wx.lineTo(bx1,by1)}
   else{wx.quadraticCurveTo(bx0,by0,(bx0+bx1)*.5,(by0+by1)*.5)}
   bx0=bx1;by0=by1;
  }
  wx.lineTo(W+10,by0);wx.lineTo(W+10,H+10);wx.closePath();
  wx.fillStyle=L.col+L.a+')';wx.fill();
  wx.strokeStyle='rgba(249,248,246,'+(L.a*.7)+')';wx.lineWidth=1.1;wx.stroke();
 }
 /* main water body with smooth depth gradient */
 var gTop=clamp(y0+pyOff-30,-H*0.12,H-140);
 var g=wx.createLinearGradient(0,gTop,0,H);
 g.addColorStop(0,'rgba(58,113,152,.78)');
 g.addColorStop(0.28,'rgba(58,113,152,.93)');
 g.addColorStop(1,'rgba(58,113,152,.98)');
 function body(){
  wx.beginPath();wx.moveTo(-10,H+10);wx.lineTo(X[0]-10,Y[0]);
  for(i=0;i<NC;i++){var mx=(X[i]+X[i+1])*.5,my=(Y[i]+Y[i+1])*.5;wx.quadraticCurveTo(X[i],Y[i],mx,my)}
  wx.lineTo(X[NC],Y[NC]);wx.lineTo(W+10,Y[NC]);wx.lineTo(W+10,H+10);wx.closePath()
 }
 wx.fillStyle=g;body();wx.fill();
 wx.save();body();wx.clip();
 /* soft subsurface scattering band hugging the wave curve */
 wx.beginPath();wx.moveTo(X[0],Y[0]);
 for(i=0;i<NC;i++){var mx1=(X[i]+X[i+1])*.5,my1=(Y[i]+Y[i+1])*.5;wx.quadraticCurveTo(X[i],Y[i],mx1,my1)}
 wx.lineTo(X[NC],Y[NC]);
 for(i=NC;i>=0;i--)wx.lineTo(X[i],Y[i]+28);
 wx.closePath();
 wx.fillStyle='rgba(249,248,246,.12)';wx.fill();
 /* upper water translucent light band */
 var lg=wx.createLinearGradient(0,y0+pyOff-30,0,y0+pyOff+200);
 lg.addColorStop(0,'rgba(249,248,246,.14)');lg.addColorStop(.5,'rgba(249,248,246,.04)');lg.addColorStop(1,'rgba(249,248,246,0)');
 wx.fillStyle=lg;wx.fillRect(0,y0+pyOff-100,W,320);
 /* underwater caustic light shafts */
 wx.fillStyle=AQUA;
 for(k=0;k<6;k++){
  var sway=Math.sin(t*.48+k*1.3)*22;
  var cxk=((k*0.21+t*.014)%1.25-.12)*W+pxOff*.65+sway;
  wx.globalAlpha=.045+.025*Math.sin(t*1.1+k*2.1);
  wx.beginPath();wx.moveTo(cxk,0);wx.lineTo(cxk+58,0);wx.lineTo(cxk-135,H);wx.lineTo(cxk-215,H);wx.closePath();wx.fill()
 }
 wx.globalAlpha=1;
 /* rising bubbles */
 for(i=0;i<bubbles.length;i++){
  var bb=bubbles[i];
  bb.vy+=(bb.buoy-bb.vy)*Math.min(1,dt*3.2);
  bb.vx*=Math.exp(-dt*3.5);
  bb.y-=bb.vy*dt;bb.x+=bb.vx*dt+Math.sin(t*bb.sp+bb.ph)*12*dt;
  var sf=surfaceAtX(bb.x);
  if(bb.vy>0&&bb.y<sf+2){
   if(sf>6&&Math.random()<.45){splash(bb.x,sf,1,95,0);disturb(bb.x,-.014,2.8)}
   if(bubbles.length>70){bubbles.splice(i,1);i--;continue}
   bubbles[i]=newBubble(false);continue
  }
  if(bb.y>H+80)continue;
  wx.globalAlpha=.48;wx.strokeStyle=ALAB;wx.lineWidth=1.1;wx.beginPath();wx.arc(bb.x,bb.y,bb.r,0,6.283);wx.stroke();
  wx.globalAlpha=.14;wx.fillStyle=AQUA;wx.fill();
  wx.globalAlpha=.75;wx.beginPath();wx.arc(bb.x-bb.r*.35,bb.y-bb.r*.35,Math.max(.5,bb.r*.22),0,6.283);wx.fill()
 }
 /* glass-wall refraction highlights on left & right edges */
 var glL=wx.createLinearGradient(0,0,18,0);glL.addColorStop(0,'rgba(249,248,246,.2)');glL.addColorStop(1,'rgba(249,248,246,0)');
 wx.fillStyle=glL;wx.fillRect(0,0,18,H);
 var glR=wx.createLinearGradient(W,0,W-18,0);glR.addColorStop(0,'rgba(249,248,246,.2)');glR.addColorStop(1,'rgba(249,248,246,0)');
 wx.fillStyle=glR;wx.fillRect(W-18,0,18,H);
 wx.globalAlpha=1;wx.restore();
 /* smooth luminous meniscus line (clean & silky, no jagged segments) */
 function line(){
  wx.beginPath();wx.moveTo(X[0],Y[0]);
  for(i=0;i<NC;i++){var mx=(X[i]+X[i+1])*.5,my=(Y[i]+Y[i+1])*.5;wx.quadraticCurveTo(X[i],Y[i],mx,my)}
  wx.lineTo(X[NC],Y[NC])
 }
 wx.lineJoin='round';wx.lineCap='round';
 line();wx.strokeStyle='rgba(249,248,246,.22)';wx.lineWidth=6;wx.stroke();
 line();wx.strokeStyle='rgba(249,248,246,.72)';wx.lineWidth=1.8;wx.stroke();
}
function drawDrops(dt){
 for(var i=drops.length-1;i>=0;i--){
  var d=drops[i];
  d.vy+=1250*dt;
  d.vx*=Math.exp(-dt*0.6);
  d.x+=d.vx*dt;d.y+=d.vy*dt;d.life-=dt*.45;
  var sf=surfaceAtX(d.x);
  if(d.life<=0||(d.vy>0&&d.y>sf+2)){
   if(d.vy>0&&d.life>0&&sf>0&&sf<H){
    disturb(d.x,-0.025*d.r,3.2,-0.35*d.r);
    if(Math.random()<0.35)plungeBubble(d.x,sf,0.35);
   }
   drops.splice(i,1);continue;
  }
  wx.globalAlpha=clamp(d.life*1.3,0,.9);
  wx.fillStyle=d.y<sf?SLATE:ALAB;wx.strokeStyle=ALAB;wx.lineWidth=0.9;
  wx.beginPath();
  var ang=Math.atan2(d.vy,d.vx),stretch=clamp(1+Math.hypot(d.vx,d.vy)*0.0018,1,2.1);
  wx.ellipse(d.x,d.y,d.r*stretch,d.r*0.85,ang,0,6.283);
  wx.fill();wx.stroke();
 }
 wx.globalAlpha=1
}

/* ---- scroll-driven pour stream into the glass ---- */
var pourFlow=0,pourX=0;
function drawPour(dt,t){
 pourFlow*=Math.exp(-dt*4.0);
 if(pourFlow<0.015)return;
 var f=clamp(pourFlow,0,1.25);
 pourX=W*0.5+Math.sin(t*1.1)*Math.min(34,W*0.05)-camX*0.28;
 var impactY=surfaceAtX(pourX);
 if(impactY<8)return;
 disturb(pourX,-0.045*f,4.0,-0.45*f);
 if(Math.random()<0.65*f)plungeBubble(pourX,impactY,f);
 if(Math.random()<0.42*f)splash(pourX,impactY,2,210+f*110,0);

 var segs=22,ptsL=[],ptsR=[];
 for(var s=0;s<=segs;s++){
  var p=s/segs,yy=-8+(impactY+14)*p;
  var halfW=(7+11*f)*(1-0.46*Math.sqrt(p))+Math.sin(p*14-t*22)*1.6*f;
  var sway=Math.sin(p*7-t*16)*3.2*f*p;
  ptsL.push([pourX+sway-halfW,yy]);
  ptsR.push([pourX+sway+halfW,yy]);
 }
 wx.save();
 wx.beginPath();
 wx.moveTo(ptsL[0][0],ptsL[0][1]);
 for(s=1;s<=segs;s++)wx.lineTo(ptsL[s][0],ptsL[s][1]);
 for(s=segs;s>=0;s--)wx.lineTo(ptsR[s][0],ptsR[s][1]);
 wx.closePath();
 var pg=wx.createLinearGradient(0,0,0,impactY);
 pg.addColorStop(0,'rgba(249,248,246,'+(0.52*f)+')');
 pg.addColorStop(.7,'rgba(58,113,152,'+(0.72*f)+')');
 pg.addColorStop(1,'rgba(249,248,246,'+(0.85*f)+')');
 wx.fillStyle=pg;wx.fill();
 wx.strokeStyle='rgba(249,248,246,'+(0.68*f)+')';wx.lineWidth=1.4;wx.stroke();
 wx.beginPath();
 for(s=0;s<=segs;s++){
  var sx=(ptsL[s][0]*0.65+ptsR[s][0]*0.35),sy=ptsL[s][1];
  s?wx.lineTo(sx,sy):wx.moveTo(sx,sy);
 }
 wx.strokeStyle='rgba(249,248,246,'+(0.55*f)+')';wx.lineWidth=2.2;wx.stroke();
 wx.globalAlpha=0.75*f;wx.fillStyle=ALAB;
 wx.beginPath();wx.ellipse(pourX,impactY+2,14+14*f,4+3*f,0,0,6.283);wx.fill();
 wx.restore();
}

/* ---- scroll + 3D tilt loop ---- */
var tilt=document.getElementById('tilt'),nav=document.getElementById('nav'),cue=document.getElementById('cue');
var prevScrollY=window.scrollY||0;
function onScroll(){
 var sy=window.scrollY||0,dy=sy-prevScrollY;prevScrollY=sy;
 scrollSlosh=clamp(scrollSlosh+dy*0.25,-28,28);
 prog=clamp(sy/Math.max(1,H*.5),0,1);
 if(dy>0&&prog<0.98)pourFlow=clamp(pourFlow+dy*0.016,0,1.25);
 var e=prog<.5?2*prog*prog:1-Math.pow(-2*prog+2,2)/2;levelT=.12+.88*e;
 nav.classList.toggle('on',sy>H*.45);document.body.classList.toggle('nav-on',sy>H*.45);cue.style.opacity=prog>.04?0:1;
 tilt.style.opacity=clamp(1-(prog-.35)/.4,0,1);tilt.style.pointerEvents=prog>.8?'none':''
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',function(){resize();onScroll()});

var last=performance.now(),acc=0,T=0,rz=0;
var hcard=tilt.querySelector('.hcard');
function frame(now){
 var dt=Math.min(.04,(now-last)/1000);last=now;T+=dt;
 if(!document.hidden){
  acc+=dt;var n=0;while(acc>=SUB&&n<5){step();acc-=SUB;n++}if(n>=5)acc=0;
  var alpha=clamp(acc/SUB,0,1);
  drawWater(dt,T,alpha);drawPour(dt,T);drawDrops(dt);drawParts(dt,T);
  var floatRx=Math.sin(T*.95)*2.6+Math.cos(T*.43)*1.2;
  var floatRy=Math.cos(T*.78)*3.2+Math.sin(T*.37)*1.4;
  var floatRz=Math.sin(T*.62)*0.9;
  var floatBob=Math.sin(T*1.15)*7+Math.cos(T*.53)*3;
  var targetRx=floatRx+(M.on?trx:(gyro.on?gyro.rx:0));
  var targetRy=floatRy+(M.on?try_:(gyro.on?gyro.ry:0));
  var targetRz=floatRz+(M.on?try_*0.12:(gyro.on?gyro.ry*0.12:0));
  var smooth=1-Math.exp(-dt*7.5);
  rx+=(targetRx-rx)*smooth;ry+=(targetRy-ry)*smooth;rz+=(targetRz-rz)*smooth;
  tilt.style.transform='rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg) rotateZ('+rz.toFixed(2)+'deg) translateY('+(-prog*50+floatBob).toFixed(1)+'px) scale('+(1-prog*.06).toFixed(3)+')';
  if(hcard){
   hcard.style.setProperty('--sx',(50+ry*2.4).toFixed(1)+'%');
   hcard.style.setProperty('--sy',(38-rx*2.4).toFixed(1)+'%')
  }
 }
 requestAnimationFrame(frame)
}
resize();onScroll();level=levelT;
setTimeout(function(){disturb(W*.5,-0.25,7,-1.5)},500);
requestAnimationFrame(frame);
})();
