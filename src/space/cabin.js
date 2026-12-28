// Inside the small spaceship: the visitor and Varshini sit together under a glass dome while the ship flies itself.
// It is a scene of its own, drawn over the universe, so nothing outside can ever poke into the cabin.
import * as T from 'three';
import {canvasTex,makeGuide} from '../world/character';
import {makeKit} from '../world/kit';
const R=4.6,SILL=.8,HIGH=2.65;
export function makeCabin(env,still){
 const s=new T.Scene(),g=new T.Group(),k=makeKit(g,0),cam=new T.PerspectiveCamera(38,1,.05,60);s.add(g);s.environment=env;s.environmentIntensity=.3;
 const key=new T.DirectionalLight('#fff1dc',2.3),out=new T.PointLight('#ffab63',26,0,2);key.position.set(-3,5,7);out.position.set(1.5,2.4,-3.6);s.add(key,out,new T.HemisphereLight('#a9b4ff','#3a2350',1));
 const white=k.own('#e9e6f5',{roughness:.32,metalness:.25,side:T.DoubleSide}),deep=k.own('#463f86',{roughness:.45,metalness:.3,side:T.DoubleSide}),brass=k.metal('#e0ae42'),pad=k.own('#7a5cc9',{roughness:.8}),v=a=>a.map(q=>new T.Vector2(...q));
 // the hull round them, with a wide sill in front
 k.add(g,new T.LatheGeometry(v([[R,SILL],[R-.12,SILL+.05],[R-.75,SILL-.05],[R-.85,SILL-.16]]),96),white);k.add(g,new T.LatheGeometry(v([[R-.85,SILL-.16],[R-.95,.35],[R-1.2,0],[.01,0]]),96),deep);
 k.add(g,new T.TorusGeometry(R,.065,14,120),brass,0,SILL,0).rotation.x=1.571;k.add(g,new T.TorusGeometry(R-.85,.03,10,120),brass,0,SILL-.14,0).rotation.x=1.571;
 const L=Array.from({length:44},(_,i)=>{const a=i/44*6.283,m=new T.MeshBasicMaterial({color:'#7dffea'}),b=k.ball(g,.045,m,Math.sin(a)*(R-.36),SILL+.02,Math.cos(a)*(R-.36),12);b.scale.y=.5;b.castShadow=false;return m});
 // the glass dome: thin gold ribs that meet in a ring overhead, soft reflections and a faint shine at the edges
 const dome=k.group(0,SILL,0,g),at=(a,e)=>new T.Vector3(Math.sin(a)*Math.cos(e)*R,Math.sin(e)*HIGH,-Math.cos(a)*Math.cos(e)*R),TOP=1.28;
 for(const a of[-2.6,-1.95,-1.3,-.66,.66,1.3,1.95,2.6])k.add(dome,new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:14},(_,i)=>at(a,i/13*TOP))),40,.027,8),brass);
 const hub=k.add(dome,new T.TorusGeometry(Math.cos(TOP)*R,.06,12,64),brass,0,Math.sin(TOP)*HIGH,0);hub.rotation.x=1.571;
 const half=new T.SphereGeometry(1,72,36,0,6.284,0,1.571).scale(R,HIGH,R),glass=(m)=>{const o=k.add(dome,half,m,0,0,0,false);o.receiveShadow=false;return o};
 glass(new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.6);gl_FragColor=vec4(vec3(.50,.78,1.)*(.016+f*.42),1.);}'}));
 const shine=canvasTex(2048,512,(c,W,H)=>{c.lineCap='round';c.filter='blur(9px)';const arc=(x,y,w,h,b,o)=>{const q=c.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,`rgba(235,246,255,${o})`);q.addColorStop(1,'rgba(255,255,255,0)');c.strokeStyle=q;c.lineWidth=b;c.beginPath();c.moveTo(x,y+h);c.quadraticCurveTo(x+w/2,y-h,x+w,y+h);c.stroke()};for(let i=0;i<4;i++){const x=i*W/4;arc(x+40,H*.62,300,16,30,.5);arc(x+90,H*.74,190,10,12,.4);arc(x+300,H*.5,190,14,18,.35)}});
 const sh=glass(new T.MeshBasicMaterial({map:shine,transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide}));
 // the ship's own screen face on the sill: it does the flying
 const c=document.createElement('canvas');c.width=512;c.height=192;const x=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const face=k.group(.95,SILL+.24,-R+.55,g);k.cyl(face,.05,.09,.2,brass,0,-.24,0,20);k.box(face,1.02,.42,.12,brass,0,0,0,.06);k.box(face,.95,.35,.12,'#0d1022',0,0,.02,.05);k.panel(face,.9,.33,new T.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.083);
 let was='';const draw=(q,shut)=>{const id=q.toFixed(1)+shut;if(id===was)return;was=id;x.fillStyle='#0d1022';x.fillRect(0,0,512,192);x.fillStyle='#7dffea';for(const e of[-1,1]){x.beginPath();x.roundRect(256+e*92+q*46-32,shut?90:46,64,shut?12:100,shut?6:30);x.fill()}tex.needsUpdate=true};
 // her seat, turned towards the visitor
 const guide=makeGuide(),G=guide.S,seat=k.group(0,0,-2.1,g);seat.add(guide.root);guide.root.position.y=.02;G.sit=1;k.cyl(seat,.1,.16,.55,brass,0,.27,-.1,24);k.cyl(seat,.5,.56,.06,brass,0,.04,-.1,40);k.box(seat,1.02,.2,.82,pad,0,.62,-.08,.09);const back=k.box(seat,1.04,1.15,.2,pad,0,1.2,-.56,.1);back.rotation.x=-.12;
 const eye=new T.Vector3();
 return{scene:s,cam,G,update(D,t,{aspect,shift,por,wide,mouse,bank}){
   cam.fov=por?58:38;cam.aspect=aspect;cam.setViewOffset(innerWidth,innerHeight,0,shift,innerWidth,innerHeight);cam.updateProjectionMatrix();
   dome.scale.y=por?1.75:1;eye.set(0,por?3.1:2.14,3.6);if(!still){eye.x+=mouse.x*.14;eye.y+=-mouse.y*.07+Math.sin(t*1.2)*.018}cam.position.copy(eye);cam.rotation.set(0,0,still?0:bank+Math.sin(t*.7)*.006);
   seat.position.x=por?-(3.15*aspect-.7):-Math.min(2.55,Math.max(.9,1.96*aspect-1));seat.rotation.y+=((wide?.3:.46)-seat.rotation.y)*(still?1:Math.min(1,D*3));
   sh.rotation.y=.2+(still?0:mouse.x*.05+Math.sin(t*.2)*.05);const look=G.point;draw(look*.8+(still?0:Math.sin(t*.8)*.25),!still&&t%3.7<.14);L.forEach((m,i)=>m.color.set((i+Math.floor(still?0:t*8))%11<3?'#7dffea':'#33557c'));guide.update(D,t,still)},
  dispose(){k.dispose();tex.dispose()}}}
