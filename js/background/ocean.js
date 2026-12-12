/* ===== OCEAN BACKGROUND: shallow-water physics, Gerstner swells, foam, bubbles, 3D particles, cursor fluid & ripples =====
   Three blues only for the water. Scroll progress of the first frame drives the water level. */
(function(){
'use strict';
var NAVY='#0E3854',SLATE='#3A7198',AQUA='#F9F8F6',ALAB='#F9F8F6';
/* WATER USES THREE BLUES ONLY: light tint, mid tint and full Steel Slate Blue (#3A7198). */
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

/* ---- 1D shallow-water + capillary dispersion + sub-frame interpolation ---- */
var NC=200,G=1650,SUB=1/120;
var h=new Float32Array(NC),hPrev=new Float32Array(NC),u=new Float32Array(NC+1),F=new Float32Array(NC+1);
for(var i=0;i<NC;i++){h[i]=1;hPrev[i]=1}
var scrollSlosh=0;
function step(){
 var i;
 for(i=0;i<NC;i++)hPrev[i]=h[i];
 for(i=1;i<NC;i++){
  var lap=0;
  if(i>1&&i<NC-1)lap=(h[i+1]-2*h[i]+h[i-1])-(h[i]-2*h[i-1]+(i>1?h[i-2]:h[i-1]));
  u[i]-=(G*(h[i]-h[i-1])-20*lap-scrollSlosh)*SUB;
  u[i]*=0.9991
 }
 scrollSlosh*=0.92;
 u[0]=0;u[NC]=0;
 for(i=0;i<=NC;i++){F[i]=(i===0||i===NC)?0:u[i]*(u[i]>0?h[i-1]:h[i])}
 for(i=0;i<NC;i++){h[i]-=SUB*(F[i+1]-F[i])}
 for(i=1;i<NC-1;i++){h[i]+=0.008*(h[i-1]-2*h[i]+h[i+1]);h[i]+=(1-h[i])*0.0007}
}
function disturb(xp,amp,wid){
 var c=xp/Math.max(1,W)*NC,k=wid||3.5;
 for(var i=Math.max(0,Math.floor(c-k*3));i<Math.min(NC,Math.ceil(c+k*3));i++){
  var d=i-c;h[i]+=amp*Math.exp(-d*d/(k*k))}
}

/* Coherent Gerstner ocean swells (smooth, rolling crests without high-frequency noise) */
var SW=[
 {A:20,L:880,w:.88,Q:.68,d:1},
 {A:12,L:540,w:1.22,Q:.64,d:-1},
 {A:6.5,L:320,w:1.68,Q:.58,d:1},
 {A:2.6,L:185,w:2.25,Q:.46,d:-1}
];
var SURF_PX=88,level=0.12,levelT=0.12,levelVel=0,y0=H,prog=0;
var surfCol=new Float32Array(NC+1);
function surfaceAtX(xp){var c=clamp(xp/Math.max(1,W)*NC,0,NC);return surfCol[Math.round(c)]||y0}

var bubbles=[],drops=[];
function newBubble(first){return{x:Math.random()*Math.max(320,W),y:first?y0+Math.random()*(H-y0):H+Math.random()*60,vx:0,r:1+Math.random()*3,vy:30+Math.random()*60,buoy:30+Math.random()*60,ph:Math.random()*6.28,sp:1+Math.random()*2}}
for(var b=0;b<75;b++)bubbles.push(newBubble(true));
function plungeBubble(xp,yp,flow){
 if(bubbles.length<130)bubbles.push({x:xp+(Math.random()-.5)*14,y:yp+4,vx:(Math.random()-.5)*90*flow,vy:-(120+Math.random()*160)*flow,buoy:45+Math.random()*75,r:1.2+Math.random()*3.2,ph:Math.random()*6.28,sp:2+Math.random()*2})
}
function splash(xp,yp,n,power){
 for(var k=0;k<n;k++){
  var a=-Math.PI/2+(Math.random()-.5)*1.5,v=(.35+Math.random())*power;
  if(drops.length<150)drops.push({x:xp,y:yp,vx:Math.cos(a)*v*.6,vy:Math.sin(a)*v,r:1.2+Math.random()*2.4,life:1})}
}

/* ---- pointer, touch & gyroscope 3D motion ---- */
var M={x:-999,y:-999,px:-999,py:-999,t:0,ring:0,on:false};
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

function fIdx(x,y){return clamp(x,0,FW-1)+clamp(y,0,FH-1)*FW}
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
 /* vorticity confinement for swirling liquid eddies */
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
 /* divergence-free pressure projection */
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
   var id=i+j*FW,v=clamp(fdye[id],0,1),p=id*4;
   if(v>0.01)has=true;
   if(uw){d[p]=140;d[p+1]=238;d[p+2]=248;d[p+3]=(v*115)|0}
   else{d[p]=38;d[p+1]=154;d[p+2]=184;d[p+3]=(v*95)|0}
  }
 }
 if(!has)return;
 fCtx.putImageData(fImg,0,0);
 px.save();px.imageSmoothingEnabled=true;px.imageSmoothingQuality='high';
 px.drawImage(fCan,0,0,W,H);px.restore();
}

