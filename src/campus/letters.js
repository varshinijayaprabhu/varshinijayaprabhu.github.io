// The block letters of "I love KRUPANIDHI" and "CMRIT", drawn by hand on a grid one unit tall. Each letter: outline, holes, width.
import * as T from 'three';
const S=.25,line=(...p)=>{const s=new T.Shape();p.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));s.closePath();return s};
const bowl=(s,x,y0,y1)=>{const r=(y1-y0)/2;s.absarc(x,y0+r,r,-Math.PI/2,Math.PI/2,false)};
const hole=(x0,x1,y0,y1)=>{const h=new T.Path();h.moveTo(x0,y0);h.lineTo(x1,y0);h.absarc(x1,(y0+y1)/2,(y1-y0)/2,-Math.PI/2,Math.PI/2,false);h.lineTo(x0,y1);h.closePath();return h};
const G={
 C:()=>{const s=new T.Shape();s.absarc(.5,.5,.5,.75,Math.PI*2-.75,false);s.absarc(.5,.5,.25,Math.PI*2-.75,.75,true);s.closePath();return[s,.88]},
 M:()=>[line([0,0],[S,0],[S,.56],[.47,.16],[.69,.56],[.69,0],[.94,0],[.94,1],[.7,1],[.47,.58],[.24,1],[0,1]),.94],
 T:()=>[line([.26,0],[.51,0],[.51,.76],[.77,.76],[.77,1],[0,1],[0,.76],[.26,.76]),.77],
 I:()=>[line([0,0],[.5,0],[.5,.2],[.38,.2],[.38,.8],[.5,.8],[.5,1],[0,1],[0,.8],[.12,.8],[.12,.2],[0,.2]),.5],
 K:()=>[line([0,0],[S,0],[S,.34],[.33,.43],[.52,0],[.82,0],[.52,.61],[.8,1],[.5,1],[S,.66],[S,1],[0,1]),.8],
 U:()=>{const s=new T.Shape();s.moveTo(0,1);s.lineTo(0,.34);s.absarc(.37,.37,.37,Math.PI,0,false);s.lineTo(.74,1);s.lineTo(.74-S,1);s.lineTo(.74-S,.37);s.absarc(.37,.37,.12,0,Math.PI,true);s.lineTo(S,1);s.closePath();return[s,.74]},
 A:()=>{const s=line([0,0],[.26,0],[.31,.19],[.55,.19],[.6,0],[.86,0],[.57,1],[.29,1]);s.holes.push(line([.36,.38],[.43,.7],[.5,.38]));return[s,.86]},
 N:()=>[line([0,0],[S,0],[S,.56],[.52,0],[.78,0],[.78,1],[.78-S,1],[.78-S,.44],[.26,1],[0,1]),.78],
 H:()=>[line([0,0],[S,0],[S,.38],[.5,.38],[.5,0],[.75,0],[.75,1],[.5,1],[.5,.61],[S,.61],[S,1],[0,1]),.75],
 D:()=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(.3,0);bowl(s,.3,0,1);s.lineTo(0,1);s.closePath();s.holes.push(hole(S,.3,.22,.78));return[s,.8]},
 P:()=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(S,0);s.lineTo(S,.33);s.lineTo(.42,.33);bowl(s,.42,.33,1);s.lineTo(0,1);s.closePath();s.holes.push(hole(S,.4,.54,.79));return[s,.76]},
 R:()=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(S,0);s.lineTo(S,.36);s.lineTo(.32,.36);s.lineTo(.5,0);s.lineTo(.8,0);s.lineTo(.58,.41);s.absarc(.46,.69,.31,-1.17,Math.PI/2,false);s.lineTo(0,1);s.closePath();s.holes.push(hole(S,.42,.57,.79));return[s,.79]},
};
export function letter(q,size,depth){const[s,w]=G[q]();return{w:w*size,geo:new T.ExtrudeGeometry(s,{depth:depth/size,curveSegments:14,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:2}).scale(size,size,size)}}
