// The ForecastIQ world: the ship lands on a floating island, and Varshini walks from weather to weather explaining her project.
import * as T from 'three';
import {tempo} from '../world/narrate';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {makeGuide} from '../world/character';
import {makeKit} from '../world/kit';
import {makeCabin} from '../space/cabin';
import {makePod} from '../space/ship';
import {makePace} from '../planet/pace';
import {makeScreen} from '../planet/screen';
import {makeIslands} from './islands';
import {pages} from './pages';
import {makeSky} from './sky';
const mix=(a,b,t)=>a+(b-a)*t;
const glide=(o,V,key,to,time,dt)=>{const w=2/time,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),c=o[key]-to,q=((V[key]||0)+w*c)*dt;V[key]=((V[key]||0)-w*q)*e;o[key]=to+(c+q)*e};
const STOPS={pad:-5.6,balloons:.4,farm:18,air:42.4,lab:65.2,answers:89.2,end:116.2},TALL={air:44.6,lab:68,answers:90.6,end:119.1};
// [eye, look], first for wide screens, then for tall ones
const SHOTS={
 pad:[[-4.6,2.6,9.4],[-6.2,2.4,-1],[-6,3.3,14.4],[-6.4,2.8,-1]],balloons:[[3.2,2.5,10.4],[3.6,3.7,-6],[2,3.6,15.5],[1.8,4.3,-6]],farm:[[21.6,2.9,10.4],[21.9,2.7,-2],[20.4,4,16],[20.4,3.4,-2]],
 air:[[46.2,2.9,9.6],[46.2,2.7,-2],[46.8,4.2,16.4],[46.8,3,-2]],lab:[[70,3.2,10.6],[70,3.05,-1.6],[69.8,4.3,15.6],[69.8,3.9,-1.6]],answers:[[93.9,3,11.2],[93.9,2.6,-1.7],[94.6,4.3,21.5],[94.6,3.1,-1.7]],
 end:[[121,3.2,10.6],[121,3.05,-1.6],[120.8,4.3,15.6],[120.8,3.9,-1.6]],last:[[118.4,2.8,9.8],[119.4,2.9,-8],[119.4,3.6,12.6],[119.6,4,-8]]};
