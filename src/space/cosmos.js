// The black hole and the Milky Way behind the project planets. The heavy pictures are painted once by the graphics chip.
import * as T from 'three';
const NOISE=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<OCT;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;
const FLAT='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const painter=ren=>{const s=new T.Scene(),c=new T.Camera(),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;s.add(q);return{async ready(m,rt){const was=ren.getRenderTarget();q.material=m;ren.setRenderTarget(rt);const done=ren.compileAsync(s,c);ren.setRenderTarget(was);await done},paint(m,rt){const was=ren.getRenderTarget();q.material=m;ren.setRenderTarget(rt);ren.render(s,c);ren.setRenderTarget(was)},close(){q.geometry.dispose()}}};
// The band of the Milky Way right around the sky.
const SKY=`#define OCT 6
${NOISE}
varying vec2 u;uniform vec3 up;uniform vec3 core;
void main(){float a=u.x*6.28318,b=(u.y-.5)*3.14159;vec3 d=vec3(-cos(a)*cos(b),sin(b),sin(a)*cos(b));
float w=fb(d*3.2+4.)-.5,l=dot(d,up)+w*.16,c=max(0.,dot(d,core)),bulge=pow(c,12.);
float band=exp(-l*l/(.011+.045*bulge)),wide=exp(-l*l/.09);
float gas=fb(d*5.+fb(d*4.)*1.6),fine=fb(d*17.+3.);
float dust=smoothstep(.43,.68,fb(d*vec3(6.5)+vec3(2.,9.,4.)+w*2.))*exp(-pow(l+.015,2.)/.011);
vec3 col=mix(vec3(.20,.27,.62),vec3(1.,.70,.58),clamp(bulge*1.1,0.,1.));
vec3 o=vec3(.0016,.002,.008)+wide*vec3(.006,.007,.026)*(.2+gas);
o+=col*band*(.06+1.9*pow(gas,2.3))*(.55+fine*.9)*(.6+.5*bulge);
o+=vec3(.75,.16,.42)*band*smoothstep(.62,.8,fb(d*9.+11.))*.5;
o+=vec3(.12,.34,.62)*wide*smoothstep(.55,.8,fb(d*3.+21.))*.12;
o*=1.-.86*dust;o+=vec3(.07,.02,.03)*dust*band*.3;
gl_FragColor=vec4(o,1.);}`;
// Glowing gas in the spiral arms, seen from above.
const ARMS=`#define OCT 5
${NOISE}
varying vec2 u;void main(){vec2 p=u*2.-1.;float r=length(p),a=atan(p.y,p.x);vec3 q=vec3(p*7.,1.);float w=fb(q)-.5;
float s=.5+.5*cos(2.*a-7.5*log(r+.02)+w*3.4),g=fb(q*2.3+5.);
float f=smoothstep(1.,.45,r)*smoothstep(.085,.2,r),m=pow(s,2.4);
vec3 c=mix(vec3(1.,.62,.34),mix(vec3(.55,.36,1.),vec3(.22,.45,1.),smoothstep(.3,.7,r)),smoothstep(.1,.38,r));
c+=vec3(.9,.15,.5)*smoothstep(.6,.76,fb(q*3.1+2.))*.8;
float v=f*(m*.85+.07)*pow(g*1.6,3.4);gl_FragColor=vec4(c*v,1.);}`;
// Light bending round the black hole. One unit is the radius of the hole; the glowing disc lies flat.
const HOLE=`#define OCT 3
${NOISE}
varying vec2 u;uniform vec3 ro;uniform vec3 ux;uniform vec3 uy;uniform float t;
vec4 disc(vec3 q,vec3 d){float r=length(q.xz);if(r<2.15||r>7.3)return vec4(0.);float a=atan(q.z,q.x)+t*.32+3.2/r*2.;
float n=fb(vec3(cos(a)*2.1,sin(a)*2.1,r*3.4)),k=fb(vec3(cos(a)*1.2,sin(a)*1.2,r*9.));
float e=smoothstep(2.15,2.75,r)*smoothstep(7.3,3.6,r),h=pow(2.75/r,1.7);
vec3 c=mix(vec3(1.,.20,.035),vec3(1.,.58,.20),smoothstep(.16,.55,h));c=mix(c,vec3(1.,.90,.74),smoothstep(.55,1.05,h));
vec3 v=normalize(vec3(q.z,0.,-q.x));float dop=pow(1.+.42*dot(v,-d),2.4);
float den=e*clamp(.15+pow(n*1.7,2.6)*.85+(k-.45)*.7,0.,1.4);return vec4(c*den*(.35+3.1*h)*dop,clamp(den*1.15,0.,.96));}
void main(){vec2 s=u*2.-1.;vec3 d=normalize(ux*s.x+uy*s.y-ro);const float B=8.4;float b=dot(ro,d),h=b*b-dot(ro,ro)+B*B;
if(h<0.){gl_FragColor=vec4(0.);return;}vec3 p=ro+d*max(0.,-b-sqrt(h)),c=vec3(0.);float A=0.,m=99.;
for(int i=0;i<STEPS;i++){float r=length(p);m=min(m,r);if(r<1.02){A=1.;break;}if(r>B+.1&&dot(p,d)>0.)break;
float st=clamp(r*.13,.05,.9);vec3 x=cross(p,d);d+=-1.5*dot(x,x)*p/pow(r,5.)*st;vec3 z=p+d*st;
if(p.y*z.y<0.){vec4 k=disc(mix(p,z,p.y/(p.y-z.y)),normalize(d));c+=(1.-A)*k.rgb;A+=(1.-A)*k.a;if(A>.98)break;}p=z;}
if(A<.999){float g=exp(-max(0.,m-1.5)*5.)*.9+exp(-max(0.,m-1.5)*1.3)*.10;c+=(1.-A)*vec3(1.,.62,.32)*g;A=max(A,min(1.,g));}
vec2 f=smoothstep(vec2(1.),vec2(.9),abs(s));float q=f.x*f.y;gl_FragColor=vec4(c*q,A*q);}`;
export const HOLE_SIZE=2.2;
export async function makeCosmos(ren,parent,{small,still}){
 const P=painter(ren),bin=[],keep=o=>(bin.push(o),o),half={type:T.HalfFloatType,depthBuffer:false};
 const bake=async(frag,w,h,uniforms={})=>{const rt=keep(new T.WebGLRenderTarget(w,h,{...half,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,anisotropy:8})),m=new T.ShaderMaterial({vertexShader:FLAT,fragmentShader:frag,uniforms,depthTest:false,depthWrite:false});await P.ready(m,rt);P.paint(m,rt);m.dispose();return rt.texture};
 const up=new T.Vector3(-.45,.88,0).normalize(),core=new T.Vector3(.22,0,-1);core.addScaledVector(up,-core.dot(up)).normalize();
 const skyMap=await bake(SKY,small?2048:4096,small?1024:2048,{up:{value:up},core:{value:core}});skyMap.wrapS=T.RepeatWrapping;
 const sky=new T.Mesh(keep(new T.SphereGeometry(700,48,32)),keep(new T.MeshBasicMaterial({map:skyMap,side:T.BackSide,depthWrite:false,toneMapped:false})));sky.renderOrder=-10;sky.frustumCulled=false;
 const armMap=await bake(ARMS,small?1024:2048,small?1024:2048),arms=new T.Mesh(keep(new T.PlaneGeometry(420,420)),keep(new T.MeshBasicMaterial({map:armMap,opacity:.4,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,toneMapped:false})));arms.rotation.x=-Math.PI/2;arms.position.y=-1.5;arms.renderOrder=-5; // painted first, so it never cuts through a planet or through her

 // the hole is drawn small on its own canvas, so it costs the same on every screen
 const rt=keep(new T.WebGLRenderTarget(small?560:860,small?420:645,half)),U={ro:{value:new T.Vector3()},ux:{value:new T.Vector3()},uy:{value:new T.Vector3()},t:{value:0}};
 const mat=keep(new T.ShaderMaterial({vertexShader:FLAT,fragmentShader:HOLE,uniforms:U,defines:{STEPS:small?64:84},depthTest:false,depthWrite:false}));
 const W=8.8,H=6.6,quad=new T.Mesh(keep(new T.PlaneGeometry(2*W*HOLE_SIZE,2*H*HOLE_SIZE)),keep(new T.ShaderMaterial({uniforms:{m:{value:rt.texture},o:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D m;uniform float o;void main(){vec4 c=texture2D(m,u);gl_FragColor=vec4((1.-exp(-c.rgb*1.15))*o,c.a*o);\n#include <colorspace_fragment>\n}',transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor})));quad.frustumCulled=false;
 await P.ready(mat,rt);parent.add(sky,arms,quad);const tilt=new T.Quaternion().setFromEuler(new T.Euler(.05,0,-.17)).invert(),X=new T.Vector3(),Y=new T.Vector3();
 return{up,core,side:new T.Vector3().crossVectors(up,core),update(t,cam,scale){sky.position.copy(cam.position);quad.scale.setScalar(scale);quad.quaternion.copy(cam.quaternion);arms.scale.setScalar(scale);arms.rotation.z=still?0:t*.012;
   U.ro.value.copy(cam.position).divideScalar(HOLE_SIZE*scale).applyQuaternion(tilt);X.set(1,0,0).applyQuaternion(cam.quaternion).applyQuaternion(tilt);Y.set(0,1,0).applyQuaternion(cam.quaternion).applyQuaternion(tilt);U.ux.value.copy(X).multiplyScalar(W);U.uy.value.copy(Y).multiplyScalar(H);U.t.value=still?0:t;P.paint(mat,rt)},
  dispose(){bin.forEach(o=>o.dispose());P.close()}}}
