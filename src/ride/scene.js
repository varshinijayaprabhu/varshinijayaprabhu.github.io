// The scooty ride: her parking, the road from Hoodi, and a walk around the tech park, laid out on the real map.
import * as T from 'three';
import {tempo} from '../world/narrate';
import {makePace} from '../planet/pace';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {C,barWindow,goldPlate,hipRoof,leafMat,palmGeo,pillar,shrubGeo} from '../intro/heritage';
import {canvasTex,makeGuide} from '../world/character';
import {makeKit} from '../world/kit';
import {makeRemote,makeShip} from '../space/ship';
import {BUILDINGS,METRO,ROADS,ROUTE} from './area';
import {label,makeHelmet,makeScooty,makeVehicle} from './scooty';
const FL=3.7,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=(a,b,r)=>a+(b-a)*Math.min(1,r),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const lineD=(x,z,P)=>{let d=1e9;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[e,f]=P[i],L=(e-a)**2+(f-b)**2||1,t=clamp(((x-a)*(e-a)+(z-b)*(f-b))/L,0,1);d=Math.min(d,Math.hypot(x-a-t*(e-a),z-b-t*(f-b)))}return d};
const pairs=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i],a[i+1]]);return r};
// A path with distance along it, and gently rounded corners
function track(pts,round=7){let P=pts;if(round){P=[pts[0]];for(let i=1;i<pts.length-1;i++){const[a,b,c]=[pts[i-1],pts[i],pts[i+1]],u=Math.hypot(a[0]-b[0],a[1]-b[1]),v=Math.hypot(c[0]-b[0],c[1]-b[1]),r=Math.min(round,u/2.1,v/2.1),A=[b[0]+(a[0]-b[0])*r/u,b[1]+(a[1]-b[1])*r/u],D=[b[0]+(c[0]-b[0])*r/v,b[1]+(c[1]-b[1])*r/v];for(let j=0;j<=6;j++){const t=j/6,s=1-t;P.push([s*s*A[0]+2*s*t*b[0]+t*t*D[0],s*s*A[1]+2*s*t*b[1]+t*t*D[1]])}}P.push(pts.at(-1))}
 const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const len=L.at(-1);
 return{len,at(d){d=clamp(d,0,len);let i=1;while(i<P.length-1&&L[i]<d)i++;const t=(d-L[i-1])/(L[i]-L[i-1]||1),a=P[i-1],b=P[i];return{x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,h:Math.atan2(b[0]-a[0],b[1]-a[1])}}}}
