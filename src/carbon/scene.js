// The Carbon Pulse world: the ship lands, Varshini walks along the promenade, and every stop explains one part of her project.
import * as T from 'three';
import {tempo} from '../world/narrate';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {canvasTex,makeGuide} from '../world/character';
import {makeKit} from '../world/kit';
import {makeCabin} from '../space/cabin';
import {makePod} from '../space/ship';
import {FLY,ROAD,makeCity,makeFumes} from './city';
import {VEHICLES} from './facts';
import {makePace} from '../planet/pace';
import {makeScreen} from '../planet/screen';
import {pages} from './screens';
import {clearParts,dropHalo,makeVehicle} from './vehicles';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,rnd=(a,b=0)=>{const v=Math.sin(a*91.7+b*47.3)*43758.5453;return v-Math.floor(v)};
const glide=(o,V,key,to,time,dt)=>{const w=2/time,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),c=o[key]-to,q=((V[key]||0)+w*c)*dt;V[key]=((V[key]||0)-w*q)*e;o[key]=to+(c+q)*e};
// where she stops, and how the view frames each moment: [eye, look], first for wide screens, then for tall ones
export const STOPS={pad:-9.4,road:0,gas:13.4,line:27.4,lab:58.6,forest:77.6,test:91.6,end:109};
const SHOTS={
 pad:[[-8.2,2.5,8.8],[-9.6,2.2,-1],[-9.6,3,13.5],[-9.8,2.3,-1]],road:[[2.2,2.9,9.6],[2.8,2.5,-6],[1.6,3.8,14],[1.4,3,-6]],gas:[[17.8,2.9,10.4],[17.6,2.65,-2],[17.3,4.4,20.5],[17.3,3.3,-2]],
 hybrid:[[32.3,2.6,8.8],[32,2.45,-1],[32,4,13.2],[32,2.7,-1]],suv:[[42.3,2.7,9],[42,2.6,-1],[42,4,13.4],[42,2.8,-1]],pickup:[[52.3,2.9,9.8],[52,2.8,-1],[52,4.2,14.6],[52,3,-1]],
 lab:[[63.4,3.2,10.6],[63.4,3.05,-1.6],[63.2,4.3,15.6],[63.2,3.9,-1.6]],forest:[[81.6,4.4,10.6],[81.9,2.9,-1.4],[81.4,5.6,15.4],[81.6,3.4,-1.4]],test:[[96.4,3.2,10.6],[96.4,3.05,-1.6],[96.2,4.3,15.6],[96.2,3.9,-1.6]],
 end:[[111.4,2.9,10.4],[112.4,3,-8],[110.4,4.2,15],[111,4.6,-8]],app:[[113.8,3.2,10.6],[113.8,3.05,-1.6],[113.6,4.3,15.6],[113.6,3.9,-1.6]],last:[[110.6,2.7,8.6],[111.2,2.75,-6],[112.2,3.4,11.4],[112.5,3,-6]]};
