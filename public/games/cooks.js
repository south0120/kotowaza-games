import { isRtl } from '../intl/direction.js';
import { gameNumbers, gameText, gameResult } from '../intl/play-a.js';

const foods = [
  [["トマト", "Tomato", "番茄"],'#ec6553','#ffa082',['..ggg...','.mmggmm.','mmmmmlmm','mmmmmlmm','mmmmmmmm','.mmmmmm.','..mmmm..']],
  [["にんじん", "Carrot", "胡萝卜"],'#ed9849','#ffcb68',['.....ggg','....ggg.','...mmlg.','..mmlmm.','.mmlmm..','.mmm....','mm......','m.......']],
  [["きのこ", "Mushroom", "蘑菇"],'#b96963','#ffdfac',['...mm...','..mmmm..','.mlmmlm.','mmmmmmmm','..llll..','...ll...','..llll..']],
  [["たまねぎ", "Onion", "洋葱"],'#d9a16d','#ffe0a5',['...g....','...gg...','..mmlm..','.mmmlmm.','mmmmlmmm','.mmmlmm.','..mmmm..','...mm...']],
];
const menus = [
  [["赤いスープ", "Red Soup", "红汤"],[0,3],[0,0,2,3]], [["森のスープ", "Forest Soup", "森林汤"],[1,2],[3,2,2,1]],
  [["畑のスープ", "Garden Soup", "田园汤"],[3,1],[3,0,1,1]], [["夕焼けスープ", "Sunset Soup", "晚霞汤"],[0,2],[1,0,2,3]],
];
export function mount(stage, api) {
  const tr = gameText(api.lang);
  const canvas = document.createElement('canvas');
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label',tr("注文と同じ具を一つずつ入れましょう。下で入れる、上またはスペースでよける。", "Add each ingredient on the order once. Press Down to add, or Up or Space to skip.", "订单上的食材各放一份。按下键加入，按上键或空格键跳过。"));
  canvas.style.cssText='display:block;width:100%;height:100%;touch-action:none;outline:none;image-rendering:pixelated';
  stage.replaceChildren(canvas);
  const ctx=canvas.getContext('2d'), w=360, ink='#342b40';
  let h=400, round=0, i=0, score=0, right=0, bowls=0, clean=true, received=new Set();
  let clock=0, last=0, elapsed=0, pause=0, message='', good=true, active=true, raf, pointer=null;
  const seconds=1.55;
  function rect(x,y,width,height,color) {
    ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(width),Math.round(height));
  }
  function txt(text,x,y,size,color=ink,align='center') {
    ctx.font='bold '+size+'px system-ui,sans-serif';ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.direction=isRtl(api.lang) ? 'rtl' : 'ltr';ctx.fillText(gameNumbers(api.lang,text),x,y);
  }
  function panel(x,y,width,height,color) {
    rect(x,y+2,width,height,ink);rect(x+2,y,width-4,height,ink);rect(x+3,y+2,width-6,height-3,color);
  }
  function icon(id,x,y,scale) {
    const [,main,light,rows]=foods[id], cols={m:main,l:light,g:'#3e8060'};
    for(const shadow of [true,false]) rows.forEach((row,j)=>[...row].forEach((pixel,k)=>{
      if(cols[pixel]) rect(x+k*scale+(shadow?1:0),y+j*scale+(shadow?2:0),scale,scale,shadow?'#8c4c49':cols[pixel]);
    }));
  }
  function act(accept) {
    if(!active||pause) return;
    const [,wants,offers]=menus[round], id=offers[i];
    good=accept===(wants.includes(id)&&!received.has(id));
    if(accept) received.add(id);
    if(good){score+=100;right++;} else clean=false;
    const food = tr(...foods[id][0]);
    message = (good ? '◎ ' : '× ') + (accept ? tr.withValues('added', [food], food + 'を入れた', 'Added: ' + food, '已加入' + food, 'डाला: ' + food, 'Añadido: ' + food, 'أُضيف: ' + food) : tr.withValues('skipped', [food], food + 'をよけた', 'Skipped: ' + food, '已跳过' + food, 'छोड़ा: ' + food, 'Omitido: ' + food, 'تخطيت: ' + food));
    api.tone?.(good?650:173,.06);i++;
    if(i===offers.length && clean){score+=200;bowls++;message=tr("注文どおり！  +200", "Perfect order! +200", "订单完成！+200");}
    pause=clock+(i===offers.length?1.18:.5);
  }
  function draw() {
    const [title,wants,offers]=menus[round], compact=h<310;
    const top=compact?60:83, base=h-52;
    const potY=base-(compact?34:51), handY=top+(potY-top)*.55;
    rect(0,0,w,h,'#fff0cf');rect(0,top,w,base-top,'#a6cfc5');
    for(let y=top;y<base;y+=20){
      rect(0,y,w,1,'#85ada9');
      for(let x=((y-top)/20%2)*-20;x<w;x+=40)rect(x,y,1,20,'#85ada9');
    }
    for(let x=0;x<w;x+=12) rect(x,0,12,5,x%24?'#e99b70':'#de6251');
    txt(tr("注文 ", "Order ", "订单 ")+(round+1)+'/4',10,compact?15:21,13,ink,'left');
    txt(tr(...title),180,compact?15:21,15);txt(score+tr(" 点", " pts", "分"),350,compact?15:21,13,'#93443a','right');
    const cy=compact?25:37;
    wants.forEach((id,j)=>{
      const x=44+j*142, done=received.has(id);
      panel(x,cy,128,compact?28:35,done?'#bfdbc2':'#fff9e8');icon(id,x+7,cy+4,2.5);
      txt(tr(...foods[id][0]),x+35,cy+(compact?14:18),13,ink,'left');if(done)txt('✓',x+110,cy+16,16,'#28764f');
    });
    rect(0,base-7,w,9,'#766376');rect(0,base-7,w,3,'#ca9e89');
    rect(112,base-10,136,6,ink);
    for(let x=134;x<233;x+=16){
      const s=4+Math.floor((Math.sin(clock*9+x)+1)*2);
      rect(x,base-11-s,8,s+2,'#ff8144');rect(x+2,base-10-s,3,s,'#ffdb78');
    }
    const depth=compact?18:33;
    rect(129,potY+3,102,depth,ink);rect(134,potY+depth+2,92,4,ink);
    rect(132,potY+6,96,depth-6,'#bd504a');rect(136,potY+8,7,depth-10,'#f39473');
    rect(112,potY+7,17,7,ink);rect(231,potY+7,17,7,ink);
    rect(122,potY,116,8,ink);rect(126,potY+2,108,4,'#f8b563');
    for(let j=0;j<3;j++){
      const dy=(clock*12+j*7)%20;rect(151+j*28+Math.sin(dy*.22)*2,potY-dy-4,3,5,'#eff4de');
    }
    if(!pause){
      const id=offers[i], left=(round+i)%2===0;
      const pct=Math.min(1,elapsed/seconds), reach=37+Math.min(1,pct*1.45)*106, x=left?reach:w-reach;
      const a=left?0:x+14, end=left?x-14:w;
      rect(a,handY+6,end-a,20,ink);rect(a,handY+9,end-a,13,left?'#f0b450':'#b97daa');
      rect(left?x-36:x+10,handY+5,23,18,'#ffead7');
      rect(x-15,handY+3,31,16,ink);rect(x-13,handY+5,27,11,'#ebb488');
      rect(x-22,handY,44,5,ink);rect(x-19,handY,38,2,'#e6f4db');icon(id,x-11,handY-24,3);
      txt(tr(...foods[id][0]),Math.max(42,Math.min(318,x)),handY-32,13);
      rect(141,top+5,78,4,'#739c91');rect(141,top+5,78*(1-pct),4,pct<.75?'#ffe4a0':'#ef6352');
    } else {
      panel(70,handY-15,220,28,good?'#fff1bd':'#ffc6ac');txt(message,180,handY,14);
    }
    rect(0,h-48,w,48,'#fae8c4');
    panel(7,h-42,170,33,'#abd6aa');panel(183,h-42,170,33,'#f0aa96');
    txt(tr("↓  入れる", "↓  Add", "↓  加入"),92,h-25,16);txt(tr("↑  よける", "↑  Skip", "↑  跳过"),267,h-25,16);
  }
  function frame(ts) {
    if(!active) return;
    if(!last)last=ts;
    const dt=Math.min(.08,(ts-last)/1000);last=ts;clock+=dt;
    if(pause && clock>=pause){
      pause=0;elapsed=0;
      if(i===menus[round][2].length){
        if(round===menus.length-1){
          active=false;api.end(gameResult(api.lang, score, 'cooksResult', [right, bowls], `判断成功 ${right}/16 回 ・ 注文どおり ${bowls}/4 皿`, `You made ${right} of 16 correct choices and served ${bowls} of 4 orders exactly as requested.`, `判断正确${right}/16次，做对了${bowls}/4份汤。`,
      `16 में से ${right} फैसले सही रहे। 4 में से ${bowls} सूप ऑर्डर के मुताबिक बने।`,
      `Acertaste ${right} de 16 decisiones y preparaste ${bowls} de 4 sopas tal como se pidieron.`,
      `اتخذت ${right} من أصل 16 قرارًا صحيحًا، وقدّمت ${bowls} من أصل 4 أطباق حساء مطابقة للطلب.`));return;
        }
        round++;i=0;clean=true;received=new Set();
      }
    }
    if(!pause){elapsed+=dt;if(elapsed>=seconds)act(true);}
    draw();raf=requestAnimationFrame(frame);
  }
  function resize() {
    const b=stage.getBoundingClientRect();
    h=Math.max(235,Math.round(w*(b.height||400)/(b.width||w)));canvas.width=w;canvas.height=h;
  }
  function down(e) {
    if(e.button!==0||pointer!==null)return;
    e.preventDefault();canvas.focus({preventScroll:true});canvas.setPointerCapture?.(e.pointerId);
    const b=canvas.getBoundingClientRect(),y=(e.clientY-b.top)/b.height*h;
    if(y>=h-45)act((e.clientX-b.left)/b.width<.5);
    else pointer=e.pointerId;
  }
  function up(e){if(e.pointerId===pointer){pointer=null;act(false);}}
  function cancel(){pointer=null;}
  function key(e){
    if(!['ArrowDown','ArrowUp',' '].includes(e.key)||e.target.closest?.('button,input,select,textarea'))return;
    e.preventDefault();if(!e.repeat)act(e.key==='ArrowDown');
  }
  resize();const observer=new ResizeObserver(resize);observer.observe(stage);
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',cancel);
  window.addEventListener('keydown',key);draw();raf=requestAnimationFrame(frame);
  return ()=>{
    active=false;cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('keydown',key);
    canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',cancel);canvas.remove();
  };
}
