// The staircase to Varshini's room: four flights around a square stairwell, with a certificate at every few steps.
import * as T from 'three';
import {tempo} from '../world/narrate';
import {makePace} from '../planet/pace';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {C,barWindow,chittara,floorArt,goldPlate,lamp,toran} from '../intro/heritage';
import {makeGuide} from '../world/character';
import {makeKit} from '../world/kit';
const R=8.6,RUN=.6,RISE=.2,STEPS=20,X0=-6,UP=STEPS*RISE,MID=-7.4,LEG=14.8,PER=4;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=(a,b,r)=>a+(b-a)*Math.min(1,r);
// Every flight is built facing the same way, then turned a quarter turn for the next wall.
const turn=f=>-f*Math.PI/2,put=(f,x,y,z)=>new T.Vector3(x,y,z).applyAxisAngle(new T.Vector3(0,1,0),turn(f));
const tread=x=>x<X0?0:Math.min(STEPS,Math.floor((x-X0)/RUN+1e-4)+1)*RISE;
// The top flight carries every certificate that is left, a little closer together.
const FL=i=>Math.min(3,Math.floor(i/PER)),standX=i=>i<12?-5.7+(i%PER)*3:-6.1+(i-12)*2.36,frameX=i=>standX(i)+1.6;
export async function createStairs(host,frames){
 await Promise.all(['700 40px Poppins','600 40px Poppins'].map(f=>document.fonts.load(f)));
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=Math.min(innerWidth,innerHeight)<600;
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,small?1.3:1.5));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.toneMapping=T.NeutralToneMapping;host.append(ren.domElement);
 const s=new T.Scene(),pm=new T.PMREMGenerator(ren),room=new RoomEnvironment();s.environment=pm.fromScene(room,.04).texture;room.dispose();pm.dispose();s.environmentIntensity=.42;s.background=new T.Color('#f3e2c2');s.fog=new T.Fog('#f3e2c2',16,34);
 const cam=new T.PerspectiveCamera(40,1,.1,60),sun=new T.DirectionalLight('#fff1dc',2.1),sky=new T.HemisphereLight('#fff','#c49a86',1.1);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:26});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;s.add(sun,sun.target,sky);
 const g=new T.Group();s.add(g);const k=makeKit(g,0),br=k.metal(C.brass),lime=k.own(C.lime,{roughness:.95}),ox=k.own(C.oxide,{roughness:.4}),dado=k.own('#b14b36',{roughness:.6}),wood=k.own(C.wood,{roughness:.5});
 k.add(g,new T.BoxGeometry(17.2,.2,17.2),ox,0,-.1,0,false);floorArt(k,g,0,.01,0,4);
 // a band on the wall that climbs with the steps
 const climb=(p,h,y,z,m,rep)=>{const q=new T.PlaneGeometry(12,h,1,1),a=q.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)+(a.getX(i)+6)*RISE/RUN);q.computeVertexNormals();if(rep)m.map.repeat.x=rep;return k.add(p,q,m,0,y,z,false)};
 for(let f=0;f<4;f++){const p=k.group(0,0,0);p.rotation.y=turn(f);const base=f*UP;
  k.add(p,new T.BoxGeometry(17.4,22,.2),lime,0,10.8,-R-.1,false);
  const st=new T.InstancedMesh(new T.BoxGeometry(RUN,.62,2.4),ox,STEPS),no=new T.InstancedMesh(new T.BoxGeometry(.07,.05,2.42),k.own('#f0d9a8',{roughness:.6}),STEPS),m=new T.Matrix4();for(let i=0;i<STEPS;i++){const x=X0+RUN*(i+.5),y=base+(i+1)*RISE;st.setMatrixAt(i,m.makeTranslation(x,y-.31,-7.4));no.setMatrixAt(i,m.makeTranslation(x-RUN/2+.03,y-.02,-7.4))}st.receiveShadow=st.castShadow=true;p.add(st,no);
  k.add(p,new T.BoxGeometry(2.6,.5,2.6),ox,7.3,base+UP-.25,-7.3);
  climb(p,.8,base+.6,-R+.02,dado);const ch=chittara();climb(p,.34,base+1.17,-R+.03,new T.MeshStandardMaterial({map:ch,roughness:.9}),4.3);
  for(const[x,y]of[[7.3,base+UP],[-7.3,base],...(f===0?[[-7.3,4*UP]]:f===3?[[7.3,0]]:[])]){k.add(p,new T.BoxGeometry(2.6,.7,.03),dado,x,y+.35,-R+.02,false);const c=chittara();c.repeat.x=1;k.add(p,new T.PlaneGeometry(2.6,.34),new T.MeshStandardMaterial({map:c,roughness:.9}),x,y+.87,-R+.045,false)}
  // carved rail on the open side
  const rail=k.box(p,Math.hypot(12,UP)+.1,.1,.13,wood,0,base+UP/2+.8,-6.24,.03);rail.rotation.z=Math.atan2(UP,12);for(let i=0;i<10;i++)k.cyl(p,.035,.05,.9,wood,X0+RUN*(i*2+1),base+(i*2+1.4)*RISE+.3,-6.24,10);
  {const x=-6.2;k.cyl(p,.1,.12,1.1,wood,x,base+.55,-6.2,18);k.ball(p,.12,br,x,base+1.17,-6.2,16)}
  if(f===3)barWindow(k,p,7.2,2.35,-R+.06,1.05,1.35,0,'*#d8f0c8');if(f<3){barWindow(k,p,7.35,base+UP+2.35,-R+.06,1.05,1.35,0,'*#d8f0c8');k.cyl(p,.2,.15,.34,C.tile,8.15,base+UP+.17,-8.15,18);for(let i=0;i<7;i++){const l=k.ball(p,.17,i%2?'#4f9d45':'#66b257',8.15+Math.cos(i*2.4)*.15,base+UP+.5+(i%3)*.15,-8.15+Math.sin(i*2.4)*.15,12);l.scale.set(.5,1.5,.45);l.rotation.z=-Math.cos(i*2.4)*.55}}}
 // the certificates, each with its own lamp and a plate saying what it is and when
 const spots=frames.map((c,i)=>{const f=FL(i),p=k.group(0,0,0);p.rotation.y=turn(f);const x=frameX(i),y=f*UP+tread(standX(i))+2.42;const o=k.frame(c.image,x,y,-R+.1,{w:1.95,h:1.62,wood:C.dark,inner:br,p});const plate=k.group(x,y-1.12,-R+.07,p);k.box(plate,2.06,.46,.05,br,0,0,0,.03);k.box(plate,1.99,.39,.06,C.dark,0,0,0,.02);k.sign(plate,c.short+'\n'+c.date,1.9,.36,0,0,.04,'#ffe3a0',null,.86);
  k.tube(p,[[x,y+1.02,-R+.02],[x,y+1.16,-R+.2],[x,y+1.1,-R+.36]],.016,br);k.add(p,new T.ConeGeometry(.12,.14,18,1,true),br,x,y+1.06,-R+.37);k.ball(p,.045,'*#fff0c0',x,y+1.02,-R+.37,10);
  return{f,x,y,o}});
 // her door at the top
 {const p=k.group(0,0,0);p.rotation.y=turn(3);const y=UP*4,x=7.25;k.box(p,1.98,3.15,.2,C.wood,x,y+1.55,-R+.06,.04);k.draw(p,1.5,2.7,x,y+1.36,-R+.175,(c,W,H)=>{const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,'#ffe9b8');q.addColorStop(.75,'#f5c98a');q.addColorStop(.76,'#a9462f');q.addColorStop(1,'#8c3523');c.fillStyle=q;c.fillRect(0,0,W,H)});for(const q of[-1,1]){const d=k.group(x+q*.75,y+1.36,-R+.2,p);d.rotation.y=q*1.25;k.box(d,.74,2.7,.07,C.carve,-q*.37,0,0,.02);for(const v of[-.62,.62])k.box(d,.5,1,.09,C.wood,-q*.37,v,0,.03)}k.box(p,2.2,.2,.32,C.carve,x,y+3.15,-R+.12,.04);k.box(p,1.98,.12,.4,C.stone,x,y+.05,-R+.16,.02);toran(k,p,x,y+2.98,-R+.34,1.7,9);goldPlate(k,p,x,y+3.62,-R+.08,1.7,.5)}
 lamp(k,g,-8,-5.3,1.15);
 const guide=makeGuide(),G=guide.S;s.add(guide.root);
 // where she stands: along each flight, then round the corner landing
 const S0=.45,stand=i=>FL(i)*LEG+standX(i)-MID,END=4*LEG-.15;
 const place=d=>{const f=clamp(Math.floor(d/LEG),0,3),x=d-f*LEG+MID;return{f,x,y:f*UP+tread(x)}};
 let d=S0,goal=S0,yaw=0,y=0,done=null,near=null,zoom=0,dead=false,raf=0,last=0,clock=0,held=false,up=null,beckon=0,entering=0;const mouse={x:0,y:0},eye=new T.Vector3(),look=new T.Vector3();let first=true;
 const size=()=>{const w=innerWidth,h=innerHeight;ren.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?50:h<500?36:40;up=null;cam.updateProjectionMatrix()};size();
 const move=e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1};addEventListener('resize',size);addEventListener('pointermove',move);
 const measure=o=>{const b=new T.Box3().setFromObject(o).getSize(new T.Vector3());return[Math.max(b.x,b.z),b.y]};
 const wantEye=new T.Vector3(),wantLook=new T.Vector3();
 function step(dt,draw=true){clock+=dt;const t=clock,walking=d<goal;
  if(walking){const v=still?goal-d:Math.min(goal-d,Math.min(1.75,.55+(goal-d)*1.6)*dt);d+=v;G.phase+=v*4.4;if(d>=goal-1e-4){d=goal;const r=done;done=null;r?.()}}
  const p=place(d),por=innerWidth<innerHeight;y=still?p.y:ease(y,p.y,dt*9);
  const door=goal===END&&!walking;entering=door?Math.min(1,entering+dt*1.1):0;if(door&&entering<1){G.phase+=dt*4.5}const at=put(p.f,p.x,y,-7.3-entering*1.05);guide.root.position.copy(at);
  // she faces the way she climbs, and turns back to the visitor when she stops
  const face=turn(p.f)+(walking?1.42:door?Math.PI:.3);let a=face-yaw;a=Math.atan2(Math.sin(a),Math.cos(a));yaw+=still?a:a*Math.min(1,dt*7);guide.root.rotation.y=yaw;
  beckon=Math.max(0,beckon-dt);G.wave=ease(G.wave,beckon>0?1:0,dt*6);G.walk=ease(G.walk,walking||(door&&entering<1)?1:0,dt*10);G.point=ease(G.point,!walking&&near!==null&&beckon<=0?1:0,dt*5);G.smile=G.wave>.3?.35:0;G.lx=ease(G.lx,walking?0:mouse.x*.6,dt*5);G.ly=ease(G.ly,walking?0:mouse.y*.5,dt*5);guide.update(dt,t,still);
  // the visitor follows a few steps behind, on the open side of the stairs
  const last=goal===END,dist=por?8.8:6.1,c=last?5.6:por?3.7:3.7,q=!walking&&near!==null?spots[near]:null;zoom=still?(held&&q?1:0):ease(zoom,held&&q?1:0,dt*2.6);
  const mx=q?(por?q.x-.5:(p.x+q.x)/2+.12):p.x+(walking?.75:.3);
  wantEye.copy(put(p.f,clamp(mx,-c,c),y+2.25,-R+dist));wantLook.copy(put(p.f,mx,y+(por?1.75:1.88),-7.9));
  if(q&&zoom>.001){const[w,h]=q.size??=measure(q.o),full=h+.7,free=innerHeight<500?.62:.68,tan=Math.tan(cam.fov*Math.PI/360),z=Math.max(full/2/tan/free,Math.max(w,2.06)*.54/tan/cam.aspect),f=zoom*zoom*(3-2*zoom),cy=q.y+h/2+.08-full/2;wantEye.lerp(put(q.f,q.x,cy,-R+z),f);wantLook.lerp(put(q.f,q.x,cy,-R),f)}
  const r=first||still?1:dt*3.4;first=false;eye.lerp(wantEye,Math.min(1,r));look.lerp(wantLook,Math.min(1,r));cam.position.copy(eye);if(!still)cam.position.add(put(p.f,mouse.x*.12*(1-zoom),-mouse.y*.06*(1-zoom),0));cam.lookAt(look);
  const u=Math.round(innerHeight*(por?.09:innerHeight<500?.16:.1));if(u!==up){up=u;cam.setViewOffset(innerWidth,innerHeight,0,u,innerWidth,innerHeight)}
  sun.position.copy(put(p.f,p.x-3.5,y+8,1.5));sun.target.position.copy(put(p.f,p.x+.6,y+1,-7.8));k.tick(still?1:t,dt,0);if(draw)ren.render(s,cam)}
 const pace=makePace(ren,size),loop=ms=>{if(dead)return;raf=requestAnimationFrame(loop);if(host.closest('.rest')){last=ms;return}if(last)pace(ms-last);const dt=Math.min(.05,(ms-last)/1000*tempo.rate);last=ms;step(dt)};await ren.compileAsync(s,cam);raf=requestAnimationFrame(loop);
 const walk=to=>new Promise(r=>{near=null;done=r;goal=to});
 return{
  walkTo:i=>walk(stand(i)).then(()=>{near=i}),toDoor:()=>walk(END),
  call(sec=1.6){beckon=sec},talk(v){G.talk=v?1:0},hold(v){held=v},
  advance(n){for(let i=1;i<=n;i++)step(1/30,i===n)},info:()=>({d,goal,near,zoom,...ren.info.render,geo:ren.info.memory.geometries,tex:ren.info.memory.textures}),
  dispose(){dead=true;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move);k.dispose();ren.dispose();ren.domElement.remove()}}}