const ROAD=track(pairs(ROUTE)),STAGE=3000;// her parking is far to the north, out of sight of the road
export const LEGS={one:[105,430],two:[ROAD.len-640,ROAD.len-16],gate:ROAD.len-275};
// Where she stands in the tech park
const SPOTS={hop:[30,31],crescent:[61,45],tower:[60,41],fountain:[14,49.5],plaza:[-26,47],door:[-7,31]};
export async function createRide(host,{onMove,onButton}={}){
 await Promise.all(['700 40px Poppins','600 40px Poppins'].map(f=>document.fonts.load(f)));
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=Math.min(innerWidth,innerHeight)<600;
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,small?1.3:1.5));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.toneMapping=T.NeutralToneMapping;host.append(ren.domElement);
 const s=new T.Scene(),pm=new T.PMREMGenerator(ren),room=new RoomEnvironment();s.environment=pm.fromScene(room,.04).texture;room.dispose();pm.dispose();s.environmentIntensity=.4;s.background=canvasTex(8,512,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#69b1e6');g.addColorStop(.55,'#bfe2f5');g.addColorStop(1,'#f3efe0');c.fillStyle=g;c.fillRect(0,0,W,H)});s.fog=new T.Fog('#d9e8ec',150,520);
 const cam=new T.PerspectiveCamera(46,1,.15,900),sun=new T.DirectionalLight('#fff0d8',2.5),sky=new T.HemisphereLight('#f2f8ff','#c4b798',1.6);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:160});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;s.add(sun,sun.target,sky);
 const g=new T.Group();s.add(g);const k=makeKit(g,0),vc=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide});
 const legA=ROAD.at(LEGS.one[0]),near=(x,z,m)=>{for(let d=LEGS.one[0];d<LEGS.one[1]+140;d+=25){const p=ROAD.at(d);if(Math.hypot(p.x-x,p.z-z)<m)return true}for(let d=LEGS.two[0]-20;d<ROAD.len;d+=25){const p=ROAD.at(d);if(Math.hypot(p.x-x,p.z-z)<m)return true}return false};
 // ground and streets
 const ground=k.add(g,new T.PlaneGeometry(5200,2400).rotateX(-1.571),k.own('#b9c08a',{roughness:1}),-900,-.06,100,false);ground.renderOrder=-1;
 const ribbon=(pts,w,y,off=0)=>{const pos=[],idx=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;pos.push(p[0]+nx*(off-w/2),y,p[1]+nz*(off-w/2),p[0]+nx*(off+w/2),y,p[1]+nz*(off+w/2));if(i){const q=i*2;idx.push(q-2,q-1,q,q-1,q+1,q)}});const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(pos,3));m.setIndex(idx);m.computeVertexNormals();return m};
 const seg=(d0,d1,st=4)=>{const r=[];for(let d=d0;d<=d1;d+=st){const p=ROAD.at(d);r.push([p.x,p.z])}return r};
 const roads=ROADS.map(([w,...a])=>({w,p:pairs(a)})),flat=(L,m)=>{const o=new T.Mesh(mergeGeometries(L),m);o.receiveShadow=true;g.add(o);return o};const two=c=>k.own(c,{roughness:.95,side:T.DoubleSide});
 flat(roads.map(r=>ribbon(r.p,r.w+3.4,.0)),two('#c9bfa8'));flat(roads.map((r,i)=>ribbon(r.p,r.w,.03+i*.0002)),two('#565a62'));flat([ribbon(seg(0,ROAD.len),6.4,.056)],two('#565a62'));
 {const L=[];for(const[a,b]of[LEGS.one,LEGS.two])for(let d=a-30;d<Math.min(b+120,LEGS.gate+20);d+=9)L.push(ribbon(seg(d,d+3.5,1.7),.16,.07));flat(L,two('#f4f1e4'))}
 // ordinary buildings share two meshes: walls with drawn windows, and roofs
 const winTex=canvasTex(512,512,(c,W)=>{c.fillStyle='#ffffff';c.fillRect(0,0,W,W);const n=4,q=W/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){c.fillStyle='#e2ddd2';c.fillRect(i*q+22,j*q+26,q-44,q-48);c.fillStyle=(i*3+j*5)%4?'#5f7f98':'#87a9bd';c.fillRect(i*q+28,j*q+32,q-56,q-60);c.fillStyle='#f6f3ec';c.fillRect(i*q+q/2-2,j*q+32,4,q-60);c.fillStyle='rgba(60,50,40,.16)';c.fillRect(i*q,j*q+q-8,q,6)}});winTex.wrapS=winTex.wrapT=T.RepeatWrapping;
 const walls=(list,fl=3.4,bay=3.3)=>{const P=[],N=[],U=[],Q=[],col=new T.Color();for(const{o,h,c,y=0}of list){let A=0;o.forEach((p,i)=>{const q=o[(i+1)%o.length];A+=p[0]*q[1]-q[0]*p[1]});const sg=A>0?1:-1;col.set(c);let u=0;o.forEach((p,i)=>{const q=o[(i+1)%o.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<.1)return;const n=[(q[1]-p[1])/l*sg,0,-(q[0]-p[0])/l*sg],nb=Math.max(1,Math.round(l/bay)),u0=u/4,u1=(u+nb)/4;u+=nb;const v=(h/fl)/4;for(const[a,yy,uu,vv]of[[p,y,u0,0],[q,y,u1,0],[q,y+h,u1,v],[p,y,u0,0],[q,y+h,u1,v],[p,y+h,u0,v]]){P.push(a[0],yy,a[1]);N.push(...n);U.push(uu,vv);Q.push(col.r,col.g,col.b)}})}const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(P,3));m.setAttribute('normal',new T.Float32BufferAttribute(N,3));m.setAttribute('uv',new T.Float32BufferAttribute(U,2));m.setAttribute('color',new T.Float32BufferAttribute(Q,3));return m};
 const roof=(o,y)=>new T.ShapeGeometry(new T.Shape(o.map(p=>new T.Vector2(p[0],-p[1])))).rotateX(-1.571).translate(0,y,0);
 const all=BUILDINGS.map(([kind,lv,a],i)=>({kind,lv,i,o:pairs(a)})),mark=Object.fromEntries(all.filter(b=>typeof b.kind==='string').map(b=>[b.kind,b])),plain=all.filter(b=>typeof b.kind==='number'&&near(b.o[0][0],b.o[0][1],260));
 const tint=[['#f3dcc0','#f7efe2','#e9c7a4','#dfe7ea','#f1d3c4','#f5e3a6','#cfe0d2'],['#dfe6ec','#eceff1','#c9d8e4','#e8dfd2'],['#f6efe2','#efe2d0','#f4e8d8']];
 const W0=plain.map(b=>({o:b.o,h:b.lv*3.4+.6,c:tint[b.kind][b.i%tint[b.kind].length]}));const wm=new T.Mesh(walls(W0),new T.MeshStandardMaterial({map:winTex,vertexColors:true,roughness:.85,side:T.DoubleSide}));wm.receiveShadow=true;wm.castShadow=true;g.add(wm);flat(W0.map(w=>roof(w.o,w.h)),two('#b8b0a4'));
 // office fronts drawn like the real campus: sunshade grids, blue glass, brick-red end walls
 const front=(fn,rx=1,ry=1)=>{const t=canvasTex(512,512,fn);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t};
 const grid=front((c,W)=>{c.fillStyle='#f7f5ef';c.fillRect(0,0,W,W);const q=W/4;for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle='#4a5866';c.fillRect(i*q+9,j*q+26,q-18,q-42);c.fillStyle='#8fb4cd';c.fillRect(i*q+30,j*q+46,q-39,q-62);c.fillStyle='rgba(40,40,50,.25)';c.fillRect(i*q+9,j*q+26,q-18,14)}});
 const bands=front((c,W)=>{c.fillStyle='#f3f2ee';c.fillRect(0,0,W,W);const q=W/4;for(let j=0;j<4;j++){const G=c.createLinearGradient(0,j*q,0,j*q+q);G.addColorStop(0,'#6ea3c8');G.addColorStop(1,'#a8d0e6');c.fillStyle=G;c.fillRect(0,j*q+20,W,q-46);c.fillStyle='#e9eef0';for(let i=0;i<8;i++)c.fillRect(i*W/8,j*q+20,4,q-46)}});
 const mosaic=front((c,W)=>{const cs=['#a9cfe2','#7fb1cf','#d6e6ea','#8d7a68','#5d93b8','#c3b7a4','#eef4f4'];for(let i=0;i<32;i++)for(let j=0;j<8;j++){c.fillStyle=cs[Math.floor(rnd(i*13+j*47)*cs.length)];c.fillRect(i*W/32,j*W/8,W/32-1.5,W/8-4)}c.fillStyle='#dfe3e2';for(let j=0;j<8;j++)c.fillRect(0,j*W/8+W/8-7,W,7)});
 const M=t=>new T.MeshStandardMaterial({map:t,vertexColors:true,roughness:.5,side:T.DoubleSide}),big=(b,h,t,fl,bay,c='#ffffff')=>{const m=new T.Mesh(walls([{o:b.o,h,c}],fl,bay),M(t));m.castShadow=m.receiveShadow=true;g.add(m);flat([roof(b.o,h)],two('#cfcabf'));return m},brick=k.own('#a4503c',{roughness:.85});
 big(mark.crescent,12*FL,mosaic,FL*2,3);big(mark.enda,16*FL,grid,FL,3.2);big(mark.endb,16*FL,grid,FL,3.2);big(mark.hotel,34,grid,3.4,3.4);big(mark.hall,17,bands,4.2,4);big(mark.park,24,front((c,W)=>{c.fillStyle='#dcd6c8';c.fillRect(0,0,W,W);c.fillStyle='#6d6a64';for(let j=0;j<4;j++)c.fillRect(0,j*W/4+34,W,W/4-66)}),3.2,6);
 const slab=(x,z,w,d,h)=>k.box(g,w,h,d,brick,x,h/2,z,.1);slab(321.5,177,3,48,64);slab(299,201.5,46,3,64);slab(96,-106,3,50,64);
 // the mall
 big(mark.mall,21,front((c,W)=>{c.fillStyle='#e9e2d6';c.fillRect(0,0,W,W);const cs=['#f4ede1','#e3d3bb','#9cc3d6','#f8f4ec','#d8a184','#efe5d6','#b9d3dc'];for(let i=0;i<8;i++)for(let j=0;j<4;j++){c.fillStyle=cs[(i*3+j*5)%7];c.fillRect(i*W/8+5,j*W/4+6,W/8-10,W/4-12)}}),5.2,6);
 k.box(g,34,4.6,.6,'#ffffff',-20,16.5,59.4,.2);label(k,g,'Nexus Shantiniketan',32,4,-20,16.5,59.05,'#8c2f5f').rotation.y=Math.PI;{const p=k.group(-93.5,14,88,g);p.rotation.y=-1.72;k.box(p,30,4.4,.6,'#ffffff',0,0,0,.2);label(k,p,'Nexus Shantiniketan',28,3.8,0,0,.34,'#8c2f5f')}
 // Tower C, sixteen storeys, seen best from the plaza on its south side
 const H=16*FL,tc=k.group(-7.5,0,4,g),fy=n=>n*FL;{const side=(w,ry,x,z,t,n)=>{const q=t.clone();q.needsUpdate=true;q.repeat.set(n,4);const m=k.panel(tc,w,H,new T.MeshStandardMaterial({map:q,roughness:.45}),x,H/2,z);m.rotation.y=ry;m.receiveShadow=true};k.box(tc,74.6,H-.2,35.6,'#eceae4',0,H/2-.1,0,.1);
  side(75,0,0,18,bands,4);side(75,Math.PI,0,-18,grid,6);side(36,1.571,37.5,0,grid,3);side(36,-1.571,-37.5,0,grid,3);
  for(const[x,w]of[[-34,7],[33.5,8]]){k.box(tc,w,H+4.5,2.2,brick,x,(H+4.5)/2,17.6,.1)}k.box(tc,4.4,H+4.5,37.5,brick,-37.6,(H+4.5)/2,0,.1);k.box(tc,60,1.1,4,brick,0,H+3.9,16.6,.1);
  k.box(tc,30,.5,9,'#f7f5ef',0,5.3,22,.15);for(const x of[-13.5,-4.5,4.5,13.5])k.cyl(tc,.4,.4,5.2,'#e9e4da',x,2.6,25.4,20);k.box(tc,26,4.9,.3,k.own('#79add0',{roughness:.1,metalness:.3}),0,2.45,18.2,.05);for(let i=0;i<9;i++)k.box(tc,.14,4.9,.4,'#e9eef0',-13+i*3.25,2.45,18.3,.02);k.box(tc,14,1.7,.4,'#7c2f22',0,6.5,26.2,.1);label(k,tc,'TOWER C',12,1.5,0,6.5,26.45,'#ffe3a0');
  label(k,tc,'TOWER C',6.2,2,-34,H-3,18.8);label(k,tc,'C',5.6,6,33.5,H-4,18.8)}
 // the eleventh floor lights up when she points at it
 const glow=new T.MeshBasicMaterial({color:'#ffcf5a',transparent:true,opacity:0}),sign=label(k,tc,'Bandhan Technologies, 11th floor',38,4.4,0,fy(11)+FL/2,19.4,'#3b2410','#ffe08a');sign.visible=false;sign.material.opacity=0;
 // plaza with its fountain
 k.add(g,new T.BoxGeometry(112,.12,27),k.own('#e3d6bd',{roughness:.9}),-4,.02,45.5,false);for(let i=0;i<15;i++)k.add(g,new T.BoxGeometry(.14,.02,27),'#c9b894',-56+i*7.5,.09,45.5,false);
 k.panel(tc,59.5,FL-.5,glow,0,fy(11)+FL/2,18.16);
 const FX=6,FZ=42;k.cyl(g,4.6,4.8,.75,'#cdbfa5',FX,.4,FZ,56);k.cyl(g,4.15,4.15,.1,k.own('#69b9d8',{roughness:.08,metalness:.1}),FX,.74,FZ,56);k.cyl(g,.45,.7,1.7,'#d9ccb4',FX,1,FZ,24);k.add(g,new T.CylinderGeometry(1.5,.5,.4,36),'#d9ccb4',FX,1.95,FZ);const drops=[];{const w=new T.MeshBasicMaterial({color:'#eefaff',transparent:true,opacity:.8});for(let i=0;i<70;i++){const m=k.add(g,new T.SphereGeometry(.07,6,5),w,0,0,0,false);drops.push(m)}}k.spin(t=>drops.forEach((m,i)=>{const a=(i%14)/14*6.283,u=(t*.75+i*.137)%1,o=i<56;m.position.set(FX+Math.cos(a)*(o?.4+u*3:u*.3),(o?2.1+u*2.6-u*u*4.1:2.1+u*3.4-u*u*3.6),FZ+Math.sin(a)*(o?.4+u*3:u*.3))}));
 for(const x of[-44,-30,-16,28,42])for(const z of[36.5,54.5]){k.box(g,3.2,.7,1.6,'#c9b99b',x,.4,z,.1);k.box(g,2.9,.16,1.3,'#4c3525',x,.74,z,.02)}
 for(const x of[-37,-23,21,35]){k.box(g,2.6,.12,.7,C.wood,x,.62,54.6,.03);k.box(g,2.6,.6,.1,C.wood,x,1.02,54.95,.03);for(const q of[-1,1])k.box(g,.1,.6,.6,'#3b3f47',x+q*1.1,.3,54.6,.02)}
 {const m=leafMat(),sg=shrubGeo();for(const x of[-44,-30,-16,28,42])for(const z of[36.5,54.5])for(const q of[-.9,0,.9]){const o=new T.Mesh(sg,m);o.position.set(x+q,.72,z);o.scale.setScalar(1.25);o.rotation.y=x+q*3;o.castShadow=true;g.add(o)}}
 // the entrance wall, and the little temple beside the road
 {const p=k.group(-128,0,143.5,g);p.rotation.y=.23;for(const x of[-5.4,5.4])k.box(p,1.5,6,1.7,'#d9b98c',x,3,0,.06);k.box(p,13.6,1,2.2,'#e3c79c',0,6.3,0,.08);k.box(p,9.4,3,.9,'#c79a6b',0,1.9,0,.05);k.box(p,8.4,2,.3,'#4b4038',0,2,.4,.03);label(k,p,'Prestige Shantiniketan',7.8,1.4,0,2,.58,'#ffffff')}
 {const o=mark.temple.o,x=o.reduce((a,p)=>a+p[0],0)/o.length,z=o.reduce((a,p)=>a+p[1],0)/o.length,p=k.group(x,0,z,g);k.box(p,6,3.4,6,'#f7e2b4',0,1.7,0,.08);k.box(p,6.8,.4,6.8,'#c8472f',0,3.5,0,.05);for(let i=0;i<4;i++)k.box(p,4.4-i*.95,1,4.4-i*.95,['#f0b43c','#e77f3b','#f0b43c','#e77f3b'][i],0,4.2+i*.95,0,.06);k.ball(p,.42,k.metal(C.brass),0,8.3,0);k.cyl(p,.03,.16,.7,k.metal(C.brass),0,8.9,0);k.box(p,1.7,2.4,.2,'#7a3a1e',0,1.3,3.02,.04)}
 // trees that shade the road
 const canopy=(()=>{const L=[],T1=new T.Color(),part=(q,c)=>{q=q.index?q.toNonIndexed():q;q.deleteAttribute('uv');T1.set(c);const n=q.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){const v=.82+.3*clamp((q.attributes.position.getY(i)-4)/4,0,1);a.set([T1.r*v,T1.g*v,T1.b*v],i*3)}q.setAttribute('color',new T.BufferAttribute(a,3));return q};return leaf=>{const P=[part(new T.CylinderGeometry(.2,.36,4.4,8).translate(0,2.2,0),'#8a6a50')];for(const[x,z,a]of[[1.4,.4,-.6],[-1.2,.9,.6],[.1,-1.3,0]])P.push(part(new T.CylinderGeometry(.09,.18,2.6,6).rotateZ(a).rotateX(z*.3).translate(x*.55,4.6,z*.5),'#8a6a50'));for(const[x,y,z,r]of[[0,6.7,0,2.3],[2,6.1,.6,1.8],[-1.9,6.2,.9,1.9],[.3,6,-2,1.8],[-.6,5.9,2.1,1.6],[1.4,6.9,-1,1.6]])P.push(part(new T.IcosahedronGeometry(r,1).scale(1.15,.62,1.15).translate(x,y,z),leaf));return mergeGeometries(P)}})();
 {const inPoly=(x,z,o,m)=>{let c=false,d=1e9;for(let i=0,j=o.length-1;i<o.length;j=i++){const[a,b]=o[i],[e,f]=o[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c;const L=(e-a)**2+(f-b)**2||1,t=clamp(((x-a)*(e-a)+(z-b)*(f-b))/L,0,1);d=Math.min(d,Math.hypot(x-a-t*(e-a),z-b-t*(f-b)))}return c||d<m};
  const spot=[],ok=(x,z)=>!roads.some(r=>lineD(x,z,r.p)<r.w/2+1.5)&&!all.some(b=>inPoly(x,z,b.o,1.8))&&!METRO.some(m=>lineD(x,z,pairs(m))<7)&&!(x>-62&&x<54&&z>28&&z<60)&&Math.hypot(x+128,z-143)>13&&!(x>53&&x<92&&z>22&&z<58);
  for(const[a,b]of[LEGS.one,LEGS.two])for(let d=a-60;d<b+130;d+=13)for(const q of[-1,1]){const p=ROAD.at(d),r=q*(7.6+rnd(d+q)*2.4)+(q<0?-0:0),x=p.x+Math.cos(p.h)*r,z=p.z-Math.sin(p.h)*r;for(const e of[0,11])if(ok(x+Math.cos(p.h)*q*e,z-Math.sin(p.h)*q*e)){spot.push([x+Math.cos(p.h)*q*e,z-Math.sin(p.h)*q*e]);break}}
  for(let i=0;i<130;i++){const x=-150+rnd(i)*470,z=-150+rnd(i+300)*300;if(ok(x,z))spot.push([x,z])}
  const m4=new T.Object3D();[['#5f9b46',i=>i%6>1],['#79ad4f',i=>i%6===1],['#e58fb4',i=>i%6===0]].forEach(([c,f])=>{const L=spot.filter((_,i)=>f(i)),I=new T.InstancedMesh(canopy(c),vc,L.length);L.forEach(([x,z],i)=>{const q=.85+rnd(x+z)*.55;m4.position.set(x,0,z);m4.scale.set(q,q*(.9+rnd(x)*.3),q);m4.rotation.y=rnd(z)*6.3;m4.updateMatrix();I.setMatrixAt(i,m4.matrix)});I.castShadow=I.receiveShadow=true;I.frustumCulled=false;g.add(I)})}
 // the Purple Line at Hoodi
 const drive=seg(0,ROAD.len,6),blocked=(x,z,m)=>roads.some(q=>lineD(x,z,q.p)<q.w/2+m)||lineD(x,z,drive)<4.6+m;
 const train=k.group(0,0,0,g),rail=[];{const conc=k.own('#d3cfc4',{roughness:.9});for(const a of METRO){const P=pairs(a);if(P.length<2)continue;const Q=track(P,0);rail.push(Q);const pts=[];for(let d=0;d<=Q.len;d+=8){const p=Q.at(d);pts.push([p.x,p.z])}const top=ribbon(pts,4.8,10.2),bot=ribbon(pts,4.8,9.1);flat([top,bot],two('#cbc7bc'));const edge=[];for(const o of[-2.4,2.4])for(let i=1;i<pts.length;i++){const[x,z]=pts[i-1],[u,v]=pts[i],l=Math.hypot(u-x,v-z),m=new T.BoxGeometry(.22,1.9,l+.1);m.rotateY(Math.atan2(u-x,v-z));m.translate((x+u)/2-(v-z)/l*o,10.05,(z+v)/2+(u-x)/l*o);edge.push(m)}if(edge.length)flat(edge,conc);for(let d=6;d<Q.len;d+=27){const p=Q.at(d);if(!near(p.x,p.z,300))continue;if(blocked(p.x,p.z,1.2))continue;k.cyl(g,.85,.95,8.6,conc,p.x,4.3,p.z,18);const b=k.box(g,4.6,1,1.6,conc,p.x,8.75,p.z,.1);b.rotation.y=p.h}}
  let best=null;rail.forEach(q=>{for(let d=0;d<q.len;d+=6){const p=q.at(d),e=Math.hypot(p.x+1841,p.z-189);if(!best||e<best.e)best={e,p,q,d}}});const st=k.group(best.p.x,0,best.p.z,g);st.rotation.y=best.p.h;k.box(st,17,1.2,92,'#d8d3c6',0,8.4,0,.1);k.box(st,17.6,.5,92,'#eceae2',0,16.6,0,.1);k.box(st,18,.9,93,'#7a3fa0',0,17.2,0,.1);for(const x of[-8.4,8.4]){k.box(st,.3,2.4,92,'#eceae2',x,10.4,0,.05);for(let i=0;i<9;i++){k.cyl(st,.25,.25,7.8,'#eceae2',x,12.8,-44+i*11,10);const wx=best.p.x+Math.cos(best.p.h)*x*.8+Math.sin(best.p.h)*(i*11-44),wz=best.p.z-Math.sin(best.p.h)*x*.8+Math.cos(best.p.h)*(i*11-44);if(!blocked(wx,wz,1))k.cyl(st,.7,.7,8,conc,x*.8,4,-44+i*11,14)}const sgn=k.group(x*1.045,13.4,0,st);sgn.rotation.y=x>0?1.571:-1.571;for(const q of[-28,0,28]){k.box(sgn,17,3,.2,'#7a3fa0',q,0,0,.08);label(k,sgn,'Hoodi Metro Station',15.6,2.5,q,0,.14)}}for(const z of[-1,1]){const e=k.group(0,7.1,z*46.9,st);e.rotation.y=z>0?0:Math.PI;k.box(e,17.4,2.9,.3,'#7a3fa0',0,0,0,.08);label(k,e,'Hoodi Metro Station',15.4,2.4,0,0,.19)}
  for(let i=0;i<6;i++){const c=k.group(0,0,0,train);k.box(c,2.7,3.2,14,'#e8eaee',0,1.9,0,.3);k.box(c,2.76,1,12.6,'#26303c',0,2.35,0,.1);k.box(c,2.78,.45,14,'#7a3fa0',0,1.2,0,.1)}const Q=best.q;let u=0;k.spin((t,dt)=>{u=(u+dt*13)%(Q.len+170);train.children.forEach((c,i)=>{const p=Q.at(u-i*14.6);c.visible=u-i*14.6>7&&u-i*14.6<Q.len-7;c.position.set(p.x,10.25,p.z);c.rotation.y=p.h})})}
 // traffic on the other side of the road
 const lane=[];for(let d=0;d<ROAD.len;d+=10){const p=ROAD.at(d);let best=0,bd=1.6;for(let q=7.5;q<20;q+=1.5){const x=p.x-Math.cos(p.h)*q,z=p.z+Math.sin(p.h)*q,e=Math.min(...roads.filter(o=>o.w===9).map(o=>lineD(x,z,o.p)));if(e<bd){bd=e;best=q}}lane.push(best)}
 const jam=['auto','car','bus','auto','car','auto','bus','car','auto','car'].map((q,i)=>({o:makeVehicle(k,g,q,i),i,v:q==='bus'?9:11}));
 // people in the plaza
 const folk=k.group();{const cs=['#4f7fc4','#d97b5a','#7bae6b','#f0c454','#9a6cc0','#5fb3b0'];for(let i=0;i<7;i++){const o=k.group(0,0,0,folk);k.cyl(o,.26,.42,1.25,cs[i%6],0,.95,0,16);k.cyl(o,.13,.13,.5,'#33384a',.12,.25,0,8);k.cyl(o,.13,.13,.5,'#33384a',-.12,.25,0,8);k.ball(o,.3,['#c98d63','#a86f4a','#e0b08a'][i%3],0,1.85,0,16);const h=k.ball(o,.32,'#1d1512',0,1.93,-.05,16);h.scale.set(1,.85,.95);k.box(o,.16,.22,.03,'#ffffff',0,1.1,.42,.01);const z=[34.5,57,35.5,52.5,33.6,56,51.5][i],a=-52+i*13;k.spin(t=>{const u=(t*(.9+i*.06)+i*9)%60,b=u<30;o.position.set(a+(b?u:60-u)*1.1-8,Math.abs(Math.sin(t*6+i))*.06,z);o.rotation.y=b?1.571:-1.571})}}
 // her parking, beside the house
 {const p=k.group(0,0,-STAGE,g);k.add(p,new T.PlaneGeometry(260,200).rotateX(-1.571),k.own('#8fb35c',{roughness:1}),0,-.02,0,false);k.add(p,new T.BoxGeometry(17,.08,16),k.own('#cdb391',{roughness:.95}),1,.0,2,false);k.add(p,new T.BoxGeometry(260,.06,9),k.own('#5b5f67',{roughness:.95}),0,.0,15,false);for(let i=0;i<20;i++)k.add(p,new T.BoxGeometry(3.4,.02,.16),'#f4f1e4',-60+i*6.4,.04,15,false);
  k.box(p,30,6.2,.4,k.own(C.lime,{roughness:.95}),0,3.1,-6.4,.04);k.box(p,30,.9,.5,'#b14b36',0,.45,-6.35,.03);barWindow(k,p,-8.6,3,-6.12,1.7,1.7,0,'*#ffe9b8');barWindow(k,p,9.4,3,-6.12,1.7,1.7,0,'*#ffe9b8');hipRoof(k,p,0,-9,33,8,6.1,3,24);goldPlate(k,p,-4.9,3.9,-6.15,2.1,.95);
  for(const x of[-2.7,5.9])for(const z of[-4.6,1.4])pillar(k,p,x,z,3.9,0,1.15);hipRoof(k,p,1.6,-1.6,10.4,8,3.9,1.7,5);k.box(p,3.2,.72,.12,C.dark,1.6,3.45,2.05,.04);k.box(p,3.32,.84,.09,k.metal(C.brass),1.6,3.45,2.0,.04);k.sign(p,'My parking',2.9,.56,1.6,3.45,2.13,'#ffd97a');k.box(p,3.2,.72,.04,C.dark,1.6,3.45,1.95,.02);k.sign(p,'Ride safe',2.9,.56,1.6,3.45,1.92,'#ffd97a').rotation.y=Math.PI;
  const lm=leafMat(),pg=palmGeo(),sg=shrubGeo();for(const[x,z,q]of[[-11.6,-2.6,1.25],[12,-3.4,1.4],[-17,3,1.5],[18,4.6,1.2]]){const m=new T.Mesh(pg,lm);m.position.set(x,0,z);m.scale.setScalar(q);m.rotation.y=x;m.castShadow=true;p.add(m)}for(let i=0;i<20;i++){const m=new T.Mesh(sg,lm);m.position.set(i<10?-9-(i%5)*1.5:9.5+(i%5)*1.5,0,i%10<5?-4.6:6.4);m.scale.setScalar(1.3+rnd(i)*.7);m.rotation.y=i;m.castShadow=true;p.add(m)}for(const x of[-6.4,8.4]){k.plant(x,-4.4,1.4,C.tile);k.plant(x*1.02,2.6,1.2,C.tile)}}
 const bike=makeScooty(k,g),guide=makeGuide(),G=guide.S;s.add(guide.root);const helmet=makeHelmet(k,guide.head);
 // the strange remote, and the ship it calls
 const remote=makeRemote(k,g),ship=makeShip(k,g),RP=[-23.5,49.9];remote.o.visible=ship.o.visible=false;const shipLight=new T.PointLight('#a8fff4',0,40,1.2);s.add(shipLight);const fog0=s.fog.color.clone(),fog1=new T.Color('#141736'),flat0=new T.Quaternion().setFromEuler(new T.Euler(-1.45,0,.5)),tilt=new T.Quaternion().setFromEuler(new T.Euler(-.22,-.18,.05)),hv=new T.Vector3(),hq=new T.Quaternion(),smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};let hand=0,handTo=0,ab=-1,hx=0,hz=0;
 // --- what is happening now
 let mode='parking',bx=1.6,bz=-STAGE-.6,bh=.0,dist=LEGS.one[0],goal=dist,speed=0,top=16,mounted=0,mountTo=0,held=false,done=null,walkP=null,wd=0,px=-6.6,pz=-STAGE+3.4,yaw=.5,face=null,shot='meet',beckon=0,litTo=0,lit0=0,turn=0,head=0,clock=0,dead=false,raf=0,last=0,up=null,snap=true;
 const mouse={x:0,y:0},eye=new T.Vector3(),look=new T.Vector3(),wE=new T.Vector3(),wL=new T.Vector3(),fin=()=>{const f=done;done=null;f?.()};
 const size=()=>{const w=innerWidth,h=innerHeight;ren.setSize(w,h);cam.aspect=w/h;up=null;cam.updateProjectionMatrix()};size();const move=e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1};addEventListener('resize',size);addEventListener('pointermove',move);
 let fov=46;
 function step(dt,draw=true){clock+=dt;const t=clock,por=innerWidth<innerHeight,D=held?0:dt;
  // the scooty
  if(mode==='ride'){const left=goal-dist,want=held||left<=0?0:Math.min(top,1.6+Math.sqrt(left*2*5));if(still&&!held&&left>0)dist=goal;speed=ease(speed,want,dt*(want<speed?2.6:.9));const m=Math.min(speed*dt,Math.max(0,left));dist+=m;const p=ROAD.at(dist),q=ROAD.at(dist+5);turn=ease(turn,clamp(wrap(q.h-p.h)*1.4,-.6,.6),dt*4);head=snap?p.h:head+wrap(p.h-head)*Math.min(1,dt*5);bx=p.x+Math.cos(head)*1.3;bz=p.z-Math.sin(head)*1.3;bh=head;bike.roll(m,turn);if(done&&goal-dist<.4){dist=goal;fin()}onMove?.(bx,bz,head)}
  else{speed=0;turn=ease(turn,0,dt*4);bike.roll(0,turn)}
  bike.o.position.set(bx,0,bz);bike.o.rotation.y=bh;
  // getting on and off
  const was=mounted;mounted=still?mountTo:clamp(mounted+Math.sign(mountTo-mounted)*D*1.1,0,1);if(done&&was!==mounted&&mounted===mountTo)fin();const mt=mounted*mounted*(3-2*mounted);
  // walking
  let going=false;if(walkP&&!mountTo){const m=still?walkP.len:Math.min(walkP.len-wd,Math.min(4.6,1+(walkP.len-wd)*1.9,1+wd*2.5)*D);going=m>0;wd+=m;const p=walkP.at(wd);px=p.x;pz=p.z;G.phase+=m*2.35;if(going)yaw+=wrap(p.h-yaw)*Math.min(1,dt*7);if(wd>=walkP.len-1e-3){walkP=null;fin()}}
  if(!going&&face!==null)yaw+=wrap(face-yaw)*Math.min(1,dt*5);
  const sx=bx-Math.sin(bh)*.42,sz=bz-Math.cos(bh)*.42,y=.17*mt+Math.sin(mounted*Math.PI)*.55;const A=ab<0?-1:still?Math.min(ab,4.6):ab,rise=smooth(3.9,7,A);if(ab>=0)ab+=D;if(done&&ab>(still?5:10.4))fin();guide.root.position.set(px+(sx-px)*mt,y+rise*8.2+(mode==='ride'&&speed>1?Math.sin(t*17)*.006:0),pz+(sz-pz)*mt);guide.root.rotation.set(0,yaw+wrap(bh-yaw)*mt,0);if(mt===1)guide.root.rotation.z=-turn*.22;if(rise>0&&!still){guide.root.rotation.y+=rise*3.4;guide.root.rotation.z=Math.sin(t*2.3)*.16*Math.min(1,rise*5)}guide.root.scale.setScalar(1-.75*smooth(6.3,7.2,A));guide.root.visible=A<7.2;
  G.sit=mt*.94;G.ride=mt;helmet.visible=mounted>.25&&mode!=='park';beckon=Math.max(0,beckon-D);G.wave=ease(G.wave,beckon>0||rise>0?1:0,dt*6);G.walk=ease(G.walk,going?1:rise>0?.35:0,dt*10);if(rise>0&&!still)G.phase+=D*7;G.point=ease(G.point,(shot==='tower'||shot==='crescent')&&!going?1:0,dt*4);G.lx=ease(G.lx,mode==='ride'?(shot==='side'?-.9:Math.sin(t*.35)>.75?-.8:0):mouse.x*.5,dt*3);G.ly=ease(G.ly,mode==='ride'?0:mouse.y*.4,dt*4);guide.update(dt,t,still);
  if(mt>0)guide.head.rotation.y*=1;
  lit0=ease(lit0,litTo,dt*2.4);glow.opacity=lit0*(.55+.2*Math.sin(t*3));sign.visible=lit0>.02;sign.material.opacity=lit0;sign.scale.setScalar(.8+lit0*.2);
  // other traffic keeps to its own side, ahead of and behind the scooty
  if(mode==='ride'){const span=300,lim=LEGS.gate-10;for(const c of jam){let d=dist+160-((t*c.v*(held?1:1)+c.i*30+dist*.0)%span);c.o.visible=d>4&&d<lim;if(!c.o.visible)continue;const p=ROAD.at(d);const i=Math.floor(d/10),q0=lane[i],q1=lane[i+1]||q0,near2=q0&&q1&&Math.abs(q0-q1)<3;if(!near2){c.o.visible=false;continue}const r=-(q0+(q1-q0)*(d/10-i))-(c.i%2?1.7:-1.7);c.o.position.set(p.x+Math.cos(p.h)*r,0,p.z-Math.sin(p.h)*r);c.o.rotation.y=p.h+Math.PI}}else for(const c of jam)c.o.visible=false;
  // the visitor's view
  const gx=guide.root.position.x,gz=guide.root.position.z,fwd=(a,x,yy,z,o)=>o.set((mode==='ride'||shot==='seat'?bx:gx)+Math.cos(a)*x+Math.sin(a)*z,yy,(mode==='ride'||shot==='seat'?bz:gz)-Math.sin(a)*x+Math.cos(a)*z);let wf=por?60:46,rate=2.6;
  if(shot==='meet'){wE.set(gx+(por?1.2:2.4),2.3,gz+(por?8.6:7.4));wL.set(gx+(por?.9:2.5),1.75,gz-1)}
  else if(shot==='mount'){wE.set(bx+(por?3.2:4.4),2.2,bz+(por?7.6:6.2));wL.set(bx-(por?0:.4),1.45,bz)}
  else if(shot==='seat'||shot==='back'){const a=mode==='ride'?head:bh,sw=mode==='ride'?Math.sin(t*.23)*.5:0;fwd(a,-(2.15+sw)*(por?.6:1),3,-(por?5.4:4.6),wE);fwd(a,.35*(por?0:1),2.05,6,wL);rate=mode==='ride'?30:2.4}
  else if(shot==='side'){fwd(head,-(por?2.6:3.1),2.35,-(por?4.4:2.6),wE);fwd(head,.2,1.95,1.6,wL);rate=30}
  else if(shot==='walk'){const a=walkP?yaw:yaw;const q=walkP?walkP.at(wd+2):{h:a};wE.set(gx-Math.sin(q.h)*(por?6.6:5.6)+Math.cos(q.h)*-2,2.7,gz-Math.cos(q.h)*(por?6.6:5.6)+Math.sin(q.h)*2);wL.set(gx+Math.sin(q.h)*3,1.95,gz+Math.cos(q.h)*3);rate=2}
  else if(shot==='crescent'){wE.set(gx-(por?6.4:5.6),2.6,gz+(por?2.6:3.6));wL.set(gx+30,por?7.4:4.6,gz-(por?7:3));rate=1.8}
  else if(shot==='tower'){wE.set(gx+(por?13:10),2.4,gz+(por?4.2:2.6));wL.set(18,por?21:17,por?17:15);wf=por?74:60;rate=1.7}
  else if(shot==='floor'){wE.set(34,por?30:33,por?112:86);wL.set(-6,por?38:39,22);wf=por?56:40;rate=.95}
  else if(shot==='talk'){wE.set(gx+(por?1:2.3)+(still?0:Math.sin(t*.13)*.9),2.35+(still?0:Math.sin(t*.09)*.18),gz+(por?7.6:5.8)+(still?0:Math.cos(t*.11)*.5));wL.set(gx+(por?0:.9),por?1.9:1.95,gz-1);rate=2.2}
  else if(shot==='drop'){wE.set(RP[0]-.1,2.3,RP[1]+(por?3:2.5));wL.set(RP[0],.1,RP[1]-.1);rate=1.7}
  else if(shot==='hand'){wE.set(RP[0]-.2,2.3,RP[1]+2.7);wL.set(gx+(por?.85:1.5),1.85,gz);rate=2}
  else if(shot==='sky'){const q=smooth(.7,2.2,A),up2=smooth(8,10.4,A),over=smooth(7.1,8.2,A);wE.set(RP[0]-.2,2.3+up2*8.6,RP[1]+2.7);wL.set(hx+(por?.85-.35*q:1.1*(1-q))+(RP[0]-.2-hx)*over,1.85+q*(por?2.6:1.9)+smooth(4.2,6.6,A)*4.4+over*4.5,hz+(RP[1]+2.2-hz)*over);wf=(por?60:46)+q*(por?18:24);rate=over>0?3.2:2.6}
  if(snap||still)rate=1e3;const r=Math.min(1,dt*rate);
  if(rate===30){eye.copy(wE);look.lerp(wL,snap?1:Math.min(1,dt*30))}else{eye.lerp(wE,r);look.lerp(wL,r)}snap=false;fov=still?wf:ease(fov,wf,dt*1.8);if(Math.abs(cam.fov-fov)>.02){cam.fov=fov;cam.updateProjectionMatrix()}
  cam.position.copy(eye);if(!still)cam.position.y+=-mouse.y*.08;if(A>=0&&!still&&!held){const j=A<1.1?.05*(1-A/1.1):A>3.4?.012:.004;cam.position.x+=Math.sin(t*61)*j;cam.position.y+=Math.sin(t*53+1)*j}cam.lookAt(look);const u=Math.round(innerHeight*(por?.1:innerHeight<500?.15:.09));if(u!==up){up=u;cam.setViewOffset(innerWidth,innerHeight,0,u,innerWidth,innerHeight)}
  sun.position.set(gx-34,62,gz+44);sun.target.position.set(gx,0,gz);const fr=shot==='floor'||shot==='tower'?60:mode==='ride'?30:20;if(sun.shadow.camera.right!==fr){Object.assign(sun.shadow.camera,{left:-fr,right:fr,top:fr,bottom:-fr});sun.shadow.camera.updateProjectionMatrix()}
  // the remote on the ground, then in the visitor's hand
  hand=still?handTo:clamp(hand+Math.sign(handTo-hand)*D*1.05,0,1);const hs=smooth(0,1,hand),drop=.17*smooth(.7,1.7,A)+smooth(7.2,8.4,A);if(done&&handTo===1&&hand===1&&ab<0)fin();if(remote.o.visible){remote.o.scale.setScalar(1.15);cam.updateMatrixWorld();hv.set((por?.25:.34)+(por?.03:.22)*smooth(.7,1.7,A),-.15-drop*1.6,por?-1.95:-1.5).applyMatrix4(cam.matrixWorld);hq.copy(cam.quaternion).multiply(tilt);remote.o.position.set(RP[0]+(hv.x-RP[0])*hs,.14+(hv.y-.14)*hs,RP[1]+(hv.z-RP[1])*hs);remote.o.quaternion.copy(flat0).slerp(hq,hs);remote.update(t,A>=0&&A<.5,still);if(hand===1&&onButton){remote.o.updateMatrixWorld();remote.btn.getWorldPosition(hv).project(cam);onButton((hv.x+1)/2,(1-hv.y)/2)}}
  // the ship comes down, takes her, then the visitor
  const dark=A<0?0:smooth(0,1.6,A);sun.intensity=2.5*(1-.84*dark);sky.intensity=1.6*(1-.62*dark);s.environmentIntensity=.4*(1-.45*dark);s.backgroundIntensity=1-.86*dark;s.fog.color.copy(fog0).lerp(fog1,dark);if(A>=0){const c=1-Math.pow(1-clamp((A-.7)/2.6,0,1),3),o=smooth(7.1,8.3,A),on=smooth(3.3,3.9,A),X=hx+(RP[0]-.2-hx)*o,Z=hz+(RP[1]+2.3-hz)*o;ship.o.visible=A>.7;ship.o.position.set(X+(1-c)*52,12.6+(1-c)*46+(still?0:Math.sin(t*1.7)*.12),Z-(1-c)*62);ship.o.rotation.z=(1-c)*.45;ship.update(t,on,ship.o.position.y-1.1,still);shipLight.position.set(X,ship.o.position.y-3.5,Z);shipLight.intensity=on*150+c*25}
  k.tick(still?1:t,still?0:dt,0);if(draw)ren.render(s,cam)}
 const pace=makePace(ren,size),loop=ms=>{if(dead)return;raf=requestAnimationFrame(loop);if(host.closest('.rest')){last=ms;return}if(last)pace(ms-last);const dt=Math.min(.05,(ms-last)/1000*tempo.rate);last=ms;const q=tempo.rate>1?4:1;for(let i=1;i<=q;i++)step(dt,i===q)};
 const wait=f=>new Promise(r=>{done=r;f()}),path=(...n)=>{walkP=track([[px,pz],...n],2.5);wd=0;face=null};
 // compile everything once so the ride does not stutter when the street appears
 {const p=legA;cam.position.set(p.x,3,p.z);cam.lookAt(p.x+20,3,p.z-10);await ren.compileAsync(s,cam)}raf=requestAnimationFrame(loop);
 return{
  toScooty(){shot='mount';return wait(()=>path([bx-1.9,-STAGE+2.2],[bx-1.25,-STAGE-.5]))},
  mount(){shot='seat';face=0;return wait(()=>{mountTo=1})},
  start(leg){mode='ride';mountTo=mounted=1;shot='back';dist=goal=LEGS[leg][0];speed=leg==='two'?14:5;snap=true;done=null},
  drive(to,v=16){top=v;return wait(()=>{goal=to})},
  view(v){shot=v},floor(on){litTo=on?1:0;shot=on?'floor':'talk'},
  hopOff(){mode='park';px=bx-1.6*Math.cos(bh);pz=bz+1.6*Math.sin(bh)+1.2;shot='walk';return wait(()=>{mountTo=0})},
  walkTo(name,then){shot='walk';return wait(()=>path(...(name==='plaza'?[[30,51],SPOTS.fountain,SPOTS.plaza]:[SPOTS[name]]))).then(()=>{if(then)shot=then;face=then==='tower'?1.3:then==='crescent'?-1:.15})},
  // she is simply there: a cut, without any walking
  stand(name,then){mode='park';mounted=mountTo=0;[px,pz]=SPOTS[name];walkP=null;done=null;shot=then;yaw=face=then==='tower'?1.3:then==='crescent'?-1:.15;snap=true},
  // after the last story: she walks ahead, and the visitor sees something on the ground
  plaza(){mode='park';mounted=mountTo=0;[px,pz]=SPOTS.plaza;walkP=null;done=null;const p=ROAD.at(LEGS.two[1]);bx=p.x+Math.cos(p.h)*1.3;bz=p.z-Math.sin(p.h)*1.3;bh=p.h;yaw=face=.15;litTo=lit0=0;hand=handTo=0;ab=-1;shot='talk';snap=true},
  walkAhead(){remote.o.visible=true;return wait(()=>path([-26.5,43.5],[-25.2,40.6]))},
  lookDown(){shot='drop';folk.visible=false},
  pickUp(){shot='hand';return wait(()=>{handTo=1})},
  comeBack(){return wait(()=>path([-25.2,42.6],[-24.9,45])).then(()=>{face=.12})},
  abduct(){walkP=null;done=null;face=.12;hx=px;hz=pz;shot='sky';return wait(()=>{ab=0})},
  turnTo(a){face=a},call(v=2){beckon=v},talk(v){G.talk=v?1:0},hold(v){held=v},LEGS,
  advance(n){for(let i=1;i<=n;i++)step(1/30,i===n)},info:()=>({ab,hand,mode,shot,dist,len:ROAD.len,mounted,busy:!!done,speed,at:[Math.round(guide.root.position.x),Math.round(guide.root.position.z)],lit0,...ren.info.render,geo:ren.info.memory.geometries,tex:ren.info.memory.textures}),
  dispose(){dead=true;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move);k.dispose();s.background.dispose();ren.dispose();ren.domElement.remove()}}}
