// The two gadgets from inside the black hole: a bamboo copter and an Anywhere Door, and the gift they come in.
import * as T from 'three';
import {rnd} from './nature';
export const DOOR={w:2.3,h:3.7};
// A small cap, a bamboo stem and two blades. Its foot is at the origin.
export function makeCopter(k,p){const o=k.group(0,0,0,p),foot=k.group(0,0,0,o),gold=k.own('#f2c230',{roughness:.4}),wood=k.own('#d9b36a',{roughness:.55});
 k.add(foot,new T.SphereGeometry(.13,28,14,0,6.284,0,1.571),gold).scale.y=.62;k.cyl(foot,.022,.026,.3,wood,0,.2,0,12);for(const y of[.14,.25])k.cyl(foot,.03,.03,.018,'#b98a3e',0,y,0,12);
 const rotor=k.group(0,.36,0,o);k.ball(rotor,.045,gold,0,0,0,16);for(const s of[-1,1]){const b=k.box(rotor,.5,.018,.11,gold,s*.28,0,0,.008);b.rotation.x=s*.24}
 const blur=k.add(rotor,new T.CircleGeometry(.54,40).rotateX(-1.571),new T.MeshBasicMaterial({color:'#ffe9a0',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}),0,.01,0,false);
 return{o,foot,rotor,update(t,on,still){rotor.rotation.y=still?0:t*(on?31:1.2);blur.material.opacity=on?.34:0}}}
// The door faces +z. `view` is what is seen through it.
export function makeDoor(k,p,view){const o=k.group(0,0,0,p),{w,h}=DOOR,pink=k.own('#ef6f9f',{roughness:.42}),deep=k.own('#d94f86',{roughness:.45}),gold=k.metal('#e8b84a');
 for(const s of[-1,1])k.box(o,.24,h+.24,.34,pink,s*(w/2+.12),(h+.24)/2,0,.05);k.box(o,w+.48,.26,.34,pink,0,h+.13,0,.05);k.box(o,w+.9,.12,.8,deep,0,.02,0,.03);
 const through=k.panel(o,w,h,view,0,h/2,0),leaf=k.group(-w/2,0,.06,o),L=k.group(w/2,0,0,leaf);k.box(L,w-.03,h-.04,.1,pink,0,h/2,0,.03);
 for(const z of[-.06,.06])for(const[y,q]of[[h*.72,1.35],[h*.27,1.25]]){k.box(L,w*.68,q,.03,deep,0,y,z,.02);k.box(L,w*.58,q-.24,.04,pink,0,y,z,.02)}for(const z of[-.13,.13]){k.ball(L,.095,gold,w*.4,h*.49,z,20);k.cyl(L,.05,.06,.08,gold,w*.4,h*.49,z*.6,16).rotation.x=1.571}
 // light that spills out while the door opens
 const glow=new T.MeshBasicMaterial({color:'#fff3c4',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false}),ring=k.panel(o,w+1.4,h+1.1,glow,0,h/2,-.2);ring.visible=false;
 const S=k.puffs(16,o);S.forEach(q=>{q.material.color.set('#ffe28a');q.material.blending=T.AdditiveBlending;q.material.opacity=0;q.scale.setScalar(.3)});
 return{o,through,show(grow,open,t,still){o.visible=grow>.01;const q=still?1:1+.12*Math.sin(Math.min(1,grow)*3.1416);o.scale.setScalar(Math.max(.001,grow*q));leaf.rotation.y=-open*1.95;through.visible=open>.01;
  S.forEach((s,i)=>{const u=((still?0:t*.35)+i/16)%1,a=i*2.4;s.position.set(Math.cos(a)*(w*.5+.4+u*.5),.3+((i*.37+u)%1)*h,.3+Math.sin(a)*.3);s.material.opacity=still?0:.75*Math.sin(u*3.14)*Math.min(1,grow)})}}}
// A golden box with a ribbon; its lid lifts off.
export function makeGift(k,p){const o=k.group(0,0,0,p),box=k.own('#6b4fd0',{roughness:.45}),gold=k.metal('#f0bd3f');k.box(o,1.3,1,1.3,box,0,0,0,.05);k.box(o,.24,1.02,1.33,gold,0,0,0,.02);k.box(o,1.33,1.02,.24,gold,0,0,0,.02);
 const lid=k.group(0,.55,0,o);k.box(lid,1.44,.24,1.44,box,0,0,0,.05);k.box(lid,.25,.26,1.47,gold,0,0,0,.02);k.box(lid,1.47,.26,.25,gold,0,0,0,.02);for(const s of[-1,1]){const b=k.add(lid,new T.TorusGeometry(.22,.06,10,30),gold,s*.2,.28,0);b.rotation.z=s*.6;b.scale.set(1,.72,1)}k.ball(lid,.09,gold,0,.18,0,16);
 const m=new T.MeshBasicMaterial({color:'#fff0b0',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),beam=k.add(o,new T.CylinderGeometry(1.5,.55,2.6,32,1,true),m,0,1.7,0,false);
 return{o,show(open){lid.position.set(open*.95,.55+open*.75,-open*.3);lid.rotation.z=-open*.9;m.opacity=open*.2;beam.visible=open>.01}}}
// Her resume in an envelope, closed with a purple seal. Faces +z.
export function makeEnvelope(k,p){const o=k.group(0,0,0,p),paper=k.own('#fbeed2',{roughness:.8}),side=k.own('#efd9ac',{roughness:.8,side:T.DoubleSide}),tri=(P,z,m)=>k.add(o,new T.ShapeGeometry(new T.Shape(P.map(a=>new T.Vector2(...a)))),m,0,0,z);k.box(o,1.02,.66,.03,paper,0,0,0,.012);tri([[-.5,.32],[0,-.03],[-.5,-.32]],.018,side);tri([[.5,.32],[.5,-.32],[0,-.03]],.018,side);tri([[-.5,-.32],[.5,-.32],[0,.06]],.021,paper);tri([[-.5,.32],[.5,.32],[0,-.07]],.024,k.own('#e6c98f',{roughness:.8,side:T.DoubleSide}));k.cyl(o,.075,.08,.02,'#7a5cc9',0,-.05,.034,32).rotation.x=1.571;k.sign(o,'V',.08,.095,0,-.05,.046,'#ffffff',null,.8);k.sign(o,'My resume',.62,.12,0,-.235,.026,'#4b2fa8',null,.72);return o}
export const drift=(i,n,z0,z1,t)=>{const u=(rnd(i)+t)%1;return z0+(z1-z0)*u};
