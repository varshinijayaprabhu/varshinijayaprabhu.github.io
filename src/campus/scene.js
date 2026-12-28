// The Anywhere Door journey: out of the black hole, over Whitefield with bamboo copters, from campus to campus, and home again.
// Every campus is a scene of its own; an open door shows the next one live, and the view simply walks through it.
import * as T from 'three';
import {tempo} from '../world/narrate';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {canvasTex,makeGuide} from '../world/character';
import {makeKit} from '../world/kit';
import {makePace} from '../planet/pace';
import {makeCmrit} from './cmrit';
import {DOOR,makeCopter,makeDoor,makeEnvelope} from './gadgets';
import {makeHome} from './home';
import {makeKrupanidhi} from './krupanidhi';
import {makeTunnel} from './tunnel';
import {makeUjjval} from './ujjval';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,soft=v=>{const t=clamp(v);return t*t*(3-2*t)};
const glide=(o,V,key,to,time,dt)=>{const w=2/time,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),c=o[key]-to,q=((V[key]||0)+w*c)*dt;V[key]=((V[key]||0)-w*q)*e;o[key]=to+(c+q)*e};
const NAMES=['ujjval','krupanidhi','cmrit','home'];
export async function createCampus(host){
 await Promise.all(['700 40px Poppins','600 40px Poppins'].map(f=>document.fonts.load(f)));
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=Math.min(innerWidth,innerHeight)<600;
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,small?1.4:1.5));ren.toneMapping=T.NeutralToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;host.append(ren.domElement);
 const pm=new T.PMREMGenerator(ren),room=new RoomEnvironment(),env=pm.fromScene(room,.04).texture;room.dispose();pm.dispose();
 const cam=new T.PerspectiveCamera(40,1,.08,1500),cam2=cam.clone(),guide=makeGuide(),G=guide.S,gp=guide.root.position,opts={small,still};guide.root.traverse(o=>{o.castShadow=false});
 // what is seen through an open door
 const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:small?2:4}),U={m:{value:rt.texture},size:{value:new T.Vector2()},o:{value:1}},view=new T.ShaderMaterial({uniforms:U,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D m;uniform vec2 size;void main(){gl_FragColor=texture2D(m,gl_FragCoord.xy/size);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
 const tunnel=makeTunnel(env,opts);
 const spot=canvasTex(128,128,c=>{const r=c.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(20,12,8,.55)');r.addColorStop(.6,'rgba(20,12,8,.25)');r.addColorStop(1,'rgba(20,12,8,0)');c.fillStyle=r;c.fillRect(0,0,128,128)});
 // the last door only shows warm light: where the visitor goes is up to them
 const light=new T.MeshBasicMaterial({fog:false,toneMapped:false,map:canvasTex(128,256,(c,W,H)=>{const r=c.createRadialGradient(W/2,H*.55,0,W/2,H*.55,H*.6);r.addColorStop(0,'#fffdf2');r.addColorStop(.5,'#ffeeb4');r.addColorStop(1,'#ffc766');c.fillStyle=r;c.fillRect(0,0,W,H)})});
 // one campus at a time, with a breath in between, so the picture on screen never stands still for long
 const places=[];for(const build of[makeUjjval,makeKrupanidhi,makeCmrit,makeHome]){await new Promise(r=>setTimeout(r,50));places.push((make=>{const s=new T.Scene(),g=new T.Group(),k=makeKit(g,0);s.add(g);s.environment=env;s.environmentIntensity=.42;const P=make(k,s,opts);if(P.door){const[x,z]=P.door;P.shots.door=[[x+1,2.5,z+10.4],[x-.5,2.2,z],[x-.5,3,z+15.6],[x-.85,2.7,z]]}const{at,area,mid}=P.sun,sun=new T.DirectionalLight('#fff0d6',2.7);
  sun.position.set(at[0]+mid[0],at[1],at[2]+mid[2]);sun.target.position.set(...mid);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?2048:4096);Object.assign(sun.shadow.camera,{left:-area,right:area,top:area,bottom:-area,near:1,far:200});sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true;s.add(sun,sun.target,new T.HemisphereLight(...P.hemi));
  const blob=k.panel(g,1.7,1.3,new T.MeshBasicMaterial({map:spot,transparent:true,depthWrite:false}),0,0,0);blob.rotation.x=-1.571;blob.renderOrder=2;
  const door=P.door?makeDoor(k,g,P.glow?light:view):null;if(door){door.o.position.set(P.door[0],0,P.door[1]);door.show(0,0,0,true)}
  return{...P,scene:s,g,k,blob,doorway:door,cards:new Map()}})(build))}
 // certificates and results that pop up beside her
 const card=(p,name,x,y,z,make,tall=[.1,4.05])=>{const o=p.k.group(x,y,z);make(o);o.scale.setScalar(.001);p.cards.set(name,{o,want:0,v:0,wide:[x,y,z],tall})};
 const plate=(p,o,w,h,text,sub)=>{p.k.box(o,w+.16,h+.16,.09,'#d9a441',0,0,-.02,.05);p.k.draw(o,w,h,0,0,.04,(c,W,H)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#33206e';let f=H*.3;c.font=`700 ${f}px Poppins`;f*=Math.min(1,W*.88/c.measureText(text).width);c.font=`700 ${f}px Poppins`;c.fillText(text,W/2,H*.36);c.fillStyle='#6b4a16';f=H*.2;c.font=`600 ${f}px Poppins`;f*=Math.min(1,W*.88/c.measureText(sub).width);c.font=`600 ${f}px Poppins`;c.fillText(sub,W/2,H*.72)})};
 const[UJ,KR,CM,HM]=places,letter=makeEnvelope(HM.k,HM.g);let give=0,given=0;letter.visible=false;
 card(UJ,'school',7.8,2.15,11.4,o=>plate(UJ,o,2.5,1.05,'School','Completed in 2019'),[.1,4.95]);card(UJ,'pu',10.55,2.15,11,o=>plate(UJ,o,2.5,1.05,'Pre-university','Completed in 2021'),[.1,3.65]);
 card(KR,'bca',27.8,2.3,-4.9,o=>plate(KR,o,2.8,1.26,'BCA · CGPA 9.16','2021 to 2024'));
 card(KR,'decon',22.8,2.75,-13,o=>KR.k.frame('/KRUPADECON.jpeg',0,0,0,{w:3,h:2.3,p:o}));card(KR,'cloud',22.3,2.5,-13,o=>KR.k.frame('/CC.jpeg',0,0,0,{w:2.4,h:2.3,p:o}),[-.95,4.05]);card(KR,'team',24.3,2.5,-12.8,o=>KR.k.frame('/TP.jpeg',0,0,0,{w:2.4,h:2.3,p:o}),[.95,4.05]);
 card(CM,'mca',-6.4,2.3,26.8,o=>plate(CM,o,3,1.35,'MCA · CGPA 9.36','2024 to 2026'));card(CM,'stack',15.9,2.7,1.2,o=>CM.k.frame('/STACKATHON.jpeg',0,0,0,{w:3,h:2.3,p:o}));
 // bamboo copters: hers sits on her head, yours turns just above your eyes
 const kit=makeKit(new T.Group(),0),hers=makeCopter(kit,guide.head),yours=makeCopter(kit,cam);hers.o.position.set(0,.45,-.02);hers.o.scale.setScalar(1.12);hers.o.visible=false;yours.o.scale.setScalar(1.25);yours.o.visible=false;yours.o.traverse(o=>{if(o.isMesh){o.castShadow=false}});
 const air=new T.CatmullRomCurve3(UJ.air.map(a=>new T.Vector3(...a)),false,'centripetal'),F={u:0},FV={};let goal=0,flown=null,wear=0;
 let leaving=false,left=null,cur=-1,gcur=-1,shot=null,way=[],arrived=null,pace=3.6,yaw=.2,want=.2,open=0,opening=0,grow=0,rising=0,opened=null,passing=false,passed=null,held=false,dead=false,raf=0,last=0,clock=0,up=null,snap=true,flying=false,bank=0;
 const mouse={x:0,y:0},eye=new T.Vector3(0,1.9,6.4),look=new T.Vector3(),EV={},LV={},wE=new T.Vector3(),wL=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),d=new T.Vector3(),hd=new T.Vector3(),turn=new T.Quaternion();
 const size=()=>{ren.setSize(innerWidth,innerHeight);const r=ren.getPixelRatio(),W=Math.floor(innerWidth*r),H=Math.floor(innerHeight*r);rt.setSize(W,H);U.size.value.set(W,H);cam.aspect=innerWidth/innerHeight;up=null;cam.updateProjectionMatrix()};size();const move=e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1};addEventListener('resize',size);addEventListener('pointermove',move);
 const put=i=>{gcur=i;(i<0?tunnel.scene:places[i].scene).add(guide.root)};put(-1);
 const between=i=>d.set(places[i+1].arrive[0]-places[i].door[0],0,places[i+1].arrive[1]-places[i].door[1]);
 function step(dt,draw=true){const D=held?0:dt;clock+=D;const t=clock,por=innerWidth<innerHeight,narrow=por?Math.max(1,.5/cam.aspect):Math.max(1,1.6/cam.aspect),here=places[cur];
  let going=false,free=false;
  if(cur<0){// drifting inside the black hole
   free=true;gp.set((por?-.75:-1.15)+(still?0:Math.sin(t*.5)*.08),(por?.95:.3)+(still?0:Math.sin(t*.8)*.1),0);guide.root.rotation.set(still?0:Math.sin(t*.6)*.05,.32,still?0:Math.sin(t*.45)*.07);G.walk=.1;G.phase=still?0:t*1.1;wE.set(por?.1:.5,por?2.3:1.95,por?9.4:6.6);wL.set(por?.1:.5,por?2.1:1.7,0)}
  else if(flying){// flying over the city and down to the school
   free=true;if(D)glide(F,FV,'u',goal,goal<.99?6.4:3.8,D);if(still)F.u=Math.max(F.u,goal);const u=clamp(F.u);air.getPointAt(u,v);air.getTangentAt(Math.min(.999,u),w);const spd=clamp(Math.abs(FV.u||0)*14),down=soft((u-.86)/.13);gp.copy(v);if(!still)gp.y+=Math.sin(t*1.7)*.16*(1-down);let dir=Math.atan2(w.x,w.z);if(dir<0)dir+=6.2832;yaw=mix(dir-1.95,.2,down);guide.root.quaternion.setFromAxisAngle(hd.set(Math.cos(dir),0,-Math.sin(dir)),(.1+.34*spd)*(1-down)).multiply(turn.setFromAxisAngle(cam.up,yaw));G.walk=.16*(1-down);G.phase+=D*2.4;
   const back=por?8.6:6.4,A=here.shots.front,o=por?2:0;const sd=Math.sin(dir),cd=Math.cos(dir),e1=por?.5:2.1,e2=por?0:1.4;wE.set(gp.x-sd*back-cd*e1,gp.y+2.5,gp.z-cd*back+sd*e1);wL.set(gp.x+sd*9-cd*e2,gp.y-.7,gp.z+cd*9+sd*e2);const n=soft((u-.8)/.17);wE.lerp(v.fromArray(A[o]),n);wL.lerp(v.fromArray(A[o+1]),n);
   if(goal>=.99&&F.u>=1){flying=false;gp.y=0;gp.set(here.stops.front.at[0],0,here.stops.front.at[1]);guide.root.rotation.set(0,yaw,0);const f=flown;flown=null;f?.()}}
  else{
   if(way.length){const[x,z]=way[0],dx=x-gp.x,dz=z-gp.z,L=Math.hypot(dx,dz),m=still?L:Math.min(L,D*pace);going=true;if(L>.02){gp.x+=dx/L*m;gp.z+=dz/L*m;want=Math.atan2(dx,dz);G.phase+=m*2.35}if(L-m<=.02){way.shift();if(!way.length){want=G.after??.2;const f=arrived;arrived=null;f?.()}}}
   // at home she always turns to the visitor when she stands still
   if(!way.length&&here===HM&&!leaving)want=Math.atan2(eye.x-gp.x,eye.z-gp.z)*.85;
   yaw+=Math.atan2(Math.sin(want-yaw),Math.cos(want-yaw))*(still?1:Math.min(1,D*7));guide.root.rotation.set(0,yaw,0);gp.y=0;G.walk+=((going?1:0)-G.walk)*Math.min(1,D*8);
   // she steps through the open door into the next campus
   if(passing&&gcur===cur&&gp.z<here.door[1]){between(cur);gp.add(d);const q=places[cur+1].stops.front;way=[[places[cur+1].arrive[0],places[cur+1].arrive[1]-6],...(q.via||[]),q.at];put(cur+1)}
   const S=here.shots[shot],o=por?2:0;
   if(passing){const D0=here.door;if(gcur===cur)v.copy(gp);else v.copy(gp).sub(between(cur));const z=Math.max(v.z+(por?7:5.6),D0[1]-3);wE.set(D0[0],por?2.3:2.15,Math.min(z,eye.z+.5));wL.set(D0[0],por?2.2:2.05,D0[1]-14)}
   else{wE.fromArray(S[o]);wL.fromArray(S[o+1]);if(going&&!still){let R=0,px=gp.x,pz=gp.z;for(const[x,z]of way){R+=Math.hypot(x-px,z-pz);px=x;pz=z}const m=soft(R/7),s=Math.sin(want),c=Math.cos(want);v.set(gp.x-s*(por?8.6:6.6)+c*(por?.4:-1.9),por?3.5:2.9,gp.z-c*(por?8.6:6.6)-s*(por?.4:-1.9));wE.lerp(v,m);v.set(gp.x+s*5,2.4,gp.z+c*5);wL.lerp(v,m)}}
  }
  if(leaving){const[x,z]=here.door;wE.set(x,por?2.2:2.1,z-2);wL.set(x,por?2.1:2,z-14)}
  if(!passing&&!leaving)wE.sub(wL).multiplyScalar(narrow).add(wL);
  const time=flying?mix(.3,1,soft((F.u-.78)/.14)):passing?1:leaving?2.6:going?1.15:1.5;if(snap||still){eye.copy(wE);look.copy(wL);for(const q of'xyz')EV[q]=LV[q]=0;snap=false}else if(D)for(const q of'xyz'){glide(eye,EV,q,wE[q],time,D);glide(look,LV,q,wL[q],time*.9,D)}
  // the view follows her through
  if(passing&&gcur>cur&&(still||eye.z<here.door[1]+.12)){between(cur);eye.add(d);look.add(d);grow=rising=open=opening=0;here.doorway.show(0,0,t,still);cur++;passing=false;shot='front';if(still){eye.fromArray(places[cur].shots.front[por?2:0]);snap=true}const f=passed;passed=null;f?.()}
  if(leaving&&(still||eye.z<here.door[1]+1.7)&&left){const f=left;left=null;f()}
  const P=places[cur],fov=por?56:40;cam.position.copy(eye);if(!still){const q=passing?.15:flying?1.4:1;cam.position.x+=(mouse.x*.3+Math.sin(t*.4)*.05)*q;cam.position.y+=(-mouse.y*.14+Math.sin(t*.6)*.04)*q}cam.lookAt(look);if(!still){const q=flying?clamp((EV.x||0)*-.006,-.09,.09):cur<0?Math.sin(t*.5)*.03:0;bank+=(q-bank)*Math.min(1,D*2);cam.rotateZ(bank)}
  if(cam.fov!==fov){cam.fov=fov;up=null}const un=Math.round(innerHeight*(por?.1:innerHeight<500?.15:.09));if(un!==up){up=un;cam.setViewOffset(innerWidth,innerHeight,0,un,innerWidth,innerHeight);cam.updateProjectionMatrix()}cam.updateMatrixWorld();
  if(!free)G.lx=mouse.x*.4;else G.lx=mouse.x*.3;G.ly=mouse.y*.25;guide.update(D,t,still);
  // copters
  wear=flying||cur<0?1:Math.max(0,wear-D*1.4);const wing=cur>=0&&wear>0;hers.o.visible=wing||cur<0&&tunnel.worn();hers.o.scale.setScalar(1.12*Math.max(.001,wear));hers.update(t,cur>=0&&wear>.9||tunnel.info().stage>=4,still);yours.o.visible=wing||cur<0&&tunnel.worn();{const hh=Math.tan(cam.fov*.00873)*2.2,sh=hh*2*(un/innerHeight);yours.foot.visible=false;yours.o.rotation.x=.16;yours.o.position.set(por?.1:.3,hh-sh-.49+(1-wear)*1.2,-2.2)}yours.update(t+.4,cur>=0||tunnel.info().stage>=4,still);
  if(cur<0){guide.root.updateMatrixWorld(true);hd.set(0,.45,-.02).applyMatrix4(guide.head.matrixWorld);tunnel.scene.add(cam);tunnel.update(t,D,{head:hd,cam,por})}
  else{P.scene.add(cam);P.sky.position.copy(cam.position);P.update(t,still,D);
   // the envelope appears in front of her, then flies over to the visitor
   if(P===HM){given=still?give:clamp(given+Math.sign(give-given)*Math.min(Math.abs(give-given),D*(give===2?1.1:1.7)),0,2);const a=soft(given),b=soft(given-1);letter.visible=given>.01&&given<1.99;v.set(gp.x-.78,1.62+(still?0:Math.sin(t*1.8)*.05),gp.z+.3);w.set(0,-.42,-1.1).applyMatrix4(cam.matrixWorld);letter.position.lerpVectors(v,w,b);letter.position.y+=Math.sin(b*3.14)*.35;letter.scale.setScalar(Math.max(.001,a*mix(.85,.32,b)));letter.rotation.set(-.08,Math.atan2(cam.position.x-letter.position.x,cam.position.z-letter.position.z),still?0:Math.sin(t*1.4)*.04);G.offer+=((give===1?1:0)-G.offer)*(still?1:Math.min(1,D*5))}
   for(const p of places){p.blob.visible=p===places[gcur];p.blob.position.set(gp.x,.045+clamp(gp.y,0,.01),gp.z);p.blob.material.opacity=clamp(1-gp.y/4);for(const q of p.cards.values()){q.v=still?q.want:clamp(q.v+(q.want?1:-1)*D*2.4);const e=soft(q.v);q.o.scale.setScalar(Math.max(.001,e*(1+.12*Math.sin(e*3.14))));q.o.visible=q.v>0;const[X,Y,Z]=por?[gp.x+q.tall[0],q.tall[1],gp.z+.2]:q.wide;if(q.o.visible&&(q.want||!going))q.o.position.set(X,Y+(still?0:Math.sin(t*1.4+Y)*.05),Z);if(q.o.visible&&p===P)q.o.rotation.y=Math.atan2(cam.position.x-q.o.position.x,cam.position.z-q.o.position.z)*.8}}
   if(P.doorway){grow=still?rising:clamp(grow+(rising?1:-1)*D*1.3);open=still?opening:clamp(open+(opening?1:-1)*D*.62);P.doorway.show(soft(grow),soft(open),t,still);if(opened&&(opening?open:grow)>=1){const f=opened;opened=null;f()}}
   U.o.value=1}
  if(!draw)return;
  if(cur<0){ren.render(tunnel.scene,cam);return}
  if(P.doorway&&open>0&&places[cur+1]){const N=places[cur+1];between(cur);cam2.copy(cam,false);cam2.position.add(d);cam2.updateMatrixWorld();N.sky.position.copy(cam2.position);N.update(t,still,D);
   // only the part of the view that lies inside the doorway is drawn
   {const W=rt.width,H=rt.height;let a=1,b=1,c=-1,e=-1,near=false;for(const x of[-1,1])for(const y of[0,1]){v.set(here.door[0]+x*(DOOR.w/2+.1),y*(DOOR.h+.1),here.door[1]);if(v.distanceTo(cam.position)<2.5||w.copy(v).applyMatrix4(cam.matrixWorldInverse).z>-.2)near=true;v.project(cam);a=Math.min(a,v.x);c=Math.max(c,v.x);b=Math.min(b,v.y);e=Math.max(e,v.y)}if(near)a=b=-1,c=e=1;const X=Math.floor(clamp(a*.5+.5)*W),Y=Math.floor(clamp(b*.5+.5)*H);rt.scissorTest=true;rt.scissor.set(X,Y,Math.max(1,Math.ceil(clamp(c*.5+.5)*W)-X),Math.max(1,Math.ceil(clamp(e*.5+.5)*H)-Y))}
   ren.setRenderTarget(rt);ren.render(N.scene,cam2);ren.setRenderTarget(null)}
  ren.render(P.scene,cam)}
 // Everything is prepared before the journey starts, so no campus stutters when it first appears.
 for(const p of places)await ren.compileAsync?.(p.scene,cam).catch(()=>{});
 let warm=0;const keep=makePace(ren,size),loop=ms=>{if(dead)return;raf=requestAnimationFrame(loop);if(host.closest('.rest')){last=ms;return}if(last&&warm>places.length)keep(ms-last);const dt=Math.min(.05,(ms-last)/1000*tempo.rate);last=ms;if(warm<places.length){rt.scissorTest=false;ren.setRenderTarget(rt);ren.render(places[warm].scene,cam);ren.setRenderTarget(null)}warm++;step(dt)};raf=requestAnimationFrame(loop);
 const cardOn=(name,on)=>{for(const p of places){const c=p.cards.get(name);if(c)c.want=on?1:0}};
 return{gift(n){tunnel.stage(n)},
  fly(){put(0);cur=0;flying=true;snap=true;F.u=0;goal=.5;shot='front'},descend(){goal=1.04;return new Promise(r=>{flown=r})},
  walk(stop,view,speed=3.6){const q=places[cur].stops[stop];shot=view||(stop==='gate'?'door':stop);pace=speed;G.after=q.yaw;way=[...(q.via||[]),q.at].map(a=>[...a]);return new Promise(r=>{arrived=r})},view(n){shot=n},
  // the door grows out of the ground, opens, and lets both of them through
  summon(){shot='door';rising=1;return new Promise(r=>{opened=r})},
  open(){opening=1;return new Promise(r=>{opened=r})},
  through(){const[x,z]=places[cur].door;passing=true;pace=3.1;G.after=.2;way=[[x,z+1.7],[x,z-3]];if(still){between(cur);gp.set(x,0,z).add(d);const q=places[cur+1].stops.front;way=[q.at];put(cur+1)}return new Promise(r=>{passed=r})},
  // at home: the puppy comes, the envelope is handed over, and the visitor leaves through the door alone
  puppy(){HM.actions.call()},pet(x,z){HM.actions.pet(x,z)},glad(){HM.actions.glad()},letter(n){give=n},
  leave(){leaving=true;return new Promise(r=>{left=r})},farewell(){leaving=false;left=null;way=[];give=given=0;rising=opening=grow=open=0;shot='last';snap=true},
  settled:()=>new Promise(r=>{if(!way.length)r();else arrived=r}),
  card:cardOn,wave(on){G.wave=on?1:0},point(on){G.point=on?1:0},talk(on){G.talk=on?1:0},hold(on){held=on},
  advance(n){for(let i=1;i<=n;i++)step(1/30,i===n)},jump(i){put(i);cur=i;flying=passing=leaving=false;flown=arrived=opened=passed=left=null;give=given=0;G.wave=G.point=0;wear=0;open=opening=grow=rising=0;for(const p of places)for(const q of p.cards.values())q.want=q.v=0;const p=places[i];yaw=want=.2;guide.root.rotation.set(0,.2,0);gp.set(p.stops.front.at[0],0,p.stops.front.at[1]);shot='front';way=[];snap=true},
  info:()=>({place:cur<0?'tunnel':NAMES[cur],her:gcur<0?'tunnel':NAMES[gcur],shot,flying,u:F.u,at:gp.toArray(),eye:eye.toArray(),open,grow,yaw,busy:!!arrived||!!opened||!!passed||!!flown||!!left,puppy:HM.pet().toArray(),letter:given,still,gift:tunnel.info(),...ren.info.render,geo:ren.info.memory.geometries,tex:ren.info.memory.textures}),
  dispose(){dead=true;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move);guide.root.removeFromParent();for(const p of places){p.k.dispose();p.scene.traverse(o=>o.shadow?.map?.dispose())}tunnel.dispose();kit.dispose();rt.dispose();view.dispose();light.map.dispose();light.dispose();spot.dispose();env.dispose();ren.dispose();ren.domElement.remove()}}}