function handleMove(cx,cy){
 var now=performance.now(),dt=Math.max(8,now-M.t);
 var dx=cx-(M.px<-900?cx:M.px),dy=cy-(M.py<-900?cy:M.py);
 var sp=Math.hypot(dx,dy)/dt*1000;
 M.x=cx;M.y=cy;M.px=cx;M.py=cy;M.t=now;M.on=true;
 splatFluid(cx,cy,dx*0.32,dy*0.32,clamp(sp*0.00055,0.08,0.55));
 var near=Math.abs(cy-y0)<160,dirX=dx>=0?1:-1;
 var amp=clamp(sp*0.00028,0,.22)*(near?1.15:.65);
 /* bow-wave wake: crest pushed ahead, trough carved behind */
 disturb(cx+dirX*18,amp*.55,3.2);
 disturb(cx-dirX*12,-amp,3.8);
 u[clamp(Math.round(cx/Math.max(1,W)*NC),1,NC-1)]+=clamp(dx*0.0065,-1.8,1.8);
 if(near&&sp>360&&Math.random()<.55)splash(cx,surfaceAtX(cx),3,290);
 if(now-M.ring>95&&Math.hypot(dx,dy)>5){M.ring=now;addRing(cx,cy,120+Math.min(sp*.06,105))}
 try_=(cx/Math.max(1,W)-.5)*18;trx=-(cy/Math.max(1,H)-.5)*14;
}
function handleTap(cx,cy){
 M.x=cx;M.y=cy;M.px=cx;M.py=cy;M.on=true;
 for(var a=0;a<6;a++){var ang=a*1.047;splatFluid(cx+Math.cos(ang)*14,cy+Math.sin(ang)*14,Math.cos(ang)*5,Math.sin(ang)*5,0.45)}
 disturb(cx,-.52,4.2);splash(cx,surfaceAtX(cx),9,420);
 addRing(cx,cy,300,0);addRing(cx,cy,300,110);addRing(cx,cy,300,220);
 try_=(cx/Math.max(1,W)-.5)*14;trx=-(cy/Math.max(1,H)-.5)*10;
}

window.addEventListener('pointermove',function(e){if(e.pointerType!=='touch')handleMove(e.clientX,e.clientY)},{passive:true});
window.addEventListener('pointerdown',function(e){if(e.pointerType!=='touch')handleTap(e.clientX,e.clientY);askGyro()},{passive:true});
window.addEventListener('touchstart',function(e){if(e.touches.length){var tc=e.touches[0];M.px=tc.clientX;M.py=tc.clientY;M.t=performance.now();handleTap(tc.clientX,tc.clientY)}askGyro()},{passive:true});
window.addEventListener('touchmove',function(e){if(e.touches.length){var tc=e.touches[0];handleMove(tc.clientX,tc.clientY)}},{passive:true});
window.addEventListener('touchend',function(){M.px=-999;M.py=-999;M.on=false},{passive:true});
document.addEventListener('pointerleave',function(){M.x=-999;M.y=-999;M.on=false});

