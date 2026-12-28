// A cheerful brown and white puppy: big eyes, open smile, floppy ears and a busy tail. Faces +z.
import * as T from 'three';
const mix=T.MathUtils.lerp;
const smooth=(a,b,v)=>{const q=Math.min(1,Math.max(0,(v-a)/(b-a)));return q*q*(3-2*q)};
const paint=(g,f)=>{const p=g.attributes.position,a=new Float32Array(p.count*3),W=new T.Color('#fffaf3'),B=new T.Color('#a5622f'),c=new T.Color();for(let i=0;i<p.count;i++){c.copy(W).lerp(B,f(p.getX(i),p.getY(i),p.getZ(i)));a.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(a,3));return g};
export function makeDog(k,p){
 const g=k.group(0,0,0,p),b=k.group(0,0,0,g),fur=new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),w=k.own('#fffaf3',{roughness:.8}),br=k.own('#8a4d26',{roughness:.8}),dk='#20120d';
 const body=new T.SphereGeometry(.19,56,40).scale(.96,.9,1.24);k.add(b,paint(body,(x,y,z)=>smooth(.0,.05,y-.03*Math.sin(z*16))*(1-smooth(.11,.17,z))),fur,0,.285,-.02);k.ball(b,.128,w,0,.31,.14,28).scale.set(1,1.1,.9);
 const legs=[[.092,.13],[-.092,.13],[.1,-.16],[-.1,-.16]].map(([x,z],i)=>{const l=k.group(x,.225,z,b);k.add(l,new T.CapsuleGeometry(.05,.08,8,18),w,0,-.085,0);const f=k.ball(l,.061,w,0,-.175,.022,22);f.scale.set(1,.74,1.22);if(i>1)k.ball(l,.085,br,(x>0?1:-1)*.012,-.0,0,22).scale.set(.75,1,1.1);return l});
 const tail=k.group(0,.36,-.22,b);const tb=new T.TubeGeometry(new T.CatmullRomCurve3([[0,0,0],[0,.07,-.06],[0,.16,-.075],[0,.235,-.035]].map(a=>new T.Vector3(...a))),24,.03,14);k.add(tail,tb,br);k.ball(tail,.037,w,0,.24,-.032,18).scale.set(1,1.25,1);
 const col=k.ring(b,.118,.02,'#7a5cc9',0,.4,.125);col.rotation.x=1.25;k.cyl(b,.032,.032,.01,k.metal('#ffcf4d'),0,.345,.252,24).rotation.x=1.45;
 const h=k.group(0,.565,.16,b);
 k.add(h,paint(new T.SphereGeometry(.23,72,56).scale(1.08,.97,.95),(x,y,z)=>{const front=smooth(-.05,.06,z),blaze=smooth(.026+Math.max(0,.09-y)*.33,.05+Math.max(0,.09-y)*.33,Math.abs(x)),low=smooth(-.1,-.045,y);return mix(low,blaze*low,front)}),fur);
 const mz=k.ball(h,.1,w,0,-.078,.168,36);mz.scale.set(1.18,.76,.9);for(const s of[-1,1])k.ball(h,.052,w,s*.042,-.078,.225,24).scale.set(1.05,.82,.8);
 k.ball(h,.034,dk,0,-.034,.264,24).scale.set(1.25,.86,.75);k.ball(h,.009,'*#ffffff',.012,-.022,.284,10).scale.set(1.3,.7,.5);
 const jaw=k.group(0,-.115,.17,h);k.ball(jaw,.06,'#7c2530',0,-.008,.058,24).scale.set(1.02,.62,.55);k.ball(jaw,.058,w,0,-.034,.04,24).scale.set(1.05,.5,.72);const tg=k.group(0,-.012,.074,jaw);const tm=k.own('#ff8a9c',{roughness:.45});k.ball(tg,.032,tm,0,-.014,.018,20).scale.set(1.05,1.15,.42);k.box(tg,.004,.04,.004,'#e76a7e',0,-.012,.033,.002);
 k.tube(h,[[-.1,-.068,.226],[-.07,-.1,.256],[-.03,-.108,.27],[0,-.082,.277],[.03,-.108,.27],[.07,-.1,.256],[.1,-.068,.226]],.0065,dk);
 const eyes=[-1,1].map(s=>{const o=k.group(s*.098,.026,.183,h);o.rotation.y=s*.42;const op=k.group(0,0,0,o);k.ball(op,.05,dk,0,0,0,30).scale.set(.94,1.1,.6);k.ball(op,.034,'#5a2f16',0,-.012,.0135,24).scale.set(1,.9,.6);k.ball(op,.026,dk,0,-.002,.0215,20).scale.set(1,1.1,.5);k.ball(op,.0165,'*#ffffff',s*-.004+.012,.02,.031,14).scale.z=.5;k.ball(op,.008,'*#ffffff',-.014,-.02,.031,12).scale.z=.5;const cl=k.ring(o,.04,.0085,dk,0,-.014,.026,3.142);cl.visible=false;return{op,cl}});
 for(const s of[-1,1]){k.ball(h,.02,'#dca06a',s*.082,.106,.186,16).scale.set(1.3,.8,.45);const q=k.ball(h,.035,'#ffb5a8',s*.162,-.052,.136,18);q.scale.set(.75,.62,.4);q.rotation.y=s*.8}
 const ears=[-1,1].map(s=>{const e=k.group(s*.17,.145,-.01,h);const m=k.ball(e,.1,br,s*.062,-.082,.012,30);m.scale.set(.48,1.28,.82);m.rotation.z=s*.2;const n=k.ball(e,.075,'#c98a63',s*.044,-.09,.038,22);n.scale.set(.42,1.15,.7);n.rotation.z=s*.2;return e});
 const S={phase:0,walk:0,wag:1,sit:0,sitTo:0,bark:0,turn:0,talk:0,paw:0,shake:0,lick:0,joy:0,up:0};let blink=2;
 const pv=new T.Vector3();return{g,S,head:h,pawAt(){legs[0].updateWorldMatrix(true,false);return legs[0].localToWorld(pv.set(0,-.19,.03))},update(dt,t){S.sit+=(S.sitTo-S.sit)*Math.min(1,dt*6);S.bark=Math.max(0,S.bark-dt*4.2);if(S.talk&&S.bark<=0&&Math.sin(t*3.1)>.35)S.bark=1;blink-=dt;if(blink<-.12)blink=2+Math.random()*2.5;const c=Math.sin(S.phase),q=S.walk,bk=Math.sin(S.bark*3.14),hop=S.joy*Math.abs(Math.sin(t*7.5)),glad=S.lick>.3||S.joy>.4;
  legs.forEach((l,i)=>{const d=(i===0||i===3)?c:-c;l.rotation.x=d*.8*q+(i>1?-1.2*S.sit:.47*S.sit)-hop*.35*(i>1?-1:1)});legs[0].rotation.x-=S.paw*(1.5+Math.sin(S.shake)*.24);legs[1].rotation.x-=S.up*.9;legs[0].rotation.x-=S.up*.9;
  b.rotation.x=-.47*S.sit-bk*.06-S.up*.55;b.position.y=Math.abs(c)*.045*q+bk*.05-.07*S.sit+hop*.12+S.up*.06;b.rotation.z=c*.05*q+Math.sin(t*13)*.035*(.4+S.joy);
  tail.rotation.z=Math.sin(t*(13+S.joy*7))*(.6+S.joy*.2)*S.wag;h.rotation.set(.4*S.sit+S.up*.5-bk*.26+Math.sin(t*1.7)*.03+S.lick*Math.sin(t*11)*.17,S.turn,Math.sin(t*1.1)*.13*(1-q)*(1-S.lick)+S.lick*Math.sin(t*5.5)*.1);
  jaw.rotation.x=.05+bk*.4+(Math.sin(t*9)*.5+.5)*.09;tg.scale.set(1+S.lick*.25,1+S.lick*.6,1+S.lick*(1.1+Math.sin(t*11)*1));tg.rotation.x=-S.lick*(.7+Math.sin(t*11)*.6);
  ears.forEach((e,i)=>{e.rotation.z=(i?1:-1)*(bk*.4+Math.abs(c)*.28*q+hop*.55+.04)});eyes.forEach(e=>{const shut=glad||blink<0;e.op.visible=!shut;e.cl.visible=shut})}}}
