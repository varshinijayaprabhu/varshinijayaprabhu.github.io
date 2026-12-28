// How the planet pictures in public/world/globe-*.webp were painted. The site itself never runs this: it is only needed to paint them again.
import {canvasTex} from '../world/character';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const hash=(x,y,z)=>{const v=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return v-Math.floor(v)};
const noise=(x,y,z)=>{const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),f=q=>q*q*(3-2*q),u=f(x-a),v=f(y-b),w=f(z-c),m=(p,q,t)=>p+(q-p)*t,e=k=>m(m(hash(a,b,c+k),hash(a+1,b,c+k),u),m(hash(a,b+1,c+k),hash(a+1,b+1,c+k),u),v);return m(e(0),e(1),w)};
const fbm=(x,y,z,n=4)=>{let s=0,a=.5;for(let i=0;i<n;i++){s+=a*noise(x,y,z);x*=2.03;y*=2.03;z*=2.03;a*=.5}return s};
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},ramp=(st,v)=>{for(let i=1;i<st.length;i++)if(v<=st[i][0]||i===st.length-1){const t=clamp((v-st[i-1][0])/(st[i][0]-st[i-1][0]),0,1);return st[i-1][1].map((c,j)=>c+(st[i][1][j]-c)*t)}};
const stops=(...a)=>a.map(([v,c])=>[v,rgb(c)]);
// Paints a globe without seams: f(x,y,z) on the sphere gives a colour.
const globe=(f,W=1024,H=512)=>canvasTex(W,H,c=>{const im=c.createImageData(W,H);for(let j=0;j<H;j++){const la=j/H*Math.PI,y=Math.cos(la),q=Math.sin(la);for(let i=0;i<W;i++){const a=i/W*6.2832,[r,g,b,al=255]=f(-Math.cos(a)*q,y,Math.sin(a)*q),n=(j*W+i)*4;im.data[n]=r;im.data[n+1]=g;im.data[n+2]=b;im.data[n+3]=al}}c.putImageData(im,0,0)});
export const PAINT={
 carbon(){const s=stops([.28,'#2b2320'],[.45,'#5b4234'],[.56,'#8a6248'],[.66,'#6f8f4a'],[.8,'#4f8f45']);return globe((x,y,z)=>{const n=fbm(x*2.2+4,y*2.2,z*2.2),e=Math.abs(fbm(x*3+9,y*3,z*3)-.47);return e<.014&&n<.55?[255,132,52]:ramp(s,n)})},
 forecast(){const s=stops([.2,'#1b4f9e'],[.45,'#2f7fd0'],[.56,'#58a9e8'],[.62,'#e9d9a6'],[.7,'#6fb45c']);return globe((x,y,z)=>ramp(s,fbm(x*1.7+2,y*1.7,z*1.7+5)))},
 clouds(){return globe((x,y,z)=>{const q=fbm(x*2+3,y*4,z*2),n=fbm(x*2.4+q*2.4,y*5+q,z*2.4);return[255,255,255,clamp((n-.47)*1500,0,235)]})},
 aqi(){const good=stops([.3,'#2a78b8'],[.48,'#3f9ad0'],[.54,'#7dc36b'],[.7,'#3f9a55']),bad=stops([.3,'#6d5a48'],[.5,'#a08059'],[.7,'#c9a56e']);return globe((x,y,z)=>{const n=fbm(x*2+7,y*2,z*2),h=smooth(-.18,.2,x+(fbm(x*3,y*3+4,z*3)-.47)*.7),a=ramp(good,n),b=ramp(bad,n);return a.map((c,i)=>c+(b[i]-c)*h)})},
 mindsafe(){const s=stops([.25,'#8f7ad6'],[.45,'#b7a2ee'],[.6,'#f1c4e2'],[.75,'#ffe6ee']);return globe((x,y,z)=>ramp(s,fbm(x*1.2+1,y*3.4+fbm(x*2,y*2,z*2)*1.4,z*1.2)))},
 dataguard(){const s=stops([.25,'#0b3f4c'],[.5,'#12606b'],[.7,'#1c8a86']);return globe((x,y,z)=>{const la=Math.asin(clamp(y,-1,1))/3.1416*18,lo=(Math.atan2(z,x)/6.2832+.5)*36,e=Math.min(Math.abs(la-Math.round(la)),Math.abs(lo-Math.round(lo))*Math.sqrt(1-y*y)),n=fbm(x*2,y*2,z*2);return e<.055?[104,240,214]:hash(Math.floor(la)+40,Math.floor(lo)+3,1)>.86?[52,176,164]:ramp(s,n)})},
 plain(){const s=stops([.3,'#8a5a3c'],[.6,'#d9a86c'],[.75,'#f3dcb0']);return globe((x,y,z)=>ramp(s,fbm(x*2,y*2,z*2)))},
};