// the weather of every stop: mood, rain, thunder, dust, rainbow
const WEATHER={pad:['calm',0,0,0,0],balloons:['calm',0,0,0,0],farm:['storm',1,1,0,0],clearing:['storm',.35,0,0,0],air:['haze',0,0,1,0],lab:['lab',0,0,0,0],answers:['calm',0,0,0,0],end:['bright',0,0,0,1],last:['bright',0,0,0,1]};
export async function createForecast(host){
 await Promise.all(['700 40px Poppins','600 40px Poppins','500 40px Poppins'].map(f=>document.fonts.load(f)));
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=Math.min(innerWidth,innerHeight)<600;
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,small?1.4:1.5));ren.toneMapping=T.NeutralToneMapping;host.append(ren.domElement);
 const s=new T.Scene(),pm=new T.PMREMGenerator(ren),room=new RoomEnvironment();s.environment=pm.fromScene(room,.04).texture;room.dispose();pm.dispose();s.environmentIntensity=.45;s.fog=new T.Fog('#ffe2bf',46,260);
 const cam=new T.PerspectiveCamera(40,1,.1,900),key=new T.DirectionalLight('#fff0d8',2.5),fill=new T.HemisphereLight('#cfe8ff','#b9a58c',1.15);s.add(key,key.target,fill);
 const g=new T.Group();s.add(g);const k=makeKit(g,0),sky=makeSky(k,g,{small}),land=makeIslands(k,g,{small}),screen=makeScreen(k,g,pages,{bg:'rgba(8,26,58,.94)',line:'#7cd0ff',mark:'#ffb02e',soft:'#b9dcf7'});
 const ship=makePod(k,g);ship.o.scale.setScalar(1.3);const HOME=[land.pad.position.x,.62,land.pad.position.z];ship.o.position.set(...HOME);ship.o.rotation.y=.3;
 for(const x of[70,121]){k.cyl(g,.7,.85,.24,'#f7f9ff',x,.12,-1.6,40);k.cyl(g,.5,.5,.03,'*#7cd0ff',x,.255,-1.6,40)}
 const guide=makeGuide(),G=guide.S;g.add(guide.root);guide.root.position.set(STOPS.pad,0,1.2);guide.root.visible=false;let to=STOPS.pad,yaw=.2,arrived=null;
 const cabin=makeCabin(s.environment,still);let inside=true,down=still?1:0,landed=null,landing=false,base=HOME[0],coming=null,come=0,rising=false;
 let shot='pad',weather='pad',near=null,held=false,dead=false,raf=0,last=0,clock=0,up=null,snap=true,tap=0,active=null,shown=0,dusty=0;const mouse={x:0,y:0},eye=new T.Vector3(),look=new T.Vector3(),EV={},LV={},wE=new T.Vector3(),wL=new T.Vector3(),v3=new T.Vector3();
 const tapM=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,toneMapped:false,fog:false}),tapR=k.add(g,new T.RingGeometry(.8,1,40),tapM,0,0,0,false);tapR.renderOrder=40;
 const size=()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;up=null;cam.updateProjectionMatrix()};size();const move=e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1};addEventListener('resize',size);addEventListener('pointermove',move);
 function step(dt,draw=true){const D=held?0:dt;clock+=D;const t=clock,por=innerWidth<innerHeight,narrow=por?Math.max(1,.5/cam.aspect):Math.max(1,1.6/cam.aspect);
  const gp=guide.root.position,dx=to-gp.x,going=!inside&&Math.abs(dx)>.02;if(going){const m=Math.min(Math.abs(dx),D*3.9);gp.x=still?to:gp.x+Math.sign(dx)*m;G.phase+=D*9.2}else if(arrived){const f=arrived;arrived=null;f()}gp.z+=((por&&['air','lab','answers','end'].includes(shot)&&Math.abs(dx)<7?3.5:1.2)-gp.z)*(still?1:Math.min(1,D*2.2));G.walk+=((going?1:0)-G.walk)*Math.min(1,D*8);
  const face=going?Math.sign(dx)*1.25:G.point>.5?.42:.2;yaw+=(face-yaw)*(still?1:Math.min(1,D*6));guide.root.rotation.y=yaw;G.lx=mouse.x*.4;G.ly=mouse.y*.25;guide.update(D,t,still);
  // the weather follows her: it changes when she is nearly there
  const W=WEATHER[weather];dusty+=(W[3]-dusty)*(still?1:Math.min(1,D*1.2));sky.update(t,D,{mood:W[0],wet:W[1],storm:W[2],rainbow:W[4],cam,still});s.fog.color.copy(sky.fog);key.color.copy(sky.light);key.intensity=sky.power+sky.U.flash.value*4;fill.color.copy(sky.U.b.value);fill.intensity=.75+sky.power*.2;land.update(t,D,cam,{shown,dusty,still});ship.update(t,.4,still);
  if(active!==null){screen.o.position.set(active,por?4.75:3.05,-1.6);screen.o.scale.setScalar(por?Math.min(1.12,cam.aspect*2.36):1)}screen.update(D,still);
  if(near){const p=near.o.position;wE.set(p.x+(por?.3:1.6),p.y-1.1,p.z+(por?13:10.4));wL.set(p.x+(por?0:.4),p.y-(por?.9:1.35),p.z)}else{const S=SHOTS[shot],o=por?2:0;wE.fromArray(S[o]);wL.fromArray(S[o+1]);if(going&&shot!=='pad'){const m=Math.min(1,Math.abs(dx)/5);wE.x=mix(wE.x,gp.x+(por?.4:2.6),m);wL.x=mix(wL.x,gp.x+(por?.4:3.2),m);wE.y=mix(wE.y,por?3.8:3,m);wL.y=mix(wL.y,por?3.2:2.8,m);wE.z=mix(wE.z,por?15:11,m)}wE.sub(wL).multiplyScalar(narrow).add(wL)}
  const time=going?.9:1.2;if(snap||still){eye.copy(wE);look.copy(wL);for(const q of'xyz')EV[q]=LV[q]=0}else if(D)for(const q of'xyz'){glide(eye,EV,q,wE[q],time,D);glide(look,LV,q,wL[q],time*.9,D)}
  if(landing)down=still?1:Math.min(1,down+D/8.2);if(rising)down=still?0:Math.max(0,down-D*(.1+(1-down)*.5));if(landed&&(rising?down<=0:down>=1)){const f=landed;landed=null;f()}
  ship.o.visible=!inside;if(coming){come=still?1:Math.min(1,come+D/3.2);const e=1-Math.pow(1-come,3);ship.o.position.set(base+(1-e)*24,HOME[1]+(1-e)*26,-1.2-(1-e)*22);ship.o.rotation.set(0,.3,(1-e)*.35);if(come>=1){const f=coming;coming=null;f()}}
  if(inside){const q=1-Math.pow(1-down,2.4),z=1-q;cam.position.set(base+z*40+Math.sin(z*3)*12,2.6+z*74,4.4+z*72);if(!still){const bump=down>.15&&down<.8?1:.25;cam.position.x+=Math.sin(t*1.7)*.12;cam.position.y+=Math.sin(t*2.3)*.05+Math.sin(t*13)*.05*bump}v3.set(base+8+z*22,2.6+z*8,-24);cam.lookAt(v3)}
  else{cam.position.copy(eye);if(!still){cam.position.x+=mouse.x*.35+Math.sin(t*.4)*.06;cam.position.y+=-mouse.y*.15+Math.sin(t*.6)*.04}cam.lookAt(look)}
  const fov=por?56:40;if(cam.fov!==fov){cam.fov=fov;up=null}const u=Math.round(innerHeight*(por?.1:innerHeight<500?.15:.09));if(u!==up){up=u;cam.setViewOffset(innerWidth,innerHeight,0,u,innerWidth,innerHeight);cam.updateProjectionMatrix()}cam.updateMatrixWorld();
  key.position.copy(cam.position).add(v3.set(-6,9,5));key.target.position.set(cam.position.x+1,1,cam.position.z-12);
  if(tap>0){tap=Math.max(0,tap-D*1.6);tapR.position.set(gp.x+.98,1.62,gp.z+.15);tapR.quaternion.copy(cam.quaternion);tapR.scale.setScalar(.08+(1-tap)*.75);tapM.opacity=tap}else tapM.opacity=0;
  if(inside)cabin.update(D,t,{aspect:cam.aspect,shift:u,por,wide:down<.35,mouse,bank:still?0:Math.sin(t*.9)*.03*(1-down)});snap=false;k.tick(t,D,0);
  if(draw){ren.render(s,cam);if(inside){ren.autoClear=false;ren.clearDepth();ren.render(cabin.scene,cabin.cam);ren.autoClear=true}}}
 const pace=makePace(ren,size),loop=ms=>{if(dead)return;raf=requestAnimationFrame(loop);if(host.closest('.rest')){last=ms;return}if(last)pace(ms-last);const dt=Math.min(.05,(ms-last)/1000*tempo.rate);last=ms;step(dt)};await Promise.all([ren.compileAsync(s,cam),ren.compileAsync(cabin.scene,cabin.cam)]);raf=requestAnimationFrame(loop);
 return{land(){landing=true;return new Promise(r=>{landed=r})},stepOut(){inside=false;landing=false;guide.root.visible=true;shot='pad';snap=true},
  walk(where){shot=where;near=null;to=(innerWidth<innerHeight&&TALL[where])||STOPS[where];return new Promise(r=>{arrived=r})},view(n){shot=n;near=null},weather(n){weather=n},visit(i){near=land.flock[i]},answers(n){shown=n},
  screen(x,page){active=x;screen.show(page)},hide(){screen.show(null)},tap(){tap=1},
  call(){base=guide.root.position.x+(innerWidth<innerHeight?2.3:4.2);come=0;to=guide.root.position.x;G.point=0;return new Promise(r=>{coming=r})},board(){inside=true;guide.root.visible=false;near=null;screen.show(null)},rise(){rising=true;return new Promise(r=>{landed=r})},
  wave(on){G.wave=on?1:0},point(on){G.point=on?1:0;cabin.G.point=on?1:0},talk(on){G.talk=on?1:0;cabin.G.talk=on?1:0},hold(on){held=on},
  advance(n){for(let i=1;i<=n;i++)step(1/30,i===n)},info:()=>({inside,down,x:guide.root.position.x,to,shot,weather,busy:!!landed||!!arrived||!!coming,page:screen.page(),ship:ship.o.visible,still}),
  dispose(){dead=true;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move);screen.dispose();cabin.dispose();k.dispose();ren.dispose();ren.domElement.remove()}}}
