// The vehicles of the Carbon Pulse world. Each one carries a floating meter with its predicted carbon dioxide.
import * as T from 'three';
import {mergeGeometries,toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {canvasTex} from '../world/character';
export const TOP=420;
export const shade=v=>v<150?'#35e07f':v<225?'#d8e34a':v<300?'#ffb02e':'#ff4b3a';
// Side views: [x along the car, height]. The front is at +x. `belt` is where the windows start.
const KINDS={
 hybrid:{paint:'#2fd3c0',w:1.8,wheel:.36,axle:[-1.38,1.42],belt:.98,body:[[-2.2,.34],[-2.28,.8],[-2.1,1.08],[-1.3,1.02],[1.05,.98],[1.95,.8],[2.28,.62],[2.25,.34]],glass:[[-1.95,1.04],[-.95,1.55],[.1,1.6],[1.2,.98]]},
 compact:{paint:'#5a8cff',w:1.75,wheel:.36,axle:[-1.2,1.28],belt:.98,body:[[-1.95,.34],[-2,.95],[-1.75,1.03],[1,.99],[1.75,.84],[2,.64],[1.98,.34]],glass:[[-1.8,1],[-1.5,1.56],[.05,1.62],[1.1,.98]]},
 van:{paint:'#e8ecf5',w:1.95,wheel:.38,axle:[-1.5,1.5],belt:1.2,body:[[-2.35,.36],[-2.38,2.05],[-2.25,2.18],[.1,2.18],[.55,1.2],[1.75,1.02],[2.25,.78],[2.25,.36]],glass:[[.02,1.18],[.02,2.12],[.5,2.1],[1.55,1.1]]},
 suv:{paint:'#ff9f43',w:1.95,wheel:.43,axle:[-1.38,1.42],belt:1.18,body:[[-2.2,.44],[-2.25,1.15],[-2.05,1.24],[1,1.2],[1.95,1.06],[2.25,.82],[2.22,.44]],glass:[[-2.1,1.2],[-1.8,1.86],[.2,1.92],[1.12,1.2]]},
 pickup:{paint:'#e2483d',w:2.1,wheel:.48,axle:[-1.7,1.75],belt:1.26,body:[[-2.75,.54],[-2.78,1.3],[-.72,1.3],[-.7,1.26],[1.25,1.26],[2.45,1.16],[2.72,.9],[2.7,.54]],glass:[[-.75,1.24],[-.62,1.98],[.55,2],[1.35,1.24]]},
 sports:{paint:'#ffd21f',w:1.95,wheel:.39,axle:[-1.4,1.45],belt:.82,body:[[-2.2,.3],[-2.3,.82],[-1.9,.94],[-.9,.86],[.9,.8],[2,.62],[2.35,.46],[2.32,.3]],glass:[[-1.55,.88],[-.6,1.27],[.1,1.28],[1.15,.8]]},
 luxury:{paint:'#3a3358',w:2,wheel:.42,axle:[-1.65,1.75],belt:1.06,body:[[-2.6,.4],[-2.65,.95],[-2.45,1.1],[-1.5,1.12],[1.1,1.1],[2.35,1],[2.62,.8],[2.6,.4]],glass:[[-1.75,1.08],[-1.2,1.66],[.2,1.7],[1.15,1.08]]},
};
KINDS.truck={...KINDS.pickup,paint:'#8b5cf0'};KINDS.bigsuv={...KINDS.suv,paint:'#20242f',w:2.1,wheel:.47,body:KINDS.suv.body.map(([x,y])=>[x*1.14,y*1.09]),glass:KINDS.suv.glass.map(([x,y])=>[x*1.14,y*1.09]),axle:[-1.58,1.62],belt:1.28};
const plain=g=>{const o=g.index?g.toNonIndexed():g;for(const n of Object.keys(o.attributes))if(!['position','normal','color'].includes(n))o.deleteAttribute(n);return o};
const tint=(g,c)=>{const o=plain(g),n=o.attributes.position.count,a=new Float32Array(n*3),q=new T.Color(c);for(let i=0;i<n;i++)a.set([q.r,q.g,q.b],i*3);o.setAttribute('color',new T.BufferAttribute(a,3));return o};
// A side view with soft corners, pulled out to the width of the car; the windows lean inwards.
const slab=(pts,w,round,belt,top,soft=.24)=>{const s=new T.Shape(),n=pts.length;pts.forEach((p,i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n],cut=q=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.min(soft,l*.45)/l;return[p[0]+(q[0]-p[0])*m,p[1]+(q[1]-p[1])*m]},u=cut(a),v=cut(b);s[i?'lineTo':'moveTo'](...u);s.quadraticCurveTo(p[0],p[1],...v)});s.closePath();const g=new T.ExtrudeGeometry(s,{depth:w-round*2,bevelEnabled:true,bevelSize:round*.7,bevelThickness:round,bevelSegments:5,curveSegments:5});g.translate(0,0,-w/2+round);if(top){const p=g.attributes.position;for(let i=0;i<p.count;i++){const u=Math.max(0,(p.getY(i)-belt)/(top-belt));p.setZ(i,p.getZ(i)*(1-.2*u))}}return toCreasedNormals(g,.75)};
const store=new Map();
const parts=kind=>{if(store.has(kind))return store.get(kind);const K=KINDS[kind],R=K.wheel,box=(w,h,d,x,y,z,c)=>tint(new T.BoxGeometry(w,h,d).translate(x,y,z),c),top=Math.max(...K.glass.map(p=>p[1])),nose=Math.max(...K.body.map(p=>p[0])),tail=Math.min(...K.body.map(p=>p[0]));
 const roof=K.glass.filter(p=>p[1]>top-.12),rx0=roof[0][0],rx1=roof[roof.length-1][0];
 const paint=mergeGeometries([plain(slab(K.body,K.w,.13)),plain(new T.BoxGeometry(rx1-rx0+.1,.07,K.w*.76).translate((rx0+rx1)/2,top+.03,0)),...(kind==='van'?[]:[-.06].map(f=>{const x=(rx0+rx1)/2+f,g=slab([[x-.05,K.belt-.1],[x-.05,top+.02],[x+.06,top+.02],[x+.06,K.belt-.1]],K.w-.085,.04,K.belt,top,.02);return plain(g)}))]);
 const glass=plain(slab(K.glass,K.w-.12,.07,K.belt,top));
 const dark=[box(nose-tail-.3,.16,K.w-.1,(nose+tail)/2,K.body[0][1]+.02,0,'#14151d')];for(const x of K.axle)for(const z of[-1,1])dark.push(tint(new T.CylinderGeometry(R*1.2,R*1.2,.06,28).rotateX(1.571).translate(x,R+.03,z*(K.w/2-.01)),'#0c0d13'));if(kind==='pickup'||kind==='truck')dark.push(box(1.85,.05,K.w-.36,-1.72,1.31,0,'#15161f'));
 for(const z of[-1,1])dark.push(box(.16,.13,.2,K.glass[K.glass.length-1][0]-.3,K.belt+.12,z*(K.w/2+.06),'#22242f'));
 for(const z of[-1,1])for(const x of[(rx0+rx1)/2+.62,(rx0+rx1)/2-.42]){dark.push(box(.02,K.belt-K.body[0][1]-.3,.02,x,(K.belt+K.body[0][1])/2,z*(K.w/2+.004),'#20222c'));dark.push(box(.2,.045,.05,x-.24,K.belt-.16,z*(K.w/2+.01),'#d7dbe8'))}
 const y0=K.body[K.body.length-2][1]*.62+.28,lamp=[];for(const z of[-1,1]){lamp.push(box(.1,.13,.42,nose-.02,y0+.05,z*(K.w/2-.36),'#fff6d8'));lamp.push(box(.1,.14,.36,tail+.0,y0+.18,z*(K.w/2-.34),'#ff2f3f'))}
 const wheel=mergeGeometries([tint(new T.CylinderGeometry(R,R,.24,28).rotateX(1.571),'#16171f'),tint(new T.CylinderGeometry(R*.62,R*.62,.26,20).rotateX(1.571),'#c9cede'),...Array.from({length:5},(_,i)=>tint(new T.BoxGeometry(R*.17,R*1.12,.275).rotateZ(i*.628),'#4a4f63'))]);
 const q={K,top,nose,tail,paint,glass,dark:mergeGeometries(dark),lamp:mergeGeometries(lamp),wheel};store.set(kind,q);return q};
