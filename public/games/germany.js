import { newGameNumbers } from '../intl/game-numbers.js';
import { roundCopy } from '../intl/rounds.js';
import { isRtl } from '../intl/direction.js';
// A mirror is either a forward slash (1) or a backward slash (0).
const roofs = [
  { row: 2, target: [2,-1], mirrors: [[2,2,0]], minimum: 1 },
  { row: 1, target: [5,3], mirrors: [[1,1,1],[1,3,1]], minimum: 2 },
  { row: 2, target: [5,3], mirrors: [[1,2,0],[1,0,1],[3,0,1],[3,3,1]], minimum: 3 },
];
const copy = {
  ...roundCopy('germany', 'result'),
  ja: {unit:' 秒', roof:'屋根', hint:'鏡をタップして、太陽の光を金の顔へ。', mirror:'鏡', hit:'朝日が届いた！', miss:'雲に隠れた…', points:'点', result:n=>'朝日が届いた屋根 '+n+'/3' },
  en: {unit:' s', roof:'Roof', hint:'Tap mirrors to send sunlight to the golden face.', mirror:'Mirror', hit:'The sun is shining!', miss:'Clouds rolled in…', points:'pts', result:n=>'Roofs lit up: '+n+'/3' },
  zh: {unit:' 秒', roof:'屋顶', hint:'点镜子转动，把晨光引向金色的脸。', mirror:'镜子', hit:'照到了！', miss:'云遮住了太阳…', points:'分', result:n=>'点亮屋顶 '+n+'/3' },
  hi: {unit:' से.', roof:'छत', hint:'आईने घुमाकर धूप सुनहरे चेहरे तक पहुँचाएँ।', mirror:'आईना', hit:'धूप पहुँच गई!', miss:'बादल छा गए…', points:'अंक', result:n=>'धूप से रोशन छतें: '+n+'/3' },
  es: {unit:' s', roof:'Tejado', hint:'Gira los espejos y lleva la luz a la cara dorada.', mirror:'Espejo', hit:'¡Llegó la luz!', miss:'Las nubes taparon el sol…', points:'pts', result:n=>'Tejados iluminados: '+n+'/3' },
  ar: {unit:' ث', roof:'السطح', hint:'أدِر المرايا لتصل أشعة الشمس إلى الوجه الذهبي.', mirror:'المرآة', hit:'وصل ضوء الشمس!', miss:'حجبت الغيوم الشمس…', points:'نقطة', result:n=>'عدد الأسطح التي أضاءتها الشمس: '+n+'/3' }
};

