// Inside the black hole: a slow tunnel of light where books, pencils and graduation caps drift past.
import * as T from 'three';
import {canvasTex} from '../world/character';
import {makeKit} from '../world/kit';
import {makeCopter,makeDoor,makeGift} from './gadgets';
import {rnd} from './nature';
const clamp=v=>Math.max(0,Math.min(1,v)),soft=v=>{const t=clamp(v);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
export function makeTunnel(env,{still}){
 const s=new T.Scene(),g=new T.Group(),k=makeKit(g,0);s.add(g);s.environment=env;s.environmentIntensity=.5;s.background=new T.Color('#0a0520');const key=new T.DirectionalLight('#fff0dc',2.1);key.position.set(-3,5,8);s.add(key,new T.HemisphereLight('#c9b8ff','#5a2f7a',1.5));
 const U={t:{value:0}},tube=new T.Mesh(new T.CylinderGeometry(9,9,150,64,1,true).rotateX(1.571),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,vertexShader:'varying vec2 u;varying float z;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);z=-q.z;gl_Position=projectionMatrix*q;}',
  fragmentShader:`uniform float t;varying vec2 u;varying float z;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,w),b=mod(i.x+1.,w);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}
  void main(){float y=u.y*22.+t*.55,x=u.x+u.y*1.5+t*.012;float a=n(vec2(x*8.,y),8.),b=n(vec2(x*24.,y*2.3+a*2.),24.),c=n(vec2(x*90.,y*.7),90.);float w=.5+.5*sin(x*37.699+a*5.);
  vec3 o=mix(vec3(.05,.02,.16),vec3(.25,.10,.55),a);o+=vec3(.75,.24,.62)*pow(w,4.)*b*.8;o+=vec3(1.,.66,.26)*pow(c,9.)*1.7;o+=vec3(.3,.6,1.)*pow(b,4.)*.7;float far=smoothstep(12.,95.,z);o=mix(o,vec3(1.,.93,.78),pow(far,1.6));gl_FragColor=vec4(o,1.);\n#include <colorspace_fragment>\n}`}));tube.position.z=-50;tube.frustumCulled=false;g.add(tube);
 // things from school days, floating by
 const cols=['#d95d4e','#3f7fc4','#f0b04a','#5aa677','#7a5cc9'],things=Array.from({length:26},(_,i)=>{const o=k.group(),q=i%3,c=cols[i%5];if(q===0){k.box(o,.9,.2,.66,c,0,0,0,.03);k.box(o,.84,.14,.62,'#fff7e2',.05,0,.03,.01)}else if(q===1){k.cyl(o,.07,.07,.9,'#f3c23c',0,0,0,6);k.cyl(o,.07,.005,.2,'#e8c79a',0,-.55,0,6);k.cyl(o,.072,.072,.14,'#ef7f97',0,.5,0,6)}else{k.box(o,.95,.05,.95,'#262342',0,.12,0,.01);k.cyl(o,.3,.32,.24,'#262342',0,0,0,24);k.ball(o,.05,'#f0b04a',0,.17,0,10);k.cyl(o,.012,.012,.4,'#f0b04a',.42,-.05,.42,6)}o.traverse(m=>m.castShadow=false);return o});
 const dust=canvasTex(32,32,c=>{const r=c.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,32,32)}),D=new Float32Array(900);for(let i=0;i<300;i++){const a=rnd(i)*6.28,r=2+rnd(i+.5)*6.4;D.set([Math.cos(a)*r,Math.sin(a)*r,rnd(i+9)*-80+8],i*3)}const P=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(D,3)),new T.PointsMaterial({size:.13,map:dust,color:'#ffe9b8',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));P.frustumCulled=false;g.add(P);
 const gift=makeGift(k,g),mine=makeCopter(k,g),yours=makeCopter(k,g),plain=new T.MeshBasicMaterial({color:'#fff6d8'}),door=makeDoor(k,g,plain);const v=new T.Vector3();
 let stage=0,a=0,b=0,c=0,d=0,e=0;const near=D=>(still?1:D);
 return{scene:s,k,stage(n){stage=n},info:()=>({stage,open:b}),
  update(t,D,{head,cam,por}){U.t.value=still?0:t;things.forEach((o,i)=>{const w=rnd(i+3)*6.28,r=4.2+rnd(i+8)*3,z=-78+((rnd(i)*86+(still?0:t*3.4))%86);o.position.set(Math.cos(w+t*.03)*r,Math.sin(w+t*.03)*r+1.5,z);o.rotation.set(t*.3+i,t*.24+i*2,i);const f=Math.min(1,(z+78)/14)*Math.min(1,Math.max(0,(3-z)/6));o.scale.setScalar(Math.max(.001,f))});P.position.z=still?0:(t*2)%8;
   // 1: the gift floats in and opens; 2: the copters go to her and to you; 3: the door; 4: everything is packed away
   const G=por?[1.05,-.1]:[1.9,.55];a=Math.min(1,a+near(D/2.6)*(stage>=1));b=Math.min(1,b+near(D/.9)*(stage>=2));c=Math.min(1,c+near(D/2.3)*(stage>=2&&b>=.6));e=Math.max(0,Math.min(1,e+near(D/1)*(stage===3?1:-1)));
   const q=soft(a),hide=1-soft(d=Math.min(1,d+near(D/.8)*(stage>=4)));gift.o.position.set(mix(5,G[0],q),mix(4,G[1],q)+(still?0:Math.sin(t*1.3)*.07),mix(-46,-.6,q));gift.o.rotation.set(.16,.5+(1-q)*5+(still?0:Math.sin(t*.6)*.12),0);gift.o.scale.setScalar(Math.max(.001,(por?.72:1)*hide));gift.show(soft(b));gift.o.visible=a>0;
   const u=soft(c);for(const[m,to,s2]of[[mine,head,1.12],[yours,v.set(cam.position.x,cam.position.y+.62,cam.position.z-2.2),1.25]]){m.o.visible=b>.3&&(c<1||m===mine);const x=gift.o.position,r=Math.sin(u*3.1416);m.o.visible&&(m.foot.visible=true);m.o.position.set(mix(x.x,to.x,u),mix(x.y+.3,to.y,u)+r*.9,mix(x.z,to.z,u)+r*.6);m.o.scale.setScalar(mix(.5,s2,u));m.update(t,c>=1&&stage>=4||u<1&&u>0,still)}
   const f=soft(e);door.show(f*.42,0,t,still);door.o.position.set(G[0],mix(G[1]+.4,G[1]+1.15,f),-.3);door.o.rotation.y=-.35+(still?0:Math.sin(t*.9)*.1)},
  worn:()=>c>=1,dispose(){k.dispose();dust.dispose()}}}
