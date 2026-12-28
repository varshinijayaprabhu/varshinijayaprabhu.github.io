// Keeps a world smooth on slower computers: if frames stay slow, it draws with a little less sharpness.
export function makePace(ren,resize){
 let sum=0,n=0,ratio=ren.getPixelRatio();
 return ms=>{if(document.hidden||ms>400)return;sum+=ms;if(++n<50)return;const mean=sum/n;sum=n=0;if(mean>27&&ratio>.85){ratio=Math.max(.85,ratio*.86);ren.setPixelRatio(ratio);resize()}}}
