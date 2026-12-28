// Keeps a world smooth on slower computers: if frames stay slow, it draws with a little less sharpness,
// and when that is not enough, the shadows are redrawn only on every third frame.
export function makePace(ren,resize){
 let sum=0,n=0,ratio=ren.getPixelRatio(),light=false,f=0;
 return ms=>{if(light)ren.shadowMap.needsUpdate=++f%3===0;if(document.hidden||ms>400)return;sum+=ms;if(++n<30)return;const mean=sum/n;sum=n=0;if(mean<=23)return;if(ratio>.75){ratio=Math.max(.75,ratio*.82);ren.setPixelRatio(ratio);resize()}else if(!light&&ren.shadowMap.enabled){light=true;ren.shadowMap.autoUpdate=false}}}