export const clearParts=()=>{store.forEach(q=>['paint','glass','dark','lamp','wheel'].forEach(n=>q[n].dispose()));store.clear()};
// The meter: a round dial with a needle, the number and the vehicle's name.
const angle=v=>Math.PI*(1.17-Math.min(1,v/TOP)*1.34);
const dial=(name,v)=>canvasTex(512,512,(c,W)=>{const m=W/2,y=232,r=176;c.beginPath();c.arc(m,y,214,0,7);c.fillStyle='rgba(8,12,26,.84)';c.fill();c.lineWidth=7;c.strokeStyle=shade(v);c.stroke();c.lineWidth=26;for(let i=0;i<42;i++){const q=i*10;c.strokeStyle=shade(q+5);c.globalAlpha=q<=v?1:.2;c.beginPath();c.arc(m,y,r,-angle(q),-angle(q+8.4));c.stroke()}c.globalAlpha=1;c.fillStyle='#dfe7ff';c.textAlign='center';c.font='600 25px Poppins';for(const q of[0,100,200,300,400]){const a=angle(q);c.fillText(q,m+Math.cos(a)*134,y-Math.sin(a)*134+9)}c.font='700 88px Poppins';c.fillStyle='#ffffff';c.fillText(v,m,y+108);c.font='600 30px Poppins';c.fillStyle=shade(v);c.fillText('g CO₂ / km',m,y+150);c.fillStyle='rgba(8,12,26,.9)';c.beginPath();c.roundRect(56,434,400,70,24);c.fill();c.fillStyle='#ffffff';let f=42;c.font=`700 ${f}px Poppins`;f*=Math.min(1,370/c.measureText(name).width);c.font=`700 ${f}px Poppins`;c.fillText(name,m,484)});
export function makeMeter(k,p,name,v,size){const o=k.group(0,0,0,p),t=dial(name,v),m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,toneMapped:false}),face=k.panel(o,size,size,m,0,0,0),hand=k.group(0,size*(.5-232/512),.02,o),nm=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,fog:false,toneMapped:false}),tri=new T.Shape();tri.moveTo(-size*.045,-size*.017);tri.lineTo(size*.255,0);tri.lineTo(-size*.045,size*.017);tri.closePath();const n=k.add(hand,new T.ShapeGeometry(tri),nm,0,0,0,false),cap=k.add(hand,new T.CircleGeometry(size*.034,20),nm,0,0,.004,false);face.renderOrder=20;n.renderOrder=20;cap.renderOrder=20;
 return{o,set(u,t0){hand.rotation.z=angle(v*u+(u>.98?Math.sin(t0*5.3+v)*4+Math.sin(t0*9.1)*2:0))},fade(a){m.opacity=a;nm.opacity=a;o.visible=a>.02}}}
