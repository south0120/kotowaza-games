import { newGameNumbers } from '../intl/game-numbers.js';
import {playText} from '../intl/play-b.js';

const sprites = {
  '気球': [
    '.....rrrrr.....','...rryrryrrr...','..rryrrryrryr..','.rryrrryrrryrr.',
    '.rryrrryrrryrr.','..rryrrryrryr..','...rryrryrrr...','.....rrrrr.....',
    '......b.b......','......b.b......','......www......','......www......'],
  '飛行機': [
    '..........bb....','.........bbb....','..b.....bbbb....','..bb...bwwb.....',
    '.bbbbbbwwwwwwbb.','..wwwwwwwwrrrwww','...bbbbwbbbbbbb.','......wwb.......','.....wwb........','....bbb.........'],
  '傘': ['......b......','.....rrr.....','...rrryrrr...','..rrryyyrrr..','.rrryyyyyrrr.','rrrryyryyrrrr','..r...b...r..','......b......','......b......','....b.b......','....bbb......'],
  'たこ': ['......r......','.....ryr.....','....ryyyr....','...rrryrrr...','..rrrbybrrr..','...rrbybrr...','....rryrr....','.....ryr.....','......r......','......w......','.....ww......','....w..r.....','.....rr......'],
  '土星': ['...............','.....yyyy...ww.','....yyyyyy.ww..','...yyyryyyww...','...yyrrywwyy...','..wwwrwwyyyy...','.wwwwwwryyy....','ww..yyyyyy.....','....yyyyy......'],
  '飛行船': ['.....wwwww......','...wwyywywww....','..wyywywywyww..w','.wwyyyyyyywww.ww','wwrrwwwwwwwwwwww','.wwrrwwwwwwww.ww','..wwwwwwwwww...w','.....b..b.......','.....bbbbb......'],
};
const palettes={r:'#e7775e',y:'#f7cd76',w:'#e8ead0',b:'#535974'};
function shuffle(list) {
  for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
  return list;
}
export function mount(stage,api) {
  const t = playText('frog', api.lang);
  const screen=document.createElement('div');
  screen.style.cssText='width:100%;height:100%;display:flex;flex-flow:column;overflow:hidden;background:#344554;color:#fff1cb;touch-action:none;font:bold 14px system-ui;';
  const hud=document.createElement('div');
  hud.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:#293c48;border-bottom:3px solid #5b7570';
  const left=document.createElement('span'),clockText=document.createElement('span'),points=document.createElement('span');
  hud.append(left,clockText,points);
  const area=document.createElement('div');area.style.cssText='position:relative;flex:1;min-height:0;overflow:hidden;';
  const canvas=document.createElement('canvas');canvas.style.cssText='width:100%;height:100%;display:block;image-rendering:pixelated;';canvas.setAttribute('aria-label',t('help'));
  const note=document.createElement('output');note.style.cssText='position:absolute;bottom:5px;left:10%;width:80%;text-align:center;color:#fff1cf;font:bold 14px system-ui;text-shadow:1px 2px #263445;';
  area.append(canvas,note);
  const bar=document.createElement('div');bar.style.cssText='display:flex;gap:5px;padding:6px 7px 9px;background:#293c48;';
  const buttons=Array.from({length:3},(_,j)=>{
    const btn=document.createElement('button');btn.type='button';
    btn.style.cssText='flex:1;min-width:0;min-height:43px;padding:2px;border:2px solid #233543;border-bottom:4px solid #b29370;background:#f8e5b9;color:#293c48;border-radius:5px;font:bold 16px system-ui;touch-action:manipulation;';
    btn.onclick=()=>answer(j);bar.append(btn);return btn;
  });
  for(const item of [left,clockText,points,note,...buttons]) item.dir=t.direction;
  screen.append(hud,area,bar);stage.replaceChildren(screen);
  const ctx=canvas.getContext('2d'), keys=Object.keys(sprites), deck=shuffle([...keys]).slice(0,5);
  const maxTime=5;
  let idx=0,score=0,correct=0,active=true,elapsed=0,rest=0,last=0,raf,choices=[];
  function setup() {
    elapsed=0;rest=0;const other=shuffle(keys.filter(k=>k!==deck[idx]));
    choices=shuffle([deck[idx],...other.slice(0,2)]);buttons.forEach((b,j)=>{
      b.textContent=newGameNumbers(api.lang,String(j+1))+' '+t(choices[j]); b.disabled=false;b.style.background='#f8e5b9';
    });
    left.textContent=t('round',idx+1);points.textContent=t('points',score);note.textContent=t('prompt');
  }
  function answer(j) {
    if(!active||rest>0)return;
    const hit=choices[j]===deck[idx], value=hit?(elapsed<=2?300:200):0;
    score+=value;if(hit)correct++;
    buttons.forEach((b,k)=>{b.disabled=true;if(choices[k]===deck[idx])b.style.background='#a8d6aa';else if(j===k)b.style.background='#efa990';});
    note.textContent=hit?t('correct',t(deck[idx]),value):t('reveal',t(deck[idx]));
    points.textContent=t('points',score);api.tone?.(hit?680:220,.1);rest=.95;
  }
  function key(e) {
    if(!['1','2','3'].includes(e.key)||e.repeat||e.target.closest?.('input,select,textarea'))return;
    e.preventDefault();answer(Number(e.key)-1);
  }
  function draw() {
    const w=Math.max(200,Math.round(area.clientWidth*.7)), h=Math.max(110,Math.round(area.clientHeight*.7));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    const r=(x,y,width,height,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.ceil(width),Math.ceil(height));};
    const cx=w*.5,cy=h*.46,rad=Math.min(w*.24,h*.32);
    r(0,0,w,h,'#314955');
    // The opening is made of offset rings of slate and moss-covered stone.
    const bricks=['#455e66','#50666b','#5d726e','#4c6163','#6c7b70'];
    for(let row=0;row<h/16;row++){
      for(let col=-1;col<w/31+1;col++){
        const x=col*31+(row%2)*15,y=row*16;
        r(x+1,y+1,29,14,bricks[Math.abs(col*3+row*7)%bricks.length]);r(x+3,y+1,24,2,'#76867a');
        if(Math.abs(col*3+row*5)%7===0){r(x+5,y-1,15,4,'#718952');r(x+7,y+2,5,5,'#58794f');}
      }
    }
    const disk=(radius,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.fill();};
    disk(rad+12,'#293c49');disk(rad+9,'#9ea789');disk(rad+5,'#637e72');disk(rad+2,'#263e4b');
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,rad,0,Math.PI*2);ctx.clip();
    const sky=ctx.createLinearGradient(0,cy-rad,0,cy+rad);
    sky.addColorStop(0,'#6face0');sky.addColorStop(1,'#cfebc9');ctx.fillStyle=sky;ctx.fillRect(cx-rad,cy-rad,rad*2,rad*2);
    const clouds=[[.27,-.58],[1.1,.37],[-.7,.32]];
    for(let k=0;k<clouds.length;k++){
      const [px,py]=clouds[k],x=cx+px*rad-elapsed*1.7,y=cy+py*rad;
      r(x-15,y,32,4,'#e5f2d7');r(x-6,y-4,13,5,'#e5f2d7');
    }
    const sprite=sprites[deck[idx]], time=rest?elapsed:Math.min(elapsed,5);
    const center=rest?cx:cx+Math.sin(time*2.35-1.1)*rad*.91;
    const scale=Math.max(1.2,Math.min(3.6,rad*.15));
    const left=center-sprite[0].length*scale/2,up=cy-sprite.length*scale/2+Math.sin(time*2)*rad*.08;
    sprite.forEach((line,j)=>[...line].forEach((ch,k)=>{if(palettes[ch])r(left+k*scale,up+j*scale,scale,scale,palettes[ch]);}));
    ctx.restore();
    // A resident observer peers over the low front edge of the well.
    const frog=['..DDD...DDD..','.DGGGD.DGGGD.','.DWLWD.DWLWD.','DGGGGGGGGGGGD','DGGGGGGGGGGGD','.DGGDDDDDGGD.','..DGGGGGGGD..','...DDDDDDD...'];
    const s=Math.max(1.4,Math.min(2.4,h*.012)), fx=cx-6*s,fy=cy+rad+9;
    frog.forEach((line,j)=>[...line].forEach((ch,k)=>{const c={D:'#2e4944',G:'#80b96d',W:'#f4edbd',L:'#324849'}[ch];if(c)r(fx+k*s,fy+j*s,s,s,c);}));
  }
  function frame(ms) {
    if(!active)return;if(!last)last=ms;const dt=Math.min(.08,(ms-last)/1000);last=ms;
    if(rest>0){rest-=dt;if(rest<=0){if(idx===4){active=false;api.end({score,...t.result('result',correct)});return;}idx++;setup();}}
    else {elapsed+=dt;if(elapsed>=maxTime)answer(-1);}
    clockText.textContent=t('time',Math.max(0,Math.ceil(maxTime-elapsed)));
    draw();raf=requestAnimationFrame(frame);
  }
  setup();window.addEventListener('keydown',key);raf=requestAnimationFrame(frame);
  return ()=>{active=false;cancelAnimationFrame(raf);window.removeEventListener('keydown',key);screen.remove();};
}