var gyroAsked=false;
function bindGyro(){
 window.addEventListener('deviceorientation',function(e){
  if(e.beta===null||e.gamma===null)return;
  if(gyro.b0===null){gyro.b0=e.beta;gyro.g0=e.gamma}
  /* slowly adapt neutral holding angle so any posture works smoothly */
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
  var uw=sy>y0,col=uw?(p.ci===1?SLATE:ALAB):(p.ci===1?SLATE:NAVY);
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
  px.strokeStyle=g2.y>y0?ALAB:SLATE;px.lineWidth=1.6;
  px.globalAlpha=life*.7;px.beginPath();px.arc(g2.x,g2.y,g2.r,0,6.283);px.stroke();
  px.globalAlpha=life*.4;px.beginPath();px.arc(g2.x,g2.y,g2.r*.62,0,6.283);px.stroke();
  px.globalAlpha=life*.22;px.beginPath();px.arc(g2.x,g2.y,g2.r*.34,0,6.283);px.stroke()
 }
 px.globalAlpha=1;
}

/* ---- 3D-layered water render: Gerstner swells + subsurface glow + caustics + foam ---- */
var WXo=0,WYo=0,WJo=1;
function wave(x,t,sc,p0){
 var dx=0,dy=0,J=1,k,s,c,kk,ph,w;
 for(k=0;k<SW.length;k++){
  w=SW[k];kk=6.2832/w.L;ph=kk*x-w.d*w.w*t+p0+k*1.7;s=Math.sin(ph);c=Math.cos(ph);
  dy-=w.A*sc*s;dx+=w.d*w.Q*w.A*sc*c;J-=w.Q*kk*w.A*sc*s
 }
 WXo=x+dx;WYo=dy;WJo=J
}
var BACK=[
 {off:-40,sc:.6,a:.22,p0:3.5,sp:.92,z:.54,col:'rgba(58,113,152,'},   /* lightest shade */
 {off:-18,sc:.84,a:.46,p0:5.1,sp:1.18,z:.78,col:'rgba(58,113,152,'}   /* middle shade */
];
var FJ=new Float32Array(NC+1),foam=new Float32Array(NC+1),nextGust=1.4;
function drawWater(dt,t,alpha){
 /* spring-damped liquid level surge */
 levelVel+=(levelT-level)*42*dt;
 levelVel*=Math.exp(-dt*6.5);
 level+=levelVel*dt;
 y0=H-level*(H+110);
 /* ambient live broad swells so the surface stays fluid without noise */
 if(t>nextGust){nextGust=t+2.2+Math.random()*2.0;disturb(Math.random()*W,(Math.random()-.5)*.11,10+Math.random()*6)}
 wx.clearRect(0,0,W,H);
 var i,k,x0,X=new Float32Array(NC+1),Y=new Float32Array(NC+1);
 var wScale=clamp(W/900,.68,1.15);
 /* dynamic wind-gust modulation so swells breathe & surge organically */
 var breath=wScale*(1+.24*Math.sin(t*.31)+.14*Math.sin(t*.73+1.3));
 var pxOff=-camX*0.22,pyOff=-camY*0.14;
 for(i=0;i<=NC;i++){
  x0=i/NC*W;wave(x0+pxOff,t,breath,0);
  var idx=Math.min(i,NC-1),hv=lerp(hPrev[idx],h[idx],alpha);
  var yy=y0+pyOff-(hv-1)*SURF_PX+WYo;
  /* capillary meniscus clinging to left/right glass walls */
  var edge=Math.min(i,NC-i);
  if(edge<6)yy-=5.5*Math.exp(-edge*0.65);
  surfCol[i]=yy;FJ[i]=WJo;X[i]=WXo-pxOff;Y[i]=yy
 }
 if(y0>H+60)return;
 /* 3D depth-projected distant swells */
 for(k=0;k<BACK.length;k++){
  var L=BACK[k],yBase=y0+L.off+pyOff*L.z;if(yBase>H+40)continue;
  var xShift=pxOff*L.z;
  wx.beginPath();wx.moveTo(-10,H+10);
  for(i=0;i<=NC;i+=2){wave(i/NC*W+xShift,t*L.sp,L.sc*breath,L.p0);wx.lineTo(WXo-xShift,yBase+WYo)}
  wx.lineTo(W+10,H+10);wx.closePath();wx.fillStyle=L.col+L.a+')';wx.fill();
  wx.strokeStyle='rgba(249,248,246,'+(L.a*.9)+')';wx.lineWidth=1.3;wx.stroke()
 }
 /* realistic multi-band oceanic gradient: sunlit turquoise crest -> cerulean -> deep dark navy */
 var gTop=clamp(y0+pyOff-24,-H*0.12,H-140);
 var g=wx.createLinearGradient(0,gTop,0,H);
 g.addColorStop(0,'rgba(58,113,152,.97)');g.addColorStop(1,'rgba(58,113,152,.97)');
 function body(){
  wx.beginPath();wx.moveTo(-10,H+10);wx.lineTo(X[0]-10,Y[0]);
  for(i=0;i<NC;i++){var mx=(X[i]+X[i+1])*.5,my=(Y[i]+Y[i+1])*.5;wx.quadraticCurveTo(X[i],Y[i],mx,my)}
  wx.lineTo(X[NC],Y[NC]);wx.lineTo(W+10,Y[NC]);wx.lineTo(W+10,H+10);wx.closePath()
 }
 wx.fillStyle=g;body();wx.fill();
 wx.save();body();wx.clip();
 /* subsurface scattering glow hugging the wave contour */
 wx.beginPath();
 for(i=0;i<=NC;i++){i?wx.lineTo(X[i],Y[i]):wx.moveTo(X[i],Y[i])}
 for(i=NC;i>=0;i--)wx.lineTo(X[i],Y[i]+34);
 wx.closePath();
 wx.fillStyle='rgba(249,248,246,.10)';wx.fill();
 /* upper water translucent light band */
 var lg=wx.createLinearGradient(0,y0+pyOff-30,0,y0+pyOff+210);
 lg.addColorStop(0,'rgba(249,248,246,.16)');lg.addColorStop(.45,'rgba(249,248,246,.05)');lg.addColorStop(1,'rgba(249,248,246,0)');
 wx.fillStyle=lg;wx.fillRect(0,y0+pyOff-100,W,340);
 /* underwater caustic light shafts with 3D parallax & wave shimmer */
 wx.fillStyle=AQUA;
 for(k=0;k<6;k++){
  var sway=Math.sin(t*.48+k*1.3)*22;
  var cxk=((k*0.21+t*.014)%1.25-.12)*W+pxOff*.65+sway;
  wx.globalAlpha=.045+.025*Math.sin(t*1.1+k*2.1);
  wx.beginPath();wx.moveTo(cxk,0);wx.lineTo(cxk+58,0);wx.lineTo(cxk-135,H);wx.lineTo(cxk-215,H);wx.closePath();wx.fill()
 }
 wx.globalAlpha=1;
 /* bubbles (with buoyant recovery for plunge-injected bubbles) */
 for(i=0;i<bubbles.length;i++){
  var bb=bubbles[i];
  bb.vy+=(bb.buoy-bb.vy)*Math.min(1,dt*3.2);
  bb.vx*=Math.exp(-dt*3.5);
  bb.y-=bb.vy*dt;bb.x+=bb.vx*dt+Math.sin(t*bb.sp+bb.ph)*12*dt;
  var sf=surfaceAtX(bb.x);
  if(bb.vy>0&&bb.y<sf+2){if(sf>6&&Math.random()<.6){splash(bb.x,sf,2,120);disturb(bb.x,-.012,2)}if(bubbles.length>75){bubbles.splice(i,1);i--;continue}bubbles[i]=newBubble(false);continue}
  if(bb.y>H+80)continue;
  wx.globalAlpha=.55;wx.strokeStyle=ALAB;wx.lineWidth=1.2;wx.beginPath();wx.arc(bb.x,bb.y,bb.r,0,6.283);wx.stroke();
  wx.globalAlpha=.14;wx.fillStyle=AQUA;wx.fill();
  wx.globalAlpha=.85;wx.beginPath();wx.arc(bb.x-bb.r*.35,bb.y-bb.r*.35,Math.max(.5,bb.r*.22),0,6.283);wx.fill()
 }
 /* glass-wall refraction highlights on left & right edges */
 var glL=wx.createLinearGradient(0,0,18,0);glL.addColorStop(0,'rgba(249,248,246,.22)');glL.addColorStop(1,'rgba(249,248,246,0)');
 wx.fillStyle=glL;wx.fillRect(0,0,18,H);
 var glR=wx.createLinearGradient(W,0,W-18,0);glR.addColorStop(0,'rgba(249,248,246,.22)');glR.addColorStop(1,'rgba(249,248,246,0)');
 wx.fillStyle=glR;wx.fillRect(W-18,0,18,H);
 wx.globalAlpha=1;wx.restore();
 /* fast luminous Fresnel meniscus + sunlit specular glints */
 function line(){
  wx.beginPath();wx.moveTo(X[0],Y[0]);
  for(i=0;i<NC;i++){var mx=(X[i]+X[i+1])*.5,my=(Y[i]+Y[i+1])*.5;wx.quadraticCurveTo(X[i],Y[i],mx,my)}
  wx.lineTo(X[NC],Y[NC])
 }
 wx.lineJoin='round';wx.lineCap='round';
 line();wx.strokeStyle='rgba(249,248,246,.22)';wx.lineWidth=14;wx.stroke();
 line();wx.strokeStyle='rgba(249,248,246,.42)';wx.lineWidth=5.5;wx.stroke();
 line();wx.strokeStyle=ALAB;wx.lineWidth=2.2;wx.stroke();
 /* sunlit specular highlights on upward-facing wave slopes */
 wx.strokeStyle='rgba(249,248,246,.85)';wx.lineWidth=2.6;
 for(i=1;i<=NC;i++){
  var dxS=X[i]-X[i-1],dyS=Y[i]-Y[i-1];
  if(dxS>0.5&&dyS/dxS<-0.14){
   wx.globalAlpha=clamp((-dyS/dxS-.14)*2.2,0,.75);
   wx.beginPath();wx.moveTo(X[i-1],Y[i-1]);wx.lineTo(X[i],Y[i]);wx.stroke()
  }
 }
 /* persistent breaking crest foam that builds on steep crests and dissolves smoothly */
 wx.strokeStyle=ALAB;wx.fillStyle=ALAB;
 var decay=Math.exp(-dt*1.35);
 for(i=1;i<=NC;i++){
  var steep=clamp((0.77-FJ[i])*3.4,0,1);
  foam[i]=Math.min(1,Math.max(foam[i]*decay,steep));
  var f=foam[i];if(f<.07)continue;
  wx.globalAlpha=f*.78;wx.lineWidth=2+f*5.5;wx.beginPath();wx.moveTo(X[i-1],Y[i-1]+1);wx.lineTo(X[i],Y[i]+1);wx.stroke();
  wx.globalAlpha=f*.55;wx.beginPath();wx.arc(X[i]+Math.sin(t*5+i)*4,Y[i]+2+f*5,.9+f*2.2,0,6.283);wx.fill();
  if(steep>.84&&Math.random()<.016&&Y[i]>0)splash(X[i],Y[i],1,175)
 }
 wx.globalAlpha=1;
}
function drawDrops(dt){
 for(var i=drops.length-1;i>=0;i--){
  var d=drops[i];d.vy+=1100*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.life-=dt*.35;
  var sf=surfaceAtX(d.x);
  if(d.life<=0||(d.vy>0&&d.y>sf+2)){if(d.vy>0&&d.life>0&&sf>0&&sf<H)disturb(d.x,-.01*d.r,2);drops.splice(i,1);continue}
  wx.globalAlpha=clamp(d.life*1.4,0,.95);wx.fillStyle=d.y<y0?SLATE:ALAB;wx.strokeStyle=ALAB;wx.lineWidth=1;
  wx.beginPath();wx.arc(d.x,d.y,d.r,0,6.283);wx.fill();wx.stroke()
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
 /* physics plunge crater, outward wave push, aeration bubbles & spray */
 disturb(pourX,-0.026*f,3.2);
 var ci=clamp(Math.round(pourX/Math.max(1,W)*NC),3,NC-3);
 u[ci-2]-=0.14*f;u[ci+2]+=0.14*f;
 if(Math.random()<0.65*f)plungeBubble(pourX,impactY,f);
 if(Math.random()<0.42*f)splash(pourX,impactY,2,230+f*130);

 var segs=22,ptsL=[],ptsR=[];
 for(var s=0;s<=segs;s++){
  var p=s/segs,yy=-8+(impactY+14)*p;
  /* gravity narrows the stream while surface-tension ripples undulate along it */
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
 /* bright Fresnel edges & internal specular ribbon */
 wx.strokeStyle='rgba(249,248,246,'+(0.68*f)+')';wx.lineWidth=1.4;wx.stroke();
 wx.beginPath();
 for(s=0;s<=segs;s++){
  var sx=(ptsL[s][0]*0.65+ptsR[s][0]*0.35),sy=ptsL[s][1];
  s?wx.lineTo(sx,sy):wx.moveTo(sx,sy);
 }
 wx.strokeStyle='rgba(249,248,246,'+(0.55*f)+')';wx.lineWidth=2.2;wx.stroke();
 /* turbulent foam collar at impact */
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
 nav.classList.toggle('on',sy>H*.45);cue.style.opacity=prog>.04?0:1;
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
  /* buoyant floating motion + interactive pointer/gyro 3D tilt */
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
setTimeout(function(){disturb(W*.5,-.25,6)},500);
requestAnimationFrame(frame);
})();