export function makeVehicle(k,p,kind,facts,{size=2.1,lift=1.5}={}){const q=parts(kind),K=q.K,o=k.group(0,0,0,p),body=k.group(0,0,0,o),col=shade(facts.co2);
 const paint=k.own(K.paint,{roughness:.28,metalness:.5}),vc=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.2}),glow=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
 k.add(body,q.paint,paint);k.add(body,q.glass,k.own('#101a30',{roughness:.08,metalness:.7}));k.add(body,q.dark,vc);k.add(body,q.lamp,glow,0,0,0,false);
 const wheels=[];for(const x of K.axle)for(const z of[-1,1]){const w=k.add(body,q.wheel,vc,x,K.wheel,z*(K.w/2-.1),false);wheels.push(w)}
 const halo=k.panel(o,K.w*3.1,q.nose-q.tail+2.6,new T.MeshBasicMaterial({map:halo0(),color:col,transparent:true,opacity:.62,depthWrite:false,blending:T.AdditiveBlending}),(q.nose+q.tail)/2,.03,0);halo.rotation.set(-1.571,0,1.571);
 // a beam up to the meter and rings of signal round the aerial
 const top=q.top,h=top+lift+size/2;k.add(o,new T.CylinderGeometry(.018,.018,lift-.1,6),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.8,fog:false}),-.35,top+lift/2,0,false);
 const rings=[0,1].map(()=>{const m=new T.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}),r=k.add(o,new T.RingGeometry(.9,1,40),m,-.35,top+.12,0,false);r.rotation.x=-1.571;return[r,m]});
 const meter=makeMeter(k,o,facts.name,facts.co2,size);meter.o.position.set(-.35,h,0);let far=0;
 return{o,body,meter,facts,tail:q.tail,co2:facts.co2,col,update(t,D,speed,cam,u=1,still=false){far+=D*speed;for(const w of wheels)w.rotation.z=-far/K.wheel;body.position.y=still?0:Math.sin(t*9+facts.co2)*.012;meter.o.quaternion.copy(o.getWorldQuaternion(Q).invert()).multiply(cam.quaternion);meter.set(u,still?0:t);rings.forEach(([r,m],i)=>{const a=still?.5:(t*.7+i*.5+facts.co2*.01)%1;r.scale.setScalar(.15+a*1.25);m.opacity=(1-a)*.8})}}}
const Q=new T.Quaternion();
let haloTex=null;const halo0=()=>haloTex||(haloTex=canvasTex(64,64,c=>{const r=c.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(.5,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,64,64)}));
export const dropHalo=()=>{haloTex?.dispose();haloTex=null};
