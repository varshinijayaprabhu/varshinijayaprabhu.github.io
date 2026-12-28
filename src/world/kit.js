// Small building kit shared by every world: shapes, signs, frames and clean-up.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {canvasTex} from './character';
export const GAP=17;
export const PAL=['#d95d4e','#3f7fc4','#f0b04a','#5aa677','#7a5cc9','#efe3d0'];
// Small web copies of the certificates and photos live in /public/world.
const small=url=>encodeURI('/world'+url.replace(/\.\w+$/,'.webp'));
export function makeKit(g,index){
 const mats=new Map(),spins=[],acts=[];let gone=false;
 // Colours: '#hex' is a normal surface, '*#hex' glows.
 const mat=c=>{if(typeof c!=='string')return c;if(!mats.has(c))mats.set(c,c[0]==='*'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.6}));return mats.get(c)};
 const k={g,
  own:(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.6,...o}),
  metal:c=>new T.MeshStandardMaterial({color:c,metalness:.75,roughness:.28}),
  add(p,geo,m,x=0,y=0,z=0,shadow=true){const o=new T.Mesh(geo,mat(m));o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;p.add(o);return o},
  group(x=0,y=0,z=0,p=g){const o=new T.Group();o.position.set(x,y,z);p.add(o);return o},
  box:(p,w,h,d,m,x,y,z,r=.05)=>k.add(p,new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1)),m,x,y,z),
  cyl:(p,a,b,h,m,x,y,z,n=36)=>k.add(p,new T.CylinderGeometry(a,b,h,n),m,x,y,z),
  ball:(p,r,m,x,y,z,n=24)=>k.add(p,new T.SphereGeometry(r,n,Math.round(n*.75)),m,x,y,z),
  ring:(p,r,t,m,x,y,z,arc=6.284)=>k.add(p,new T.TorusGeometry(r,t,12,48,arc),m,x,y,z),
  tube:(p,pts,r,m)=>k.add(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),32,r,8),m),
  panel:(p,w,h,m,x,y,z)=>k.add(p,new T.PlaneGeometry(w,h),m,x,y,z,false),
  // Text on a flat sign; it shrinks to fit the sign.
  sign(p,text,w,h,x,y,z,fg='#ffffff',bg=null,size=.62){const tex=canvasTex(1024,Math.max(32,Math.round(1024*h/w)),(c,W,H)=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H)}const L=text.split('\n');let f=H*size/L.length;c.font=`700 ${f}px Poppins`;const most=Math.max(...L.map(l=>c.measureText(l).width));if(most>W*.9)f*=W*.9/most;c.font=`700 ${f}px Poppins`;c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';L.forEach((l,i)=>c.fillText(l,W/2,H/2+(i-(L.length-1)/2)*f*1.25))});return k.panel(p,w,h,new T.MeshBasicMaterial({map:tex,transparent:!bg}),x,y,z)},
  draw:(p,w,h,x,y,z,f)=>k.panel(p,w,h,new T.MeshBasicMaterial({map:canvasTex(1024,Math.round(1024*h/w),f)}),x,y,z),
  shell(floor,wall,trim){k.add(g,new T.BoxGeometry(GAP,.2,24),k.own(floor,{roughness:.8}),0,-.1,5.5,false);k.add(g,new T.BoxGeometry(GAP,12,.3),k.own(wall,{roughness:.9}),0,5.9,-4.2,false);if(trim)k.box(g,GAP,.28,.12,trim,0,.14,-4,.03)},
  rug(c1,c2,x=0,z=.2,r=2.7){k.cyl(g,r,r,.04,c1,x,.02,z,64);k.cyl(g,r*.85,r*.85,.045,c2,x,.022,z,64)},
  books(p,x,y,z,w,cs=PAL){let a=0,i=0;while(a<w-.1){const t=.07+((i*37)%5)*.018,h=.36+((i*53)%6)*.03;k.add(p,new T.BoxGeometry(t,h,.3),cs[(i*7+3)%cs.length],x+a+t/2,y+h/2,z,false);a+=t+.008;i++}},
  // A picture in a frame, sized to the image's own shape. With legs it stands on an easel.
  frame(url,x,y,z,{w=2.6,h=2.2,wood='#4c2b1a',legs=false,inner=null,p=g}={}){const o=k.group(x,y,z,p);if(legs)for(const s of[-1,1]){const l=k.box(o,.09,y+h*.3,.09,wood,s*w*.27,-(y-h*.3)/2,-.14);l.rotation.z=s*.07}
   new T.TextureLoader().load(small(url),t=>{if(gone)return t.dispose();t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const a=t.image.width/t.image.height,W=Math.min(w,h*a),H=W/a;if(inner){k.box(o,W+.15,H+.15,.09,wood,0,0,0,.02);k.box(o,W+.05,H+.05,.1,inner,0,0,0,.01)}else k.box(o,W+.2,H+.2,.1,wood,0,0,0);k.panel(o,W,H,new T.MeshBasicMaterial({map:t}),0,0,.06)});return o},
  cert:(stop,o={})=>k.frame(stop.more.image,o.x??.95,o.y??2.1,o.z??-2.3,{legs:true,...o}),
  plant(x,z,s=1,pot='#f28b62'){const o=k.group(x,0,z);o.scale.setScalar(s);k.cyl(o,.26,.19,.4,pot,0,.2,0);for(let i=0;i<9;i++){const l=k.ball(o,.2,'#4ea567',Math.cos(i*2.4)*.2,.62+(i%3)*.16,Math.sin(i*2.4)*.18,14);l.scale.set(.55,1.5,.5);l.rotation.z=-Math.cos(i*2.4)*.6}return o},
  laptop(x,y,z,s,text,fg='#baf6ff',bg='#251a63',p=g){const o=k.group(x,y,z,p);o.scale.setScalar(s);const al=k.metal('#c9cde2');k.box(o,3.5,.14,2.1,al,0,.1,0,.06);k.box(o,3.1,.02,.95,'#2a2d47',0,.175,-.2,.01);for(let r=0;r<4;r++)for(let q=0;q<13;q++)k.add(o,new T.BoxGeometry(.19,.04,.17),'#51567c',-1.34+q*.223,.19,-.55+r*.22,false);const c=k.group(0,.16,-1.05,o);c.rotation.x=-.16;k.box(c,3.5,2.25,.1,al,0,1.12,0);k.sign(c,text,3.26,2.02,0,1.13,.06,fg,bg,.34);return o},
  screen(x,y,z,w,h,f,p=g){k.box(p,w+.14,h+.14,.09,'#23263a',x,y,z);return k.draw(p,w,h,x,y,z+.055,f)},
  gear(p,r,m,x,y,z,n=10){const o=k.group(x,y,z,p);k.ring(o,r*.72,r*.2,m,0,0,0);k.cyl(o,r*.2,r*.2,.2,m,0,0,0).rotation.x=1.571;for(let i=0;i<n;i++){const a=i/n*6.283;const b=k.box(o,r*.26,r*.26,.2,m,Math.cos(a)*r,Math.sin(a)*r,0,.03);b.rotation.z=a}for(let i=0;i<3;i++){const b=k.box(o,r*1.4,r*.14,.1,m,0,0,0,.02);b.rotation.z=i*1.047}return o},
  // Soft puffs used for steam and smoke.
  puffs(n,p=g){const tex=canvasTex(128,128,c=>{const r=c.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=12;i++)r.addColorStop(i/12,`rgba(255,255,255,${Math.pow(1-i/12,1.8)})`);c.fillStyle=r;c.fillRect(0,0,128,128)});return Array.from({length:n},()=>{const o=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));p.add(o);return o})},
  spin:f=>spins.push(f),onAct:f=>acts.push(f),
  act(){acts.forEach(f=>f())},
  tick(t,dt,held){spins.forEach(f=>f(t,dt,held))},
  // The ring the guide walks through, on this world's left edge.
  gate(){const c=['#ffd166','#ff9b42','#5ee0c0','#ff7b9c'][index%4],o=k.group(-GAP/2,0,.2);o.rotation.y=1.571;k.add(o,new T.TorusGeometry(1.75,.13,14,64),'#3b2a86',0,1.65,0);for(const z of[-.12,.12])k.add(o,new T.TorusGeometry(1.75,.05,10,64),'*'+c,0,1.65,z,false);k.add(g,new T.BoxGeometry(.5,12,1.2),'#3b2a86',-GAP/2,5.9,-3.7)},
  dispose(){gone=true;const M=new Set(mats.values());g.traverse(o=>{if(!o.isSprite)o.geometry?.dispose();if(o.material)[].concat(o.material).forEach(m=>M.add(m))});M.forEach(m=>{m.map?.dispose();m.dispose()})}};
 return k}
