import { newGameNumbers } from '../intl/game-numbers.js';
import { roundCopy } from '../intl/rounds.js';
import { isRtl } from '../intl/direction.js';
const recipes = [
  {marks:8,rx:1,ry:1,glaze:'#e6a665',spice:'#9c6f4d'},
  {marks:10,rx:1.13,ry:.82,glaze:'#cf8590',spice:'#eabc9b'},
  {marks:12,rx:1,ry:.98,glaze:'#daad62',spice:'#936952'},
];
const copy = {
  ...roundCopy('italy', 'result'),
  ja:{unit:' 秒',tray:'生地',points:'点',hint:'光る印を順番になぞる',key:'次のキー',baked:'輪っかが焼けた！',open:'今度は穴なし！',label:'光る印をなぞって、生地の輪を閉じる',result:(n,p)=>'焼けた輪 '+n+'/3 個・通った印 '+p+'/30'},
  en:{unit:' s',tray:'Tray',points:'pts',hint:'Trace the glowing dots in order',key:'Next key',baked:'A perfect ring!',open:'This one has no hole!',label:'Trace each glowing dot to close the dough ring',result:(n,p)=>'Closed rings: '+n+'/3 · Dots traced: '+p+'/30'},
  zh:{unit:' 秒',tray:'面团',points:'分',hint:'依次划过发光的标记',key:'下个按键',baked:'烤成圈了！',open:'这次烤出来没有洞！',label:'依次划过发光标记，把面团接成环',result:(n,p)=>'烤成环 '+n+'/3 个 · 经过标记 '+p+'/30'},
  hi:{unit:' से.',tray:'ट्रे',points:'अंक',hint:'चमकते निशानों पर क्रम से उँगली फेरें',key:'अगली कुंजी',baked:'छल्ला बन गया!',open:'इस बार छेद नहीं बना!',label:'आटे का छल्ला पूरा करने के लिए चमकते निशानों पर क्रम से उँगली फेरें।',result:(n,p)=>'पूरे छल्ले: '+n+'/3 · जोड़े गए निशान: '+p+'/30'},
  es:{unit:' s',tray:'Bandeja',points:'pts',hint:'Une los puntos brillantes en orden',key:'Tecla',baked:'¡Rosca cerrada!',open:'¡Salió sin agujero!',label:'Traza los puntos brillantes en orden para cerrar el aro de masa.',result:(n,p)=>'Roscas cerradas: '+n+'/3 · Puntos unidos: '+p+'/30'},
  ar:{unit:' ث',tray:'الصينية',points:'نقطة',hint:'تتبّع العلامات المضيئة بالترتيب',key:'المفتاح التالي',baked:'اكتملت الحلقة!',open:'خرجت من الفرن بلا ثقب!',label:'تتبّع العلامات المضيئة بالترتيب حتى تغلق حلقة العجين.',result:(n,p)=>'عدد الحلقات المكتملة: '+n+'/3 · عدد العلامات الموصولة: '+p+'/30'}
};
const arrows={ArrowRight:'→',ArrowDown:'↓',ArrowLeft:'←',ArrowUp:'↑'};
function el(tag,css,text=''){
  const node=document.createElement(tag);node.style.cssText=css;node.textContent=text;return node;
}
export function mount(stage,api){
  const lang=Object.hasOwn(copy,api.lang)?api.lang:'ja',l=copy[lang];
  const root=el('div','width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;color:#fff0d1;background:#5f4448;touch-action:none;user-select:none;font:700 14px system-ui');
  root.lang=lang; root.dir='ltr';
  const head=el('div','display:flex;align-items:center;justify-content:space-between;gap:5px;min-height:34px;box-sizing:border-box;padding:5px 10px;border-bottom:2px solid #a77965;background:#63484d');
  const tray=el('b',''),seconds=el('span','color:#ffd8a2'),points=el('b','');head.append(tray,seconds,points);
  const field=el('div','position:relative;flex:1;min-height:0;');
  const canvas=el('canvas','display:block;width:100%;height:100%;touch-action:none;cursor:crosshair;image-rendering:pixelated;');
  canvas.setAttribute('aria-label',l.label);canvas.tabIndex=0;field.append(canvas);
  const foot=el('div','min-height:36px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-around;gap:5px;padding:5px;color:#ffe9bd;font-size:clamp(11px,3.1vw,14px);line-height:1.2');
  const note=el('output','text-align:center',l.hint),shortcut=el('span','color:#f6cea4;white-space:nowrap');note.setAttribute('aria-live','polite');foot.append(note,shortcut);
  if(isRtl(lang)) [tray,seconds,points,note,shortcut].forEach(item=>{item.dir='rtl';});
  const physicalArrow=document.createElement('bdi'); physicalArrow.dir='ltr';
  root.append(head,field,foot);stage.replaceChildren(root);
  const ctx=canvas.getContext('2d'),controller=new AbortController();
  let level=0,current=0,traced=0,rings=0,score=0,countdown=10,rest=0,clock=0,last=0,lastMark=-1,active=true,raf,pointer=null,previous=null;
  function layout(){
    const w=Math.max(1,field.clientWidth),h=Math.max(1,field.clientHeight);
    const radius=Math.min(w*.285,h*.322,129);
    return {w,h,radius,x:w/2,y:h*.51};
  }
  function markAt(i,g=layout()){
    const recipe=recipes[level],a=i / recipe.marks * Math.PI*2 - Math.PI/2;
    const ripple=level===2?1+.115*Math.cos(6*(a+Math.PI/2)):1;
    return {x:g.x+g.radius*recipe.rx*Math.cos(a)*ripple, y:g.y+g.radius*recipe.ry*Math.sin(a)*ripple};
  }
  function arrow(){
    const a=markAt(current),b=markAt(current+1),dx=b.x-a.x,dy=b.y-a.y;
    return Math.abs(dx)>=Math.abs(dy)?(dx>0?'ArrowRight':'ArrowLeft'):(dy>0?'ArrowDown':'ArrowUp');
  }
  function status(){
    tray.textContent=newGameNumbers(lang,l.tray+' '+(level+1)+'/3');seconds.textContent=newGameNumbers(lang,Math.ceil(Math.max(0,countdown))+l.unit);
    points.textContent=newGameNumbers(lang,score+' '+l.points);
    if(rest){shortcut.replaceChildren();return;}
    physicalArrow.textContent=arrows[arrow()];
    shortcut.replaceChildren(document.createTextNode(l.key+' '),physicalArrow);
  }
  function bake(closed) {
    if(rest)return;if(closed){rings++;score+=60;api.tone?.(742,.13);}else api.tone?.(200,.08);
    rest=1.05;note.textContent=closed?newGameNumbers(lang,l.baked+' +60'):l.open;pointer=null;previous=null;status();
  }
  function advance(){
    if(!active||rest)return;
    current++;traced++;score+=10;lastMark=clock;api.tone?.(270+current*27,.03);
    if(current===recipes[level].marks)bake(true);else status();
  }
  function nearHit(p,q,target,radius){
    const vx=q.x-p.x,vy=q.y-p.y,l2=vx*vx+vy*vy;
    const t=l2?Math.max(0,Math.min(1,((target.x-p.x)*vx+(target.y-p.y)*vy)/l2)):0;
    return Math.hypot(p.x+vx*t-target.x,p.y+vy*t-target.y)<=radius;
  }
  function trace(p) {
    const g=layout(),lastPos=previous||p;previous=p;
    // Coalesced input can cross more than one dot when a finger moves quickly.
    for(let i=0;i<recipes[level].marks && !rest;i++){
      if(!nearHit(lastPos,p,markAt(current+1,g),Math.max(14,g.radius*.19)))break;
      advance();
    }
  }
  const local=e=>{const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||pointer!==null||rest||!active)return;e.preventDefault();pointer=e.pointerId;
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);previous=null;trace(local(e));
  },{signal:controller.signal});
  canvas.addEventListener('pointermove',e=>{
    if(pointer!==e.pointerId||rest)return;
    const batch=e.getCoalescedEvents?.()||[];
    for(const p of (batch.length?batch:[e])){if(!rest)trace(local(p));}
  },{signal:controller.signal});
  function lift(e){if(pointer===e.pointerId){pointer=null;previous=null;}}
  canvas.addEventListener('pointerup',lift,{signal:controller.signal});canvas.addEventListener('pointercancel',lift,{signal:controller.signal});
  window.addEventListener('keydown',e=>{
    if(!Object.hasOwn(arrows,e.key)||e.target.closest?.('input,select,textarea,a'))return;
    if(e.target.closest?.('button')&&!root.contains(e.target))return;
    e.preventDefault();if(!e.repeat&&!rest&&e.key===arrow()) advance();
  },{signal:controller.signal});
  function draw(){
    const g=layout(),{w,h,radius,x,y}=g,ratio=.72,W=Math.round(w*ratio),H=Math.round(h*ratio);
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const rect=(xx,yy,ww,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(xx),Math.round(yy),Math.ceil(ww),Math.ceil(hh));};
    const line=(a,b,wide,c)=>{ctx.strokeStyle=c;ctx.lineWidth=wide;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();};
    const disk=(xx,yy,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(xx,yy,Math.max(1,r),0,Math.PI*2);ctx.fill();};
    const rr=recipes[level],scale=Math.min(w,h)/300;
    // Check cloth, baking tray and flour-dusted parchment.
    rect(0,0,w,h,'#d59584');
    for(let i=0;i<w;i+=24){rect(i,0,11,h,'#c17b71');rect(i+1,0,1,h,'#e4ad95');}
    for(let i=0;i<h;i+=24){rect(0,i,w,9,'#d1877a');for(let j=0;j<w;j+=24)rect(j,i,11,9,'#b86c69');}
    const mx=w*.055,my=h*.06;
    rect(mx+2,my+5,w-2*mx,h-2*my,'#785b5b');rect(mx,my,w-2*mx,h-2*my,'#798583');
    rect(mx+3,my+3,w-2*mx-6,h-2*my-6,'#b7b6a1');rect(mx+7,my+7,w-2*mx-14,h-2*my-14,'#dfc4a0');
    rect(mx+10,my+10,w-2*mx-20,h-2*my-20,'#f1d9b1');
    for(let i=0;i<34;i++){
      const xx=mx+11+(i*47.47)%(w-2*mx-22),yy=my+11+(i*61.17)%(h-2*my-22);
      rect(xx,yy,2+(i%3),1,i%3?'#e8ccaa':'#f7e4bc');
    }
    // The guide and the piped dough follow the exact same continuous curve.
    const perSegment=6,total=rr.marks*perSegment;
    for(let i=0;i<total;i++){
      const a=markAt(i/perSegment,g),b=markAt((i+1)/perSegment,g);
      if(i%4<2)line(a,b,Math.max(2,scale*2),'#c0a180');
    }
    const n=current*perSegment;
    for(let i=0;i<n;i++){
      const a=markAt(i/perSegment,g),b=markAt((i+1)/perSegment,g),size=radius*.195;
      line({x:a.x+1,y:a.y+3},{x:b.x+1,y:b.y+3},size+3,'#b08b6e');
      line(a,b,size+1,'#b47855');line(a,b,size,rr.glaze);
      if(i%4===0)rect(a.x-2*scale,a.y-3*scale,3*scale,2*scale,rr.spice);
      if(i%5===0)rect(a.x+1,a.y-4*scale,3*scale,1.5*scale,'#ffe3aa');
    }
    if(!rest){
      for(let i=current+2;i<=rr.marks;i++){const p=markAt(i,g);disk(p.x,p.y,3.5*scale,'#bda786');}
      const next=markAt(current+1,g),size=Math.max(7,radius*.085);
      disk(next.x,next.y,size+3+2*Math.sin(clock*7),'#eebd64');
      disk(next.x,next.y,size,'#5e8e86');disk(next.x,next.y,Math.max(2,size*.42),'#fff7c5');
      const p=markAt(current,g),a=1.15;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);
      ctx.fillStyle='#4e646a';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-4*scale,-13*scale);ctx.lineTo(4*scale,-13*scale);ctx.closePath();ctx.fill();
      ctx.fillStyle='#fff0c8';ctx.beginPath();ctx.moveTo(-4*scale,-11*scale);ctx.lineTo(-9*scale,-34*scale);ctx.lineTo(8*scale,-37*scale);ctx.lineTo(4*scale,-11*scale);ctx.fill();
      rect(-8*scale,-32*scale,15*scale,5*scale,'#d9978a');ctx.restore();
      if(clock-lastMark<.24){ctx.font='bold 14px system-ui';ctx.fillStyle='#587a6a';ctx.fillText(newGameNumbers(lang,'+10'),x-10,y);}
    } else if(current===rr.marks) {
      const pulse=Math.sin(clock*6)*2;
      for(let i=0;i<3;i++){const sx=x+(i-1)*13*scale,sy=y-3*scale+Math.sin(i)*7+pulse;
        rect(sx-3,sy,7,2,'#dca74f');rect(sx,sy-3,2,8,'#dca74f');}
    } else {
      disk(x,y,radius*.47,'#bd855e');disk(x-2,y-4,radius*.45,rr.glaze);
      for(let j=0;j<8;j++){const a=j*.82;rect(x+Math.cos(a)*radius*.25,y+Math.sin(a)*radius*.21,3,2,rr.spice);}
    }
  }
  function frame(ms){
    if(!active)return;if(!last)last=ms;const dt=Math.max(0,Math.min(.09,(ms-last)/1000));last=ms;clock+=dt;
    if(rest){rest-=dt;if(rest<=0){rest=0;if(level===2){
      active=false;const details=Object.fromEntries(Object.entries(copy).map(([k,v])=>[k,v.result(rings,traced)]));api.end({score,detail:details[lang],details});return;
    }level++;current=0;countdown=10;lastMark=-10;previous=null;pointer=null;note.textContent=l.hint;status();}}
    else {countdown-=dt;seconds.textContent=newGameNumbers(lang,Math.ceil(Math.max(0,countdown))+l.unit);if(countdown<=0)bake(false);}
    draw();raf=requestAnimationFrame(frame);
  }
  status();draw();raf=requestAnimationFrame(frame);
  return ()=>{active=false;cancelAnimationFrame(raf);controller.abort();root.remove();};
}