const STAND={hybrid:28.3,suv:38.3,pickup:47.6};
// on tall screens she stands in front of things instead of beside them
const TALL={gas:14.2,hybrid:30.4,suv:40.4,pickup:50.3,lab:61.4,forest:80,test:94.4,app:111.9};
// a rough map of the continents, [longitude, latitude]
const LAND=[[[-168,66],[-125,70],[-85,70],[-60,54],[-68,44],[-81,26],[-97,20],[-84,9],[-108,24],[-124,40],[-134,58]],[[-80,8],[-52,4],[-35,-8],[-48,-27],[-66,-54],[-74,-42],[-71,-18],[-81,-5]],[[-16,16],[-6,35],[11,37],[32,31],[50,11],[40,-14],[33,-29],[19,-34],[12,-16],[8,4],[-8,5]],[[-9,38],[2,50],[6,60],[26,71],[70,73],[140,73],[178,66],[142,54],[128,38],[121,28],[108,19],[104,2],[97,17],[88,22],[78,8],[72,21],[58,25],[44,13],[35,33],[25,38],[12,44]],[[114,-22],[130,-12],[143,-12],[153,-27],[146,-38],[130,-32],[115,-34]],[[-52,60],[-22,70],[-30,83],[-60,81]],[[-180,-72],[180,-72],[180,-90],[-180,-90]]];
export async function createCarbon(host){
 await Promise.all(['700 40px Poppins','600 40px Poppins','500 40px Poppins'].map(f=>document.fonts.load(f)));
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=Math.min(innerWidth,innerHeight)<600;
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,small?1.4:1.5));ren.toneMapping=T.NeutralToneMapping;host.append(ren.domElement);
 const s=new T.Scene(),pm=new T.PMREMGenerator(ren),room=new RoomEnvironment();s.environment=pm.fromScene(room,.04).texture;room.dispose();pm.dispose();s.environmentIntensity=.42;s.fog=new T.Fog('#5b2b34',34,230);
 const cam=new T.PerspectiveCamera(40,1,.1,900),key=new T.DirectionalLight('#ffe9d2',2.1),rimL=new T.DirectionalLight('#ff7a3a',1.5),fill=new T.HemisphereLight('#93a4ff','#4a2a30',.95);rimL.position.set(6,7,-14);s.add(key,key.target,rimL,rimL.target,fill);
 const g=new T.Group();s.add(g);const k=makeKit(g,0),city=makeCity(k,g,{small}),fumes=makeFumes(g,ren,{small});
 // landing pad and the parked ship
 const pad=k.group(-12.4,0,-1.2,g);k.cyl(pad,3,3.2,.16,'#262c48',0,.06,0,64);for(const[r,c]of[[2.85,'#3fe7ff'],[2,'#ff9a4a']]){const o=k.ring(pad,r,.045,new T.MeshBasicMaterial({color:c,toneMapped:false}),0,.15,0);o.rotation.x=1.571}const ship=makePod(k,pad);ship.o.position.y=.62;ship.o.scale.setScalar(1.3);ship.o.rotation.y=.3;
 // ---- stop: carbon dioxide and the warm Earth
 const pod=(x,z,r,c)=>{const o=k.group(x,0,z,g);k.cyl(o,r,r*1.15,.35,'#2b3154',0,.17,0,48);const q=k.ring(o,r*.98,.04,new T.MeshBasicMaterial({color:c,toneMapped:false}),0,.36,0);q.rotation.x=1.571;return o};
 pod(16,-1.6,1.5,'#ff5a4a');pod(20.6,-1.8,1.7,'#3fe7ff');const mol=k.group(16,2.7,-1.6,g),ball=(r,c,x,t)=>{const o=k.ball(mol,r,k.own(c,{roughness:.22,metalness:.1}),x,0,0,40),l=k.panel(o,r*1.3,r*1.3,new T.MeshBasicMaterial({map:canvasTex(128,128,q=>{q.fillStyle='#fff';q.font='700 92px Poppins';q.textAlign='center';q.textBaseline='middle';q.fillText(t,64,70)}),transparent:true,depthWrite:false}),0,0,0);return l};
 const letters=[ball(.62,'#3b4152',0,'C'),ball(.52,'#e8392c',-1.28,'O'),ball(.52,'#e8392c',1.28,'O')];for(const x of[-.72,.72])for(const y of[-.14,.14]){const b=k.cyl(mol,.055,.055,.7,'#dfe5f5',x,y,0,14);b.rotation.z=1.571}
 k.sign(g,'Carbon dioxide, CO₂',3,.44,16,4.1,-1.6,'#ffffff');
 const earthMap=canvasTex(1024,512,(c,W,H)=>{c.fillStyle='#1f6fc4';c.fillRect(0,0,W,H);c.fillStyle='#3d9a4f';c.strokeStyle='#3d9a4f';c.lineWidth=12;c.lineJoin='round';LAND.forEach((P,i)=>{c.fillStyle=c.strokeStyle=i>4?'#f2f7ff':'#3d9a4f';c.beginPath();P.forEach(([x,y],j)=>c[j?'lineTo':'moveTo']((x+180)/360*W,(90-y)/180*H));c.closePath();c.fill();c.stroke()});c.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<46;i++){c.beginPath();c.ellipse(rnd(i,1)*W,(.15+rnd(i,2)*.7)*H,18+rnd(i,3)*52,5+rnd(i,4)*9,0,0,7);c.fill()}});
 const earth=k.group(20.6,2.85,-1.8,g),globe=k.ball(earth,1.18,k.own('#ffffff',{map:earthMap,roughness:.7}),0,0,0,56);globe.rotation.z=.4;
 const airM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{h:{value:0},t:{value:0}},vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'uniform float h;uniform float t;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),mix(3.4,1.5,h));vec3 c=mix(vec3(.35,.75,1.),vec3(1.,.30,.10),h);gl_FragColor=vec4(c*f*(.7+h*(.75+.2*sin(t*3.))),1.);}'}),air=k.add(earth,new T.SphereGeometry(1.72,48,32),airM,0,0,0,false);air.renderOrder=5;
 // heat leaves the Earth; with too much carbon dioxide it is sent back
 const HN=26,heatM=new T.MeshBasicMaterial({color:'#ffc04a',toneMapped:false}),heatP=new T.InstancedMesh(new T.SphereGeometry(.055,10,8),heatM,HN);heatP.frustumCulled=false;earth.add(heatP);let heat=0,heatTo=0;const tmp=new T.Object3D();
 const plant=(x,z,q=1)=>{const o=k.group(x,0,z,g);k.cyl(o,.3*q,.22*q,.4*q,'#d9835a',0,.2*q,0,20);const leaf=k.own('#43b465',{roughness:.7});for(let i=0;i<7;i++){const a=i*2.4,l=k.ball(o,.24*q,leaf,Math.cos(a)*.19*q,(.62+(i%3)*.17)*q,Math.sin(a)*.19*q,14);l.scale.set(.85,1.25,.85)}return o};plant(13.9,-3.2,1.2);plant(18.3,-3.1,1.5);plant(22.9,-3.2,1.2);
 // ---- stop: three vehicles side by side
 const show=[['hybrid',32],['suv',42],['pickup',52]].map(([n,x])=>{const o=k.group(x,0,-1.2,g);k.cyl(o,3.1,3.25,.22,'#262c48',0,.1,0,72);const v=makeVehicle(k,o,n,VEHICLES[n],{size:2.5,lift:.55});v.o.position.y=.22;const r=k.ring(o,3.05,.05,new T.MeshBasicMaterial({color:v.col,toneMapped:false}),0,.23,0);r.rotation.x=1.571;const scan=k.ring(o,2.95,.03,new T.MeshBasicMaterial({color:'#8ff4ff',transparent:true,opacity:.8,toneMapped:false}),0,1,0);scan.rotation.x=1.571;return{n,x,v,scan,on:still?1:0}});
 // ---- stop: the lab
 const LIT=new T.InstancedMesh(new T.BoxGeometry(.16,.05,.03),new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false}),132),lit=new T.Color();let li=0;
 for(const[x,z]of[[58.2,-3.8],[59.7,-3.8],[67.9,-3.8],[69.4,-3.8],[91.4,-3.8],[101.4,-3.8]]){k.box(g,1.25,2.9,.8,'#1c2138',x,1.45,z,.05);k.box(g,1.1,2.7,.05,'#0d1022',x,1.45,z+.4,.02);for(let i=0;i<22;i++){tmp.position.set(x-.36+(i%2)*.42,.35+Math.floor(i/2)*.22,z+.44);tmp.scale.set(1,1,1);tmp.updateMatrix();LIT.setMatrixAt(li++,tmp.matrix)}}LIT.frustumCulled=false;g.add(LIT);
 const disc=[];for(const[x]of[[63.4],[96.4],[113.8]]){k.cyl(g,.7,.85,.24,'#2b3154',x,.12,-1.6,40);const m=new T.MeshBasicMaterial({color:'#4fe9ff',toneMapped:false});k.cyl(g,.5,.5,.03,m,x,.255,-1.6,40);disc.push(m)}
 const screen=makeScreen(k,g,pages);
 // ---- stop: the forest of 300 little decision trees, drawn as a hologram
 const FX=82,FZ=-1.4,table=k.group(FX,0,FZ,g);k.cyl(table,4.1,4.4,.5,'#232947',0,.25,0,80);const tr=k.ring(table,4.08,.05,new T.MeshBasicMaterial({color:'#35e07f',toneMapped:false}),0,.52,0);tr.rotation.x=1.571;
 const TN=300,trunk=new T.InstancedMesh(new T.CylinderGeometry(.014,.02,.16,5).translate(0,.08,0),new T.MeshBasicMaterial({color:'#8a6a4a'}),TN),crown=new T.InstancedMesh(new T.ConeGeometry(.1,.34,6).translate(0,.3,0),k.own('#ffffff',{roughness:.5,emissive:'#1c6b45',emissiveIntensity:.8}),TN),votes=new T.InstancedMesh(new T.SphereGeometry(.035,8,6),new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false}),TN),at=[];
 {const c=new T.Color();for(let i=0;i<TN;i++){const r=3.85*Math.sqrt((i+.5)/TN),a=i*2.39996,p=[Math.cos(a)*r,.52,Math.sin(a)*r],q=.75+rnd(i)*.6;at.push([...p,q]);tmp.position.set(...p);tmp.rotation.set(0,a,0);tmp.scale.setScalar(q);tmp.updateMatrix();trunk.setMatrixAt(i,tmp.matrix);crown.setMatrixAt(i,tmp.matrix);c.set(['#35e07f','#58f0a0','#a8f05a'][i%3]);crown.setColorAt(i,c);votes.setColorAt(i,c.set(['#ffd166','#ffb02e','#fff0c0'][i%3]))}}for(const o of[trunk,crown,votes]){o.frustumCulled=false;table.add(o)}
 const ans=k.group(0,3.75,0,table),ansM=new T.MeshBasicMaterial({color:'#ffb02e',transparent:true,opacity:.2,depthWrite:false,blending:T.AdditiveBlending}),orb=k.ball(ans,.78,ansM,0,0,0,32),ansT=new T.MeshBasicMaterial({map:canvasTex(512,512,(c,W)=>{c.beginPath();c.arc(W/2,W/2,238,0,7);c.fillStyle='rgba(20,12,4,.82)';c.fill();c.lineWidth=12;c.strokeStyle='#ffb02e';c.stroke();c.fillStyle='#fff';c.textAlign='center';c.font='600 52px Poppins';c.fillText('Average',W/2,148);c.font='700 170px Poppins';c.fillText(VEHICLES.truck.co2,W/2,310);c.font='600 48px Poppins';c.fillStyle='#ffd166';c.fillText('g CO₂ / km',W/2,392)}),transparent:true,depthWrite:false,fog:false,toneMapped:false}),ansP=k.panel(ans,1.7,1.7,ansT,0,0,0);ansP.renderOrder=8;let vote=0,voting=false;
 // ---- the last stop: green trees grow as the air clears
 const grove=[[104.8,-3.4],[107,-3.7],[110.4,-3.5],[116.8,-3.6],[119.4,-3.4],[122,-3.7],[104.4,4.7],[122.8,3.8]].map(([x,z],i)=>{const o=k.group(x,0,z,g),q=.85+rnd(i)*.4;k.cyl(o,.1*q,.15*q,1.3*q,'#7a5236',0,.65*q,0,12);const l=k.own(i%2?'#3fbf6b':'#5fd07f',{roughness:.8});for(const[a,b,c,r]of[[0,1.9,0,.72],[.45,1.55,.1,.5],[-.45,1.6,-.1,.52],[.05,2.4,0,.48]])k.ball(o,r*q,l,a*q,b*q,c*q,18);o.scale.setScalar(.001);return o});
 // ---- traffic on the road and the flyover
 const lane=(list,z,y,dir,gap,speed,size)=>list.map((n,i)=>{const v=makeVehicle(k,g,n,VEHICLES[n],{size,lift:.7});v.o.rotation.y=dir>0?0:Math.PI;v.o.position.set(-60+i*gap+(dir>0?0:gap/2),y,z);return{v,dir,speed,span:list.length*gap,gone:false}});
 const cars=[...lane(['compact','bigsuv','hybrid','luxury','van','sports'],ROAD[0],0,1,17,4.6,2),...lane(small?['truck','suv','hybrid','pickup']:['truck','hybrid','suv','sports','compact','pickup'],ROAD[1],0,-1,small?25:18,5.6,2),...(small?[]:lane(['van','luxury','hybrid','bigsuv'],FLY.z[0],FLY.y,1,27,8,2.6))];
 // ---- Varshini
 const guide=makeGuide(),G=guide.S;g.add(guide.root);guide.root.position.set(STOPS.pad,0,1.2);guide.root.visible=false;let to=STOPS.pad,yaw=.2,arrived=null,quick=false;
 const cabin=makeCabin(s.environment,still);let inside=true,down=still?1:0,landed=null,landing=false,base=-12.4,coming=null,come=0,rising=false;
 let shot='pad',track=null,held=false,dead=false,raf=0,last=0,clock=0,up=null,snap=true,cleanTo=0,clean=0,tap=0,active=null;const mouse={x:0,y:0},eye=new T.Vector3(),look=new T.Vector3(),EV={},LV={},wE=new T.Vector3(),wL=new T.Vector3(),v3=new T.Vector3();
 // a ring of light where her finger touches the air
 const tapM=new T.MeshBasicMaterial({color:'#8ff4ff',transparent:true,opacity:0,depthWrite:false,toneMapped:false,fog:false}),tapR=k.add(g,new T.RingGeometry(.8,1,40),tapM,0,0,0,false);tapR.renderOrder=40;
 const size=()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;up=null;cam.updateProjectionMatrix()};size();const move=e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1};addEventListener('resize',size);addEventListener('pointermove',move);
 function step(dt,draw=true){const D=held?0:dt;clock+=D;const t=clock,por=innerWidth<innerHeight,narrow=por?Math.max(1,.5/cam.aspect):Math.max(1,1.6/cam.aspect);
  clean=still?cleanTo:clean+(cleanTo-clean)*Math.min(1,D*.55);s.fog.color.copy(city.U.fog.value);key.color.set('#ffe9d2');rimL.color.lerpColors(C1,C2,clean);
  // she walks to where she has to be
  const gp=guide.root.position,dx=to-gp.x,going=!inside&&Math.abs(dx)>.02;if(going){const m=Math.min(Math.abs(dx),D*(quick?9:3.5));gp.x=still?to:gp.x+Math.sign(dx)*m;G.phase+=D*(quick?14:8.6)}else if(arrived){const f=arrived;arrived=null;f()}gp.z+=((por&&!['pad','road','end','last'].includes(shot)?3.5:1.2)-gp.z)*(still?1:Math.min(1,D*2.2));G.walk+=((going?1:0)-G.walk)*Math.min(1,D*8);
  const face=going?Math.sign(dx)*1.25:G.point>.5?.42:.2;yaw+=(face-yaw)*(still?1:Math.min(1,D*6));guide.root.rotation.y=yaw;G.lx=mouse.x*.4;G.ly=mouse.y*.25;guide.update(D,t,still);
  // traffic
  for(const q of cars){const p=q.v.o.position,dirty=q.v.co2>300&&cleanTo>0,sp=q.speed*(dirty?1.9:1);if(!still)p.x+=q.dir*sp*D;const mid=(inside?0:gp.x)+4,half=q.span/2;if(p.x>mid+half){p.x-=q.span;q.gone=dirty}else if(p.x<mid-half){p.x+=q.span;q.gone=dirty}if(!cleanTo)q.gone=false;if(still&&dirty)q.gone=true;q.v.o.visible=!q.gone;if(q.gone)continue;q.v.update(t,D,sp,cam,1,still);if(!still&&Math.abs(p.x-cam.position.x)<34)fumes.emit(p.x+q.dir*(q.v.tail-.1),p.y+.42,p.z,-q.dir*.5,q.v.co2,D)}
  // the three vehicles on show
  for(const q of show){const on=shot===q.n||q.on>.01&&['hybrid','suv','pickup'].includes(shot)&&show.findIndex(a=>a.n===shot)>=show.indexOf(q);q.on=still?1:clamp(q.on+(on?1:-1)*D*.8,0,1);if(!still)q.v.o.rotation.y=-.5+Math.sin(t*.35+q.x)*.35+(1-smooth(0,1,q.on))*1.4;else q.v.o.rotation.y=-.5;q.v.update(t,D,0,cam,smooth(.1,1,q.on),still);q.scan.position.y=1.15+Math.sin(t*1.5)*.95;q.scan.scale.setScalar(.98);if(!still&&Math.abs(q.x-cam.position.x)<16){v3.set(q.v.tail-.05,.45,.5).applyEuler(q.v.o.rotation).add(q.v.o.parent.position);fumes.emit(v3.x,v3.y+.2,v3.z,-.6,q.v.co2,D)}}
  fumes.update(D,clean,innerHeight*ren.getPixelRatio()/(2*Math.tan(cam.fov*.00873)));city.update(t,clean,cam,still);
  // carbon dioxide and the Earth
  mol.rotation.set(Math.sin(t*.5)*.18,still?.3:Math.sin(t*.45)*.55,Math.sin(t*.6)*.12);mol.position.y=2.7+(still?0:Math.sin(t*1.1)*.08);letters.forEach((l,i)=>{l.position.copy(cam.position);l.parent.worldToLocal(l.position).setLength([.66,.56,.56][i]);l.quaternion.copy(l.parent.getWorldQuaternion(Q).invert()).multiply(cam.quaternion)});
  heat=still?heatTo:heat+(heatTo-heat)*Math.min(1,D*.9);airM.uniforms.h.value=heat;airM.uniforms.t.value=still?0:t;air.scale.setScalar(1+heat*.12);if(!still)globe.rotation.y=2.2+t*.16;heatM.color.setRGB(1,.75-heat*.42,.29-heat*.2);
  for(let i=0;i<HN;i++){const u=(t*.32+i/HN*3.7)%1,back=rnd(i,4)<heat*.92,r=back?(u<.5?1.2+u*1.15:1.775-(u-.5)*1.15):1.2+u*2.1,a=i*2.4,e=Math.asin(rnd(i,9)*1.8-.9);tmp.position.set(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r);tmp.rotation.set(0,0,0);tmp.scale.setScalar(back?1.2:Math.max(.01,1.2*(1-Math.max(0,u-.5)*2)));tmp.updateMatrix();heatP.setMatrixAt(i,tmp.matrix)}heatP.instanceMatrix.needsUpdate=true;
  if(Math.floor(t*6)!==Math.floor((t-D)*6)||snap)for(let i=0;i<132;i++)LIT.setColorAt(i,lit.set(rnd(i,Math.floor(t*(1+rnd(i)*4)))>.45?(i%5?'#3fe7ff':'#ffb02e'):'#13304a'));if(LIT.instanceColor)LIT.instanceColor.needsUpdate=true;
  // each tree sends up its guess, and the guesses become one answer
  if(voting)vote=still?9:vote+D;for(let i=0;i<TN;i++){const p=at[i],u=smooth(0,1,(vote-.6-rnd(i,2)*3.2)/1.7),y=.52+.5*p[3];tmp.position.set(mix(p[0],Math.cos(i*2.4)*.45,u),mix(y,3.75+Math.sin(i*1.7)*.45,u)+Math.sin(u*3.14)*.5,mix(p[2],Math.sin(i*2.4)*.45,u));tmp.rotation.set(0,0,0);tmp.scale.setScalar(vote>.3&&u<1?1:.001);tmp.updateMatrix();votes.setMatrixAt(i,tmp.matrix)}votes.instanceMatrix.needsUpdate=true;
  const done=smooth(3.2,5.4,vote);ansT.opacity=done;ansP.scale.setScalar(.5+.5*done);ansP.quaternion.copy(cam.quaternion);ansM.opacity=.12+.2*smooth(1.2,4,vote);orb.scale.setScalar(.35+.85*smooth(1,5,vote));if(!still)table.rotation.y=0;crown.material.emissiveIntensity=.75+(still?0:Math.sin(t*2.2)*.2);
  grove.forEach((o,i)=>o.scale.setScalar(Math.max(.001,smooth(.12+i*.06,.5+i*.06,clean))));ship.update(t,.4,still);disc.forEach(m=>m.color.setRGB(.31,.75+.16*Math.sin(t*4),1));
  // the projected screen
  if(active!==null){screen.o.position.set(active,por?4.75:3.05,-1.6);screen.o.scale.setScalar(por?Math.min(1.12,cam.aspect*2.36):1)}screen.update(D,still);
  // the view
  wE.set(0,0,0);if(track&&!por){const p=track.v.o.position;const a=p.x+track.dir*track.speed*.7;wE.set(a+2.4,2.8,p.z+9.8);wL.set(a+.4,2.15,p.z)}else if(track){const p=track.v.o.position;const a=p.x+track.dir*track.speed*.7;wE.set(a+1,3.6,p.z+14);wL.set(a-.1,2.4,p.z)}else{const S=SHOTS[shot],o=por?2:0;wE.fromArray(S[o]);wL.fromArray(S[o+1]);if(going&&shot!=='pad'){const m=Math.min(1,Math.abs(dx)/4);wE.x=mix(wE.x,gp.x+(por?.4:2.4),m);wL.x=mix(wL.x,gp.x+(por?.4:3),m);wE.y=mix(wE.y,por?3.6:2.8,m);wL.y=mix(wL.y,por?2.9:2.5,m)}wE.sub(wL).multiplyScalar(narrow).add(wL)}
  const time=track?.7:going?.9:1.15;if(snap||still){eye.copy(wE);look.copy(wL);for(const q of'xyz')EV[q]=LV[q]=0}else if(D)for(const q of'xyz'){glide(eye,EV,q,wE[q],time,D);glide(look,LV,q,wL[q],time*.9,D)}
  if(landing)down=still?1:Math.min(1,down+D/8.2);if(rising)down=still?0:Math.max(0,down-D*(.1+(1-down)*.5));if(rising&&down<=0&&landed){const f=landed;landed=null;f()}
  // the ship is only seen from outside: never while they sit in it
  ship.o.visible=!inside;if(coming){come=still?1:Math.min(1,come+D/3.2);const e=1-Math.pow(1-come,3);ship.o.position.set(base-pad.position.x+(1-e)*24,.62+(1-e)*26,(1-e)*-22);ship.o.rotation.set(0,.3,(1-e)*.35);if(come>=1){const f=coming;coming=null;f()}}if(landed&&!rising&&down>=1){const f=landed;landed=null;f()}
  if(inside){const q=1-Math.pow(1-down,2.4),z=1-q;cam.position.set(base+z*46+Math.sin(z*3)*14,2.6+z*88,4.4+z*70);if(!still){cam.position.x+=Math.sin(t*1.7)*.12;cam.position.y+=(down>.9&&down<1?Math.sin(t*46)*.05*(1-down)*10:0)+Math.sin(t*2.3)*.05}v3.set(base+8.4+z*24,2.6+z*4,-24);cam.lookAt(v3)}
  else{cam.position.copy(eye);if(!still){cam.position.x+=mouse.x*.35+Math.sin(t*.4)*.06;cam.position.y+=-mouse.y*.15+Math.sin(t*.6)*.04}cam.lookAt(look)}
  const fov=por?56:40;if(cam.fov!==fov){cam.fov=fov;up=null}const u=Math.round(innerHeight*(por?.1:innerHeight<500?.15:.09));if(u!==up){up=u;cam.setViewOffset(innerWidth,innerHeight,0,u,innerWidth,innerHeight);cam.updateProjectionMatrix()}cam.updateMatrixWorld();
  key.position.copy(cam.position).add(v3.set(-5,8,4));key.target.position.set(cam.position.x,1,cam.position.z-12);rimL.position.set(cam.position.x+8,9,-24);rimL.target.position.set(cam.position.x,0,0);
  if(tap>0){tap=Math.max(0,tap-D*1.6);const w=guide.root;tapR.position.set(w.position.x+.98,1.62,w.position.z+.15);tapR.quaternion.copy(cam.quaternion);tapR.scale.setScalar(.08+(1-tap)*.75);tapM.opacity=tap}else tapM.opacity=0;
  if(inside)cabin.update(D,t,{aspect:cam.aspect,shift:u,por,wide:down<.35,mouse,bank:still?0:Math.sin(t*.9)*.03*(1-down)});snap=false;k.tick(t,D,0);
  if(draw){ren.render(s,cam);if(inside){ren.autoClear=false;ren.clearDepth();ren.render(cabin.scene,cabin.cam);ren.autoClear=true}}}
 const pace=makePace(ren,size),loop=ms=>{if(dead)return;raf=requestAnimationFrame(loop);if(host.closest('.rest')){last=ms;return}if(last)pace(ms-last);const dt=Math.min(.05,(ms-last)/1000*tempo.rate);last=ms;step(dt)};await Promise.all([ren.compileAsync(s,cam),ren.compileAsync(cabin.scene,cabin.cam)]);raf=requestAnimationFrame(loop);
 return{land(){landing=true;return new Promise(r=>{landed=r})},call(){base=guide.root.position.x+(innerWidth<innerHeight?2.3:4.2);come=0;to=guide.root.position.x;G.point=0;return new Promise(r=>{coming=r})},board(){inside=true;guide.root.visible=false;track=null;screen.show(null)},rise(){rising=true;return new Promise(r=>{landed=r})},
  stepOut(){inside=false;landing=false;guide.root.visible=true;shot='pad';snap=true},
  walk(where,view=where){shot=view;track=null;to=(innerWidth<innerHeight&&TALL[where])||(STAND[where]??STOPS[where]);return new Promise(r=>{arrived=r})},view(n){shot=n;track=null;if(n==='app'&&innerWidth<innerHeight)to=TALL.app},
  follow(){const c=cars.filter(q=>q.dir>0&&q.v.o.position.y<1).sort((a,b)=>Math.abs(a.v.o.position.x-guide.root.position.x+3)-Math.abs(b.v.o.position.x-guide.root.position.x+3));track=c[0]},
  screen(x,page){active=x;screen.show(page)},hide(){screen.show(null)},page:()=>screen.page(),tap(){tap=1},heat(on){heatTo=on?1:0},vote(){voting=true;vote=0},clean(){cleanTo=1},
  wave(on){G.wave=on?1:0},point(on){G.point=on?1:0;cabin.G.point=on?1:0},talk(on){G.talk=on?1:0;cabin.G.talk=on?1:0},hold(on){held=on},
  advance(n){for(let i=1;i<=n;i++)step(1/30,i===n)},info:()=>({inside,down,x:guide.root.position.x,to,shot,busy:!!landed||!!arrived,page:screen.page(),clean,still,cars:cars.filter(q=>!q.gone).length}),
  dispose(){dead=true;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move);screen.dispose();fumes.dispose();cabin.dispose();k.dispose();clearParts();dropHalo();ren.dispose();ren.domElement.remove()}}}
const Q=new T.Quaternion(),C1=new T.Color('#ff7a3a'),C2=new T.Color('#6fe0c8');
