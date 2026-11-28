import { gameNumbers } from '../intl/game-numbers.js';
import {playText} from '../intl/play-b.js';

// Pearls and eddies follow the center current. Clinging to the bank lets them pass.
const course = ['pearl','eddy','pearl','pearl','eddy','eddy','pearl','eddy','pearl','pearl','eddy','pearl','eddy','eddy','pearl','pearl'];
const times = course.map((_,i)=>2.2+i*1.33+(i%3===1?.16:0));
const finish=times.at(-1)+1.3;
const sprite=[
  '................rr....r..','.................rr..r...','..................r.r....',
  '...........ooooooooo.....','...r.....ooyyooyyyyoood..','..rrr...ooyyoooyyyoowbd..',
  '.roor..ooyyoooyyyooooood.','..roor.ooyyooyyooooddd...','...rooooooooyyood........',
  '....rryoooooood.r.r.r....','......rrrrrrr....r.r.r...','........r..r.............'];
export function mount(stage,api) {
  const t = playText('shrimp', api.lang);
  const shell=document.createElement('div');
  shell.style.cssText='position:relative;display:flex;flex-direction:column;width:100%;height:100%;background:#244c60;overflow:hidden;touch-action:none;user-select:none;';
  const hud=document.createElement('div');hud.style.cssText='display:flex;justify-content:space-between;gap:4px;align-items:center;background:#193f50;color:#fff1c8;padding:6px 10px;border-bottom:3px solid #427d88;font:bold 14px system-ui;';
  const left=document.createElement('span'),meter=document.createElement('span'),points=document.createElement('span');
  hud.append(left,meter,points);
  const area=document.createElement('div');area.style.cssText='position:relative;flex:1;min-height:0;overflow:hidden;';
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-label',t('help'));canvas.style.cssText='width:100%;height:100%;display:block;image-rendering:pixelated;';
  const notice=document.createElement('output');notice.style.cssText='position:absolute;bottom:6px;width:100%;color:#fff5c5;font:bold 15px system-ui;text-shadow:2px 2px #25475c,-1px -1px #25475c;text-align:center;pointer-events:none;';
  area.append(canvas,notice);
  const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',t('holdHelp'));
  button.style.cssText='margin:6px 8px 8px;min-height:43px;flex:0 0 auto;background:#ffd58d;border:2px solid #293b45;border-bottom:4px solid #ac775e;color:#34434a;border-radius:5px;font:bold 16px system-ui;touch-action:none;';
  for(const item of [left,meter,points,notice,button]) item.dir=t.direction;
  shell.append(hud,area,button);stage.replaceChildren(shell);
  const ctx=canvas.getContext('2d'), listeners=new AbortController(), signal=listeners.signal;
  let active=true, elapsed=0, last=0, next=0, x=.47, score=0, streak=0, pearls=0, safe=0, raf, pointerId=null, keyboard=false;
  let feedback=t('prompt'),since=0,flash=0;
  const bankX=.78,riverX=.47;
  function holding(){return pointerId!==null||keyboard;}
  function updateButton(){
    button.textContent=t(holding()?'latched':'grab');
    button.style.background=holding()?'#a3d9ad':'#ffd58d';button.setAttribute('aria-pressed',String(holding()));
  }
  function down(e){if(!active||pointerId!==null||e.button!==0)return;e.preventDefault();pointerId=e.pointerId;shell.setPointerCapture?.(pointerId);updateButton();}
  function up(e){if(pointerId===e.pointerId){pointerId=null;updateButton();}}
  function keydown(e){if(![' ','ArrowRight','Enter'].includes(e.key)||e.target.closest?.('input,textarea,select'))return;if(e.target.closest?.('button')&&!shell.contains(e.target))return;e.preventDefault();if(!e.repeat){keyboard=true;updateButton();}}
  function keyup(e){if([' ','ArrowRight','Enter'].includes(e.key)){keyboard=false;updateButton();}}
  function blur(){keyboard=false;pointerId=null;updateButton();}
  shell.addEventListener('pointerdown',down,{signal});shell.addEventListener('pointerup',up,{signal});shell.addEventListener('pointercancel',up,{signal});
  window.addEventListener('keydown',keydown,{signal});window.addEventListener('keyup',keyup,{signal});window.addEventListener('blur',blur,{signal});
  function evaluate() {
    const pearl=course[next]==='pearl';
    const matched=pearl?x<=.58:x>=.66;
    if(matched){
      const base=pearl?100:80;if(pearl)pearls++;else safe++;
      streak++;const bonus=streak%4===0?50:0;score+=base+bonus;
      feedback=t(pearl?'catch':'dodge')+' '+gameNumbers(api.lang, '+'+(base+bonus));
      if(bonus)feedback+=t('combo');
      api.tone?.(pearl?730:470,.08);
    } else {
      streak=0;feedback=t(pearl?'miss':'swirl');if(!pearl)flash=.5;api.tone?.(165,.09);
    }
    since=elapsed;points.textContent=t('points',score);meter.textContent=t('pearls',pearls);next++;
  }
  function draw(){
    const w=Math.max(172,Math.round(area.clientWidth*.60)),h=Math.max(100,Math.round(area.clientHeight*.6));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    const speed=Math.max(53,h*.42),py=h*.68;
    const r=(xx,yy,width,height,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(xx),Math.round(yy),Math.ceil(width),Math.ceil(height));};
    r(0,0,w,h,'#5fa7a8');const left=w*.18,right=w*.85;
    for(let y=0;y<h;y+=3){
      const wave=Math.sin(y*.047-elapsed*1.2)*3;
      r(0,y,left+wave,3,'#aec17b');r(0,y,left-4+wave,3,'#5a8b70');r(0,y,left-8+wave,3,'#496e5d');
      r(right+wave,y,w-right+6,3,'#d3c58b');r(right+4+wave,y,w-right+5,3,'#7f9b6a');r(right+10+wave,y,w-right,3,'#577b60');
    }
    for(let k=0;k<40;k++){
      const xx=left+7+((k*73)%(Math.max(14,Math.round(right-left-13)))), yy=(k*61+elapsed*speed*.81)%(h+10)-5;
      r(xx,yy,2+k%4,1,k%3?'#87c2b6':'#407e87');if(k%5===0)r(xx+2,yy+2,3,1,'#a3d4bb');
    }
    for(let k=0;k<12;k++){
      const yy=(k*53+elapsed*speed*.56)%(h+12)-7, xx=(k%2?right+14:left-15)+Math.sin(k*2)*3;
      r(xx,yy,5,3,'#49775b');r(xx+2,yy-3,2,4,'#a3b97d');
    }
    // A continuous rocky ledge along the shore is always within reach.
    const sx=w*bankX;
    for(let k=-1;k<Math.ceil(h/20)+2;k++){
      const yy=k*20+(elapsed*speed*.28)%20,xx=sx+1+Math.sin(k*7)*2;
      r(xx,yy-4,w*.13,11,'#557980');r(xx+3,yy-7,w*.1,11,'#85958a');r(xx+5,yy-6,w*.07,3,'#c0bd91');
    }
    const px=w*riverX;
    r(px-32,py+10,64,1,'#80b7b0');r(px-26,py+12,52,1,'#8fcaba');
    for(let k=Math.max(0,next-1);k<course.length;k++){
      const y=py+(elapsed-times[k])*speed;if(y< -28)break;if(y>h+22)continue;
      if(k<next && course[k]==='pearl')continue;
      if(course[k]==='pearl'){
        r(px-7,y-3,14,7,'#517b83');r(px-5,y-6,10,12,'#557a8b');r(px-6,y-4,12,8,'#d3cbe5');r(px-4,y-5,8,9,'#f8ecd0');
        r(px-3,y-4,4,3,'#fffadf');r(px+3,y+2,3,2,'#beadcb');
        const blink=Math.floor(elapsed*5+k)%2===0;
        if(blink){r(px+8,y-8,6,1,'#fff8ce');r(px+10,y-10,1,5,'#fff8ce');}
      }else{
        for(let j=0;j<98;j++){
          const a=j*.17+elapsed*3,radius=1+j*.16;
          r(px+Math.cos(a)*radius,y+Math.sin(a)*radius*.62,2,2,j%6<=1?'#bad6c2':'#397687');
        }
        r(px-3,y-2,6,4,'#315665');
      }
    }
    const drift=holding()?0:Math.sin(elapsed*3)*2,zoom=Math.max(1,Math.min(1.7,w/210)), xx=x*w, yy=py+drift;
    if(flash>0)ctx.globalAlpha=.55+.4*Math.abs(Math.sin(flash*35));
    ctx.save();ctx.translate(Math.round(xx),Math.round(yy));ctx.rotate(flash>0?Math.sin(flash*30)*.3:0);
    const colors={r:'#bb5951',o:'#f08c69',y:'#ffbf8b',d:'#674a50',w:'#fff3cb',b:'#344d55'};
    sprite.forEach((s,j)=>[...s].forEach((ch,i)=>{if(colors[ch])r((i-12)*zoom,(j-6)*zoom,zoom,zoom,colors[ch]);}));
    ctx.restore();ctx.globalAlpha=1;
    if(!holding()&&flash<=0){
      ctx.font='bold 9px monospace';ctx.fillStyle='#fff3c9';ctx.fillText('z',xx+w*.037,yy-11+Math.sin(elapsed*2));ctx.fillText('Z',xx+w*.056,yy-17);
    }
  }
  function frame(ms){
    if(!active)return;if(!last)last=ms;const dt=Math.min(.08,(ms-last)/1000);last=ms;elapsed+=dt;
    x+=((holding()?bankX:riverX)-x)*Math.min(1,dt*8);flash=Math.max(0,flash-dt);
    if(next<course.length&&elapsed>=times[next])evaluate();
    if(elapsed>=finish){active=false;api.end({score,...t.result('result',pearls,safe)});return;}
    left.textContent=t('time',Math.ceil(finish-elapsed));
    notice.textContent=elapsed-since<1.25?feedback:t(holding()?'holding':'drifting');
    draw();raf=requestAnimationFrame(frame);
  }
  updateButton();points.textContent=t('points',0);meter.textContent=t('pearls',0);raf=requestAnimationFrame(frame);
  return ()=>{active=false;cancelAnimationFrame(raf);listeners.abort();shell.remove();};
}
