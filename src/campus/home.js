// Back home: the same thotti mane and the same puppy as in the opening, this time in warm evening light.
import * as T from 'three';
import {makeDog} from '../intro/dog';
import {makeHouse} from '../intro/scene';
import {clouds,birds,flat,makeSky,pavers,plant,repeat,rnd,shadeTree,speckle} from './nature';
const SIZE=1.5;
export function makeHome(k,s){
 const g=k.g,house=makeHouse(k);house.g.scale.setScalar(SIZE);s.fog=new T.Fog('#ffe9cf',80,320);const sky=makeSky(g,{top:'#7fbcf0',low:'#fff0dc',sun:'#ffd08a',dir:[-.75,.34,.4]});
 flat(k,g,700,700,k.own('#ffffff',{roughness:1,map:repeat(speckle('#7fae58',['#6b9a47','#98c26a','#5f8c3f','#a9cc7c']),90,90)}),0,-.05,0);flat(k,g,15,24,k.own('#ffffff',{roughness:.95,map:repeat(pavers('#dccbb0','#cdb998','#b59f7e'),5,8)}),2.6,.02,27.6);
 plant(g,shadeTree(),[[-17,20,1.6],[-20,6,1.9],[21,10,1.8],[19,25,1.6],[24,-6,2.1],[-24,-10,2.1],[13,-24,2],[-10,-26,2.1]]);plant(g,shadeTree(false),Array.from({length:44},(_,i)=>{const a=3.3+rnd(i)*2.8,r=38+rnd(i+3)*34;return[Math.cos(a)*r,Math.sin(a)*r+8,1.6+rnd(i+7)]}));
 const dog=makeDog(k,g),pet=dog.g.position,to=[.75,20.5];dog.g.scale.setScalar(SIZE);pet.set(0,.05,5);let came=false,wait=0;
 const cl=clouds(k,g,[[-80,54,-130,90],[50,60,-160,110],[130,50,-60,80]]),fly=birds(k,g,4,20,-14,6);house.open(0);let door=0;
 return{sky,sun:{at:[-34,30,34],area:42,mid:[0,0,10]},hemi:['#ffe9d2','#a99a72',1.35],
  arrive:[0,34],door:[7,17.4],glow:true,
  stops:{front:{at:[-1.1,19.4]},gate:{at:[4.3,20]}},
  shots:{front:[[3.4,3,31],[.6,3.9,4],[1.2,3.8,36],[-.2,5.2,4]],greet:[[1.4,2.5,27.6],[.2,2.7,10],[.1,2.9,30],[-.2,3.4,10]],ask:[[2.3,2.4,26.4],[1.9,2.3,10],[-1,2.4,27.4],[-1,-.9,17]],gift:[[.9,2.15,25],[-.1,1.95,16],[-.5,2.4,27.4],[-.6,2.1,16]],last:[[-1,3.4,39],[-5.2,4.6,6],[2.4,4.2,44],[1.7,-7,6]]},
  actions:{call(){came=true},pet(x,z){to[0]=x;to[1]=z},glad(){dog.S.joy=1}},pet:()=>pet,
  update(t,still,D=0){k.tick(t,D,0);fly(t,still);if(!still)cl.forEach((o,i)=>o.position.x+=.006*(1+i%3));door=still?+came:Math.min(1,door+(came?D*.9:0));house.open(door*door*(3-2*door));
   const dx=to[0]-pet.x,dz=to[1]-pet.z,L=Math.hypot(dx,dz),go=came&&L>.03,m=still?L:Math.min(L,D*6);if(go){pet.x+=dx/L*m;pet.z+=dz/L*m;dog.g.rotation.y=Math.atan2(dx,dz);dog.S.phase+=m*5}else if(came)dog.g.rotation.y+=(.12-dog.g.rotation.y)*(still?1:Math.min(1,D*6));pet.y=pet.z<4.5?.27:.02;
   dog.S.walk+=((go?1:0)-dog.S.walk)*Math.min(1,D*8);dog.S.joy=Math.max(0,dog.S.joy-D*.35);wait=go||!came?0:wait+D;dog.S.sitTo=wait>1.2?1:0;if(!still)dog.update(D,t);else dog.update(.05,0)}}}