function ray(roof, directions) {
  let x=-1, y=roof.row, dx=1, dy=0;
  const seen=new Set(), path=[[x,y]];
  for (let i=0;i<60;i++) {
    x+=dx; y+=dy;
    if(x<0||x>=5||y<0||y>=4) { path.push([x,y]); break; }
    const key=[x,y,dx,dy].join(',');
    if(seen.has(key)) break;
    seen.add(key);
    const j=roof.mirrors.findIndex(m=>m[0]===x&&m[1]===y);
    if(j>=0){path.push([x,y]);[dx,dy]=directions[j]?[-dy,-dx]:[dy,dx];}
  }
  return { path, success:x===roof.target[0]&&y===roof.target[1] };
}
function element(tag, css, content='') {
  const el=document.createElement(tag);el.style.cssText=css;el.textContent=content;return el;
}
export function mount(stage,api) {
  const lang=Object.hasOwn(copy,api.lang)?api.lang:'ja', text=copy[lang];
  const root=element('div','width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;user-select:none;color:#ffedc9;background:#423449;font:bold 14px system-ui;touch-action:none');
  root.lang=lang; root.dir='ltr';
  const header=element('div','min-height:34px;padding:5px 10px;display:flex;align-items:center;justify-content:space-between;gap:5px;border-bottom:2px solid #81647a;background:#3d344c;box-sizing:border-box;');
  const round=element('b',''),timer=element('span','color:#ffd395'),points=element('b','');header.append(round,timer,points);
  const field=element('div','position:relative;flex:1;min-height:0;');
  const canvas=element('canvas','display:block;width:100%;height:100%;image-rendering:pixelated;');canvas.setAttribute('aria-label',text.hint);
  const controls=element('div','position:absolute;inset:0;');
  field.append(canvas,controls);
  const note=element('output','display:grid;place-items:center;text-align:center;padding:5px 7px;min-height:34px;box-sizing:border-box;font-size:clamp(11px,3.1vw,14px);line-height:1.25;color:#fee5a8;',text.hint);
  if(isRtl(lang)) [round,timer,points,note].forEach(item=>{ item.dir='rtl'; });
  note.setAttribute('aria-live','polite');root.append(header,field,note);stage.replaceChildren(root);
  const ctx=canvas.getContext('2d'),controller=new AbortController();
  let level=0, turns=0, score=0, solved=0, remaining=12, transition=0, active=true, last=0, t=0, raf, dirs=[], route;
  let buttons=[];
  function mark() { points.textContent=newGameNumbers(lang,score+' '+text.points);timer.textContent=newGameNumbers(lang,Math.ceil(Math.max(0,remaining))+text.unit); }
  function bounds() {
    const w=Math.max(1,field.clientWidth),h=Math.max(1,field.clientHeight);
    const cell=Math.min(w/7.12,h/6.4,70);
    return { w,h,cell, bx:(w-4*cell)/2, by:(h-3*cell)/2 };
  }
  function align() {
    const {cell,bx,by}=bounds(),size=Math.max(42,cell*.90);
    roofs[level].mirrors.forEach(([x,y],i)=>{
      const b=buttons[i];b.style.left=bx+cell*x-size/2+'px';b.style.top=by+cell*y-size/2+'px';b.style.width=size+'px';b.style.height=size+'px';
    });
  }
  function next() {
    remaining=12;transition=0;turns=0;
    const roof=roofs[level];
    dirs=roof.mirrors.map(m=>m[2]);route=ray(roof,dirs);buttons=[];controls.replaceChildren();
    roof.mirrors.forEach((_,i)=>{
      const b=element('button','position:absolute;border:0;background:transparent;border-radius:6px;padding:0;cursor:pointer;color:transparent;touch-action:manipulation;');
      b.type='button';b.setAttribute('aria-label',newGameNumbers(lang,text.mirror+' '+(i+1)));b.addEventListener('click',()=>turn(i),{signal:controller.signal});
      controls.append(b);buttons.push(b);
    });
    align();round.textContent=newGameNumbers(lang,text.roof+' '+(level+1)+'/3');note.textContent=text.hint;mark();
  }
  function closeRound(success) {
    if(transition||!active)return;
    if(success){
      const value=Math.max(100,300-25*Math.max(0,turns-roofs[level].minimum));
      score+=value;solved++;note.textContent=newGameNumbers(lang,text.hit+' +'+value);api.tone?.(760,.13);
    }else{note.textContent=text.miss;api.tone?.(190,.12);}
    transition=1.1;mark();
  }
  function turn(i) {
    if(!active||transition||i>=dirs.length)return;
    turns++;dirs[i]=1-dirs[i];route=ray(roofs[level],dirs);api.tone?.(390+i*75,.04);
    if(route.success) closeRound(true);
  }
  function key(e){
    if(!['1','2','3','4'].includes(e.key)||e.repeat||e.target.closest?.('input,select,textarea'))return;
    e.preventDefault();turn(Number(e.key)-1);
  }
  function draw() {
    const {w,h,cell,bx,by}=bounds(), ratio=.75,W=Math.round(w*ratio), H=Math.round(h*ratio);
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const square=(x,y,ww,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(ww),Math.round(hh));};
    const poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(Math.round(x),Math.round(y)):ctx.moveTo(Math.round(x),Math.round(y)));ctx.closePath();ctx.fill();};
    const line=(x,y,xx,yy,wide,c)=>{ctx.strokeStyle=c;ctx.lineWidth=wide;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.stroke();};
    const grad=ctx.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#997b99');grad.addColorStop(.57,'#eaa691');grad.addColorStop(1,'#f4ce96');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    for(let i=0;i<8;i++){const x=(i*69+t*2.7)%(w+50)-25,y=(i%4)*h*.09+13;
      square(x,y,28+i%3*6,3,'#efd3ad');square(x+5,y-3,14,3,'#efd3ad');}
    for(let i=-1;i<10;i++){
      const x=i*w/8,y=h*(.72+.07*Math.sin(i*12.7));
      square(x,y,w*.14,h-y,'#976d7b');
      poly([[x-3,y],[x+w*.067,y-h*.105],[x+w*.15,y]],'#866574');
      for(let j=0;j<3;j++)square(x+5+j*w*.037,y+8,3,5,'#f0b981');
    }
    const at=([x,y])=>[bx+x*cell,by+y*cell];
    const [ox,oy]=at([-.51,-.52]);square(ox-3,oy-3,cell*5.02+6,cell*4.04+6,'#6b5365');
    square(ox,oy,cell*5.02,cell*4.04,'#d69b8d');
    for(let row=0;row<4;row++)for(let col=0;col<5;col++){
      const [x,y]=at([col,row]);square(x-cell*.48,y-cell*.48,cell*.96,cell*.96,(row+col)%2?'#dcb09a':'#dfb6a0');
      square(x-cell*.38,y-cell*.38,2,2,'#c4978b');square(x+cell*.35,y+cell*.35,2,2,'#c4978b');
    }
    const source=at([-.9,roofs[level].row]),goalCell=roofs[level].target.map(v=>v<0?-.88:v===5?4.88:v),goal=at(goalCell);
    const pts=route.path.map(([x,y])=>at([Math.max(-.88,Math.min(4.88,x)),Math.max(-.88,Math.min(3.88,y))]));
    for(let j=1;j<pts.length;j++){
      const a=pts[j-1],b=pts[j];line(...a,...b,cell*.15,'#e7b971');line(...a,...b,Math.max(3,cell*.075),'#fff0aa');
      const f=(t*1.3+j*.28)%1;square(a[0]+(b[0]-a[0])*f-2,a[1]+(b[1]-a[1])*f-2,4,4,'#fffbd9');
    }
    const s=cell*.20;
    for(let i=0;i<8;i++){const a=i*Math.PI/4;line(source[0]+Math.cos(a)*s*1.3,source[1]+Math.sin(a)*s*1.3,source[0]+Math.cos(a)*s*1.7,source[1]+Math.sin(a)*s*1.7,3,'#ffdb88');}
    square(source[0]-s,source[1]-s*.62,2*s,1.24*s,'#ffe8a1');square(source[0]-s*.62,source[1]-s,1.24*s,2*s,'#fff0b6');
    const [gx,gy]=goal,g=cell*.28;
    square(gx-g,gy-g*.64,2*g,g*1.44,'#71515a');square(gx-g*.7,gy-g,1.4*g,2*g,'#ad795e');
    square(gx-g*.8,gy-g*.6,1.6*g,g*1.25,route.success?'#ffe181':'#e9b774');
    square(gx-g*.52,gy-g*.32,g*.22,g*.17,'#725459');square(gx+g*.25,gy-g*.32,g*.22,g*.17,'#725459');
    square(gx-g*.39,gy+g*.14,g*.78,g*.32,route.success?'#fff1ad':'#725459');
    for(let j=0;j<dirs.length;j++){
      const [x,y]=at(roofs[level].mirrors[j]);const z=cell*.26, tilt=dirs[j]?-1:1;
      square(x-z*.85,y+z*.62,z*1.7,z*.62,'#926e65');square(x-z*1.05,y+z*1.1,z*2.1,z*.23,'#655568');
      line(x-z,y-tilt*z,x+z,y+tilt*z,z*.62,'#4f5069');line(x-z,y-tilt*z-1,x+z,y+tilt*z-1,z*.34,'#b7e0dd');
      square(x-z*.95,y-z*1.22,z*.8,z*.80,'#60566d');
      ctx.font='bold '+Math.max(10,cell*.225)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff2ca';ctx.fillText(newGameNumbers(lang,String(j+1)),x-z*.56,y-z*.78);
    }
  }
  function frame(ms){
    if(!active)return;if(!last)last=ms;const dt=Math.max(0,Math.min(.09,(ms-last)/1000));last=ms;t+=dt;
    if(transition){transition-=dt;if(transition<=0){transition=0;if(level===roofs.length-1){
      active=false;const details=Object.fromEntries(Object.entries(copy).map(([k,v])=>[k,v.result(solved)]));api.end({score,detail:details[lang],details});return;
    }level++;next();}}
    else {remaining-=dt;mark();if(remaining<=0)closeRound(false);}
    draw();raf=requestAnimationFrame(frame);
  }
  next();const resizer=new ResizeObserver(align);resizer.observe(field);window.addEventListener('keydown',key,{signal:controller.signal});draw();raf=requestAnimationFrame(frame);
  return ()=>{active=false;cancelAnimationFrame(raf);resizer.disconnect();controller.abort();root.remove();};
}
