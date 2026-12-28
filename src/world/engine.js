// Runs the 3D tour: camera, guide movement, and loading only the nearby worlds.
import * as T from 'three';
import {tempo} from '../world/narrate';
import {makePace} from '../planet/pace';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {makeGuide} from './character';
import {makeKit,GAP} from './kit';
import {builders} from './scenes';
export async function createTour(host,stops,{onArrive,onLeave,onFade},from=0){
 await Promise.all(['700 40px Poppins','600 40px Poppins'].map(f=>document.fonts.load(f)));
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=Math.min(innerWidth,innerHeight)<600;
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,small?1.3:1.5));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.toneMapping=T.NeutralToneMapping;host.append(ren.domElement);
 const s=new T.Scene(),pm=new T.PMREMGenerator(ren),room=new RoomEnvironment();s.environment=pm.fromScene(room,.04).texture;room.dispose();pm.dispose();s.environmentIntensity=.42;s.background=new T.Color();s.fog=new T.Fog('#fff',15,32);
 const cam=new T.PerspectiveCamera(32,1,.1,80),sun=new T.DirectionalLight('#fff1dc',2.3),sky=new T.HemisphereLight('#fff','#b99a9a',1.05);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-6,far:30});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;s.add(sun,sun.target,sky);
 const guide=makeGuide(),G=guide.S;s.add(guide.root);
 const worlds=new Map(),N=stops.length,home=i=>i*GAP-1.55;
 const ensure=i=>{if(i<0||i>=N||worlds.has(i))return;const g=new T.Group();g.position.x=i*GAP;const k=makeKit(g,i);const look=builders[stops[i].id](k,stops[i])||{};if(i>0)k.gate();s.add(g);worlds.set(i,{g,k,look})};
 const trim=()=>{for(const[i,w]of worlds)if(Math.abs(i-cur)>1&&Math.abs(i*GAP-camX)>GAP*1.4){s.remove(w.g);w.k.dispose();worlds.delete(i)}};
 let cur=from,x=home(from),yaw=0,entering=false,walking=false,started=false,camX=from*GAP,held=0,waveOff=0,up=null,dead=false,raf=0,last=0,clock=0,rest=0,focus=0,strolling=false,fading=0,idle=0,sitting=false,away=0,view=0,seated=null,offer=0;const mouse={x:0,y:0},eye=new T.Vector3(),look=new T.Vector3(),SWING={x:-4.15,z:-2.62},smooth=v=>v*v*(3-2*v);
 ensure(from);
 const size=()=>{const w=innerWidth,h=innerHeight;ren.setSize(w,h);cam.aspect=w/h;up=null;cam.updateProjectionMatrix()};size();
 const move=e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1};
 addEventListener('resize',size);addEventListener('pointermove',move);
 const c1=new T.Color(),c2=new T.Color();
 const arrive=()=>{x=home(cur);walking=false;rest=0;focus=0;G.wave=0;idle=setTimeout(()=>{if(!dead){ensure(cur+1);ensure(cur-1);trim()}},350);onArrive(cur)};
 function step(dt,draw=true){clock+=dt;const t=clock;let y=0,z=1.1;guide.root.visible=started;
  if(walking){const d=home(cur)-x,v=Math.min(6.4,2.2+Math.abs(d)*1.6)*dt;if(Math.abs(d)<=v||still){arrive();if(entering){entering=false;G.wave=1;waveOff=t+2.6}}else{x+=Math.sign(d)*v;G.phase+=v*3.1;yaw+=((d>0?1:-1)*1.3-yaw)*Math.min(1,dt*9)}}
  else{
   // On phones the guide strolls over to the themed object and back, so both stay in view.
   const tall=innerWidth<innerHeight&&!sitting&&!away;rest+=dt;focus=Math.max(0,focus-dt);const q=rest%12,want=started&&tall&&(focus>0||held||(!still&&q>3.5&&q<9))?2:0,d=home(cur)+want-x;strolling=started&&Math.abs(d)>.01;
   if(strolling){const v=still?Math.abs(d):Math.min(Math.abs(d),Math.min(2.4,.5+Math.abs(d)*2.2)*dt);x+=Math.sign(d)*v;G.phase+=v*3.1;yaw+=(Math.sign(d)*1.1-yaw)*Math.min(1,dt*8)}else yaw+=((tall?0:.12)-yaw)*Math.min(1,dt*7);
   if(t>waveOff)G.wave+=-G.wave*Math.min(1,dt*6)}
  const ease=(a,b,r)=>a+(b-a)*Math.min(1,dt*r);let gx=x,going=false;
  // sitting down: over to the swing, turn round, sit; and the same backwards
  if(cur===0&&!walking&&!entering&&(sitting||away>0)){const dx=home(0)-SWING.x,dz=1.1-SWING.z-.62,len=Math.hypot(dx,dz);if(sitting){if(away<1){going=true;away=still?1:Math.min(1,away+1.9*dt/len)}else{G.sit=still?1:Math.min(1,G.sit+dt*1.7);if(G.sit===1&&seated){const f=seated;seated=null;f()}}}else if(G.sit>0)G.sit=still?0:Math.max(0,G.sit-dt*2.2);else{going=true;away=still?0:Math.max(0,away-2.3*dt/len)}
   if(going)G.phase+=(sitting?1.9:2.3)*dt*3.1;const face=going?Math.atan2(sitting?-dx:dx,sitting?-dz:dz):.24;yaw+=(face-yaw)*Math.min(1,dt*8)}else if(cur||walking){G.sit=ease(G.sit,0,8);away=ease(away,0,4)}
  if(away>0){const q=still?0:Math.sin(t*1.15)*.05*G.sit,s=smooth(G.sit);gx=x+(SWING.x-x)*away;z=1.1+(SWING.z+.62-1.1)*away-.62*s*away+4.66*-Math.sin(q);y=.055*s}
  view=still?(sitting?1:0):Math.max(0,Math.min(1,view+(sitting?dt/2.6:-dt/1.7)));offer=Math.max(0,offer-dt);G.offer=ease(G.offer,offer>0?1:0,6);G.walk=ease(G.walk,walking||strolling||going?1:0,10);G.point=ease(G.point,!walking&&!strolling&&cur>0&&cur<N-1&&G.talk?1:0,5);G.lx=ease(G.lx,walking?0:mouse.x*.7,5);G.ly=ease(G.ly,walking?0:mouse.y*.6,5);G.smile=G.wave>.3?.35:0;
  guide.root.position.set(gx,y,z);guide.root.rotation.y=yaw;guide.update(dt,t,still);
  const por=innerWidth<innerHeight;const at=entering?home(from):x,cx=!started&&!por?at+.35:por?at+2.2:at+1.6;camX=still||!started?cx:ease(camX,cx,4.5);const u=Math.round(innerHeight*(started?(por?.09:innerHeight<500?.13:.075):0));if(u!==up){up=u;cam.setViewOffset(innerWidth,innerHeight,0,u,innerWidth,innerHeight)}
  cam.position.set(camX+(still?0:mouse.x*.25),2.15,por?22:11.5);{const f=smooth(view);eye.copy(cam.position).lerp(look.set(por?-3.95:-3.35,1.62,por?3.1:2.75).add({x:still?0:mouse.x*.1,y:0,z:0}),f);cam.position.copy(eye);look.set(camX,por?1.5:1.45,0).lerp(eye.set(por?-4.1:-3.75,por?1.42:1.38,SWING.z),f);cam.lookAt(look);const fv=32+f*(por?22:4);if(Math.abs(cam.fov-fv)>.01){cam.fov=fv;cam.updateProjectionMatrix()}}sun.position.set(camX-4,9,7);sun.target.position.set(camX,0,0);
  const p=Math.max(0,Math.min(N-1,camX/GAP)),i=Math.min(N-1,Math.floor(p)),j=Math.min(N-1,i+1);ensure(i);if(p-i>.35)ensure(j);const A=worlds.get(i)?.look||{},B=worlds.get(j)?.look||A,f=p-i;c1.set(A.bg||'#ccc').lerp(c2.set(B.bg||A.bg||'#ccc'),f);s.background.copy(c1);s.fog.color.copy(c1);const dim=(A.dim??1)*(1-f)+(B.dim??1)*f;sun.intensity=2.3*dim;sky.intensity=1.05*dim;s.environmentIntensity=.42*dim;
  for(const[k,w]of worlds)if(Math.abs(k*GAP-camX)<GAP*1.2)w.k.tick(still?1:t,dt,k===cur?held:0);
  s.fog.near=por?27:16.5;s.fog.far=por?47:34;if(draw)ren.render(s,cam)}
 const pace=makePace(ren,size),loop=ms=>{if(dead)return;raf=requestAnimationFrame(loop);if(host.closest('.rest')){last=ms;return}if(last)pace(ms-last);const dt=Math.min(.05,(ms-last)/1000*tempo.rate);last=ms;step(dt)};await ren.compileAsync(s,cam);raf=requestAnimationFrame(loop);
 return{
  start(){if(started)return;started=true;x=home(from)-5.6;yaw=1.3;walking=entering=true},
  go(i){if(!started||entering||fading||i<0||i>=N||(i===cur&&!walking))return false;const far=Math.abs(i-cur)>1;onLeave(i);held=0;G.talk=0;clearTimeout(idle);sitting=false;seated?.();seated=null;if(!far){cur=i;ensure(i);walking=true;strolling=false;return true}
   fading=1;onFade(true);setTimeout(()=>{if(dead)return;const dir=Math.sign(i-cur);cur=i;ensure(i);x=home(i)-dir*4;camX=x+1.6;walking=true;trim();fading=0;onFade(false)},still?0:320);return true},
  hold(v){held=v;if(v)focus=6},act(){focus=9;worlds.get(cur)?.k.act()},talk(v){G.talk=v?1:0},
  // Resolves once she is on the swing and the visitor is in the chair.
  sit(on){if(cur||walking)return Promise.resolve();sitting=on;rest=0;return on?new Promise(r=>{seated=r}):Promise.resolve()},invite(sec=2){offer=sec},busy:()=>walking||!!fading,
  advance(n){for(let i=1;i<=n;i++)step(1/30,i===n)},info:()=>({cur,walking,worlds:worlds.size,...ren.info.render,geo:ren.info.memory.geometries,tex:ren.info.memory.textures,side:x-home(cur),view,sit:G.sit,camera:camX-x}),
  dispose(){dead=true;clearTimeout(idle);cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move);for(const w of worlds.values())w.k.dispose();ren.dispose();ren.domElement.remove()}}}
