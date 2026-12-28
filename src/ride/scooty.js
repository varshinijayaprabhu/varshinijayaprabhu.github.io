// The scooty, her helmet, and the traffic she meets on the way.
import * as T from 'three';
import {canvasTex} from '../world/character';
const TEAL='#1f9e95';
export function makeScooty(k,p){const o=k.group(0,0,0,p),lean=k.group(0,0,0,o),body=k.own(TEAL,{roughness:.25,metalness:.2}),dark=k.own('#23262e',{roughness:.7}),ch=k.metal('#d9dce2'),wheels=[];
 const wheel=(z,q=lean)=>{const w=k.group(0,.3,z,q);const t=k.add(w,new T.TorusGeometry(.225,.08,12,30),dark);t.rotation.y=1.571;const h=k.cyl(w,.15,.15,.1,ch,0,0,0,20);h.rotation.z=1.571;for(let i=0;i<5;i++)k.box(w,.11,.03,.26,dark,0,0,0,.01).rotation.x=i*.628;wheels.push(w);return w};
 wheel(-.72);const steer=k.group(0,0,.7,lean);steer.rotation.x=0;wheel(.06,steer);
 // floorboard, seat and body
 k.box(lean,.52,.09,.72,dark,0,.47,.2,.03);k.box(lean,.46,.14,1.0,body,0,.38,.02,.05);
 const back=new T.Shape([[-.62,0],[.3,0],[.42,.3],[.36,.42],[-.74,.42],[-.86,.24]].map(a=>new T.Vector2(...a)));for(const s of[1]){const g=new T.ExtrudeGeometry(back,{depth:.44*s,bevelEnabled:true,bevelSize:.05,bevelThickness:.06,bevelSegments:4});g.translate(0,0,-.22);g.rotateY(-1.571);k.add(lean,g,body,0,.44,-.42)}
 k.box(lean,.46,.13,1.18,'#3a2a24',0,.96,-.55,.06);k.box(lean,.4,.05,.3,ch,0,.95,-1.24,.02);k.box(lean,.3,.1,.05,'*#ff4b3c',0,.74,-1.3,.02);
 k.box(lean,.36,.15,.03,'#f7f7f2',0,.52,-1.31,.01);const pl=k.sign(lean,'VARSHINI',.34,.12,0,.52,-1.327,'#1b1b1b',null,.7);pl.rotation.y=Math.PI;
 // front shield, headlamp, handlebar and mirrors
 const sh=k.box(steer,.56,.86,.09,body,0,.86,-.06,.05);sh.rotation.x=-.24;k.box(steer,.2,.16,.42,body,0,.62,.08,.07);k.box(steer,.34,.24,.2,body,0,1.32,-.08,.07);k.cyl(steer,.09,.1,.08,'*#fff6cf',0,1.32,.05,20).rotation.x=1.571;
 const bar=k.cyl(steer,.022,.022,.92,ch,0,1.38,-.16,12);bar.rotation.z=1.571;for(const s of[-1,1]){const g=k.cyl(steer,.035,.035,.17,dark,s*.43,1.38,-.16,14);g.rotation.z=1.571;k.cyl(steer,.012,.012,.26,ch,s*.33,1.51,-.13,8).rotation.z=-s*.25;const m=k.ball(steer,.085,dark,s*.37,1.67,-.13,16);m.scale.set(1.15,.8,.35)}
 return{o,lean,steer,roll(d,turn){for(const w of wheels)w.rotation.x+=d/.3;steer.rotation.y=turn*.5;lean.rotation.z=-turn*.22}}}
export function makeHelmet(k,head){const h=k.group(0,.015,-.015,head),m=k.own('#e2513f',{roughness:.22});const g=new T.SphereGeometry(.565,40,20,0,6.2832,0,1.2);g.scale(1.03,.98,1.04);k.add(h,g,m);const r=k.ring(h,.535,.03,'#2a2c33',0,.205,0);r.rotation.x=1.571;r.scale.set(1.02,1.03,1);k.box(h,.5,.03,.2,'#2a2c33',0,.24,.6,.014).rotation.x=.18;for(const s of[-1,1])k.tube(h,[[s*.5,.2,.1],[s*.49,-.12,.16],[s*.3,-.43,.2]],.013,'#2a2c33');const st=k.box(h,.05,.02,1.05,'#ffd98a',0,.545,0,.01);st.visible=false;h.visible=false;return h}
// An auto-rickshaw, a city bus or a car, all facing +z
export function makeVehicle(k,p,kind,i=0){const o=k.group(0,0,0,p),dk='#20232b',gl=k.own('#2b3c52',{roughness:.12,metalness:.4});const wh=(x,z,r)=>{k.cyl(o,r,r,.24,dk,x,r,z,18).rotation.z=1.571};
 if(kind==='auto'){k.box(o,1.5,.75,2.5,'#1f7a3f',0,.72,-.1,.12);k.box(o,1.42,.14,2.3,'#f5c518',0,2.02,-.15,.07);k.box(o,1.4,.85,.12,'#f5c518',0,1.5,-1.3,.05);k.box(o,1.1,.8,.08,gl,0,1.5,.92,.04).rotation.x=-.2;k.box(o,1,.7,.5,'#1f7a3f',0,.75,1.2,.16);for(const s of[-1,1]){k.cyl(o,.03,.03,1.1,dk,s*.66,1.5,.7,8);k.cyl(o,.03,.03,1.1,dk,s*.66,1.5,-1.1,8);wh(s*.62,-.9,.28)}k.box(o,1.2,.12,.5,'#33251d',0,1.12,-.8,.05);wh(0,1.25,.28);k.ball(o,.1,'*#fff3c4',0,.95,1.47,10)}
 else if(kind==='bus'){k.box(o,2.6,2.7,9.6,i%2?'#2f6fc0':'#3a86d8',0,1.95,0,.18);k.box(o,2.64,.95,8.6,gl,0,2.35,-.1,.05);k.box(o,2.2,1.1,.1,gl,0,2.2,4.8,.05);k.box(o,2.66,.22,9.5,'#ffffff',0,1.45,0,.04);for(const z of[-3,3.1])for(const s of[-1,1])wh(s*1.2,z,.5);for(const s of[-1,1])k.box(o,.4,.2,.06,'*#fff3c4',s*.85,.95,4.82,.03)}
 else{k.box(o,1.8,.62,4,['#e9ecf1','#b9322c','#3d4a5f','#d8b36a'][i%4],0,.66,0,.2);k.box(o,1.6,.6,2.1,gl,0,1.2,-.2,.2);for(const z of[-1.25,1.25])for(const s of[-1,1])wh(s*.8,z,.33)}
 return o}
export const label=(k,p,text,w,h,x,y,z,fg='#ffffff',bg=null)=>{const t=canvasTex(1024,Math.max(48,Math.round(1024*h/w)),(c,W,H)=>{if(bg){c.fillStyle=bg;c.beginPath();c.roundRect(0,0,W,H,H*.22);c.fill()}let f=H*.62;c.font=`700 ${f}px Poppins`;const m=c.measureText(text).width;if(m>W*.9)f*=W*.9/m;c.font=`700 ${f}px Poppins`;c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W/2,H*.53)});return k.panel(p,w,h,new T.MeshBasicMaterial({map:t,transparent:true,fog:false}),x,y,z)};
