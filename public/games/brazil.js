import { newGameNumbers } from '../intl/game-numbers.js';
import { roundCopy } from '../intl/rounds.js';
import { isRtl } from '../intl/direction.js';
const yards = [
  ['*..*','.*#*','*H.*','*#.*'],
  ['*#.*','**H.','.#**','*..*'],
  ['*.#*','.*.*','**H.','*#.*']
];
const copy = {
  ...roundCopy('brazil', 'detail'),
  ja:{unit:' s',score:'得点',yard:'庭',tip:'隣のマスへ一歩ずつ',clear:'庭の粒、ぜんぶ発見！',grain:'粒',label:'めんどりの庭。隣のマスをタップ、スワイプ、または矢印キーで移動。',detail:(n,c)=>'ついばんだ粒は'+n+'粒。'+c+'つの庭を空にした！'},
  en:{unit:' s',score:'Score',yard:'Yard',tip:'Move one square at a time',clear:'Every kernel found!',grain:'kernels',label:'Hen yard. Tap an adjacent square, swipe, or use the arrow keys to move.',detail:(n,c)=>'Kernels collected: '+n+'. Yards cleared: '+c+'.'},
  zh:{unit:' s',score:'得分',yard:'院子',tip:'每次向相邻格子走一步',clear:'玉米粒都找到了！',grain:'粒',label:'母鸡小院。轻点相邻格子、滑动或按方向键移动。',detail:(n,c)=>'啄到了'+n+'粒玉米，清空了'+c+'个院子！'},
  hi:{unit:' से.',score:'अंक',yard:'आँगन',tip:'पास वाले खाने में एक कदम चलें',clear:'सारे दाने मिल गए!',grain:'दाने',label:'मुर्गी का आँगन। पास वाला खाना छुएँ, स्वाइप करें या तीर कुंजियों से चलें।',detail:(n,c)=>'चुगे गए दाने: '+n+' · पूरे आँगन: '+c},
  es:{unit:' s',score:'Puntos',yard:'Patio',tip:'Avanza una casilla por vez',clear:'¡Encontraste todos los granos!',grain:'granos',label:'Patio de la gallina. Toca una casilla contigua, desliza el dedo o usa las flechas para moverte.',detail:(n,c)=>'Granos recogidos: '+n+' · Patios completados: '+c},
  ar:{unit:' ث',score:'النقاط',yard:'الساحة',tip:'انتقل إلى مربع مجاور في كل خطوة',clear:'جمعت كل الحبوب!',grain:'حبوب',label:'ساحة الدجاجة. المس مربعًا مجاورًا أو اسحب إصبعك أو استخدم مفاتيح الأسهم للتحرّك.',detail:(n,c)=>'عدد الحبوب التي جمعتها: '+n+' · عدد الساحات المكتملة: '+c}
};
const hen = [
  '           rr   ','          rRrR  ','          rRrr  ','  bb     cWWcc  ',
  '  bbc  ccWWWWc  ',' bbbBccWWWWkWcyy',' bbBBWwwWWWWccy ','  bBwwwwCWWccr  ',
  '   cwwCCWWcc r  ','   ccCCWWccc    ','    ccccccc     ','     y  y       ','    yy  yy      '
];
const ink={r:'#922e34',R:'#e85b46',b:'#664339',B:'#a5694b',c:'#935f43',C:'#deb988',w:'#eac995',W:'#fff1ca',y:'#f1a633',k:'#352f38'};

export function mount(stage,api){
  const lang=copy[api.lang]?api.lang:'ja', words=copy[lang];
  const canvas=document.createElement('canvas');
  canvas.lang=lang; canvas.dir='ltr';
  canvas.tabIndex=0;
  canvas.setAttribute('aria-label',words.label);
  canvas.style.cssText='display:block;width:100%;height:100%;touch-action:none;image-rendering:pixelated';
  stage.append(canvas);
  const g=canvas.getContext('2d'), events=new AbortController(), options={signal:events.signal};
  let h=400, cell=60, left=40, top=70, board, x, y, fromX, fromY, facing=1, movedAt=-1;
  let yard=0, count=0, cleared=0, taken=0, score=0, clearUntil=null, t=0, previous=null, raf;
  let playing=true, pointer=null;
  function loadYard(){
    board=yards[yard].map(row=>[...row]);
    y=board.findIndex(row=>row.includes('H'));
    x=board[y].indexOf('H'); board[y][x]='.';
    fromX=x;fromY=y;taken=0;movedAt=-1;
  }
  function resize(){
    const r=stage.getBoundingClientRect();
    if(!r.width||!r.height)return;
    h=Math.max(160,Math.round(320*r.height/r.width));
    if(canvas.width!==320)canvas.width=320;
    if(canvas.height!==h)canvas.height=h;
    cell=Math.min(67,Math.floor((h-71)/4));
    left=160-2*cell;top=Math.round((h-4*cell)/2)+1;
    g.imageSmoothingEnabled=false;
  }
  function move(dx,dy){
    if(!playing||clearUntil!==null||document.hidden||t>=35||Math.abs(dx)+Math.abs(dy)!==1)return;
    const nx=x+dx,ny=y+dy;
    if(nx<0||nx>3||ny<0||ny>3||board[ny][nx]==='#')return;
    fromX=x;fromY=y;x=nx;y=ny;movedAt=t;
    if(dx)facing=dx;
    if(board[y][x]!=='*')return;
    board[y][x]='.';score+=100;taken++;count++;
    api.tone?.(480+44*taken,.06);
    if(taken===8){
      score+=100;cleared++;clearUntil=t+.55;
      api.tone?.(970,.11);
    }
  }
  function box(a,b,w,d,color){g.fillStyle=color;g.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(d));}
  function oval(a,b,rx,ry,color){g.beginPath();g.ellipse(a,b,rx,ry,0,0,Math.PI*2);g.fillStyle=color;g.fill();}
  function label(s,a,b,size,color,align='center'){
    g.font='bold '+size+'px system-ui,sans-serif';g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.direction=isRtl(lang)?'rtl':'ltr';g.fillText(newGameNumbers(lang,s),a,b,298);
  }
  function draw(){
    box(0,0,320,h,'#a2bc6c');
    for(let i=0;i<145;i++){
      const px=i*73%322,py=i*113%h;
      box(px,py,3,1,i%3?'#8cab67':'#cfce7b');
    }
    const fence=top-7;
    box(0,fence,320,3,'#805747');box(0,fence-1,320,2,'#ddba83');
    for(let i=5;i<320;i+=19){box(i,fence-4,4,11,'#946c50');box(i,fence-5,3,9,'#eed29b');}
    box(left-3,top-3,4*cell+6,4*cell+7,'#785c43');
    for(let row=0;row<4;row++)for(let col=0;col<4;col++){
      const px=left+col*cell,py=top+row*cell,mx=px+cell/2,my=py+cell/2;
      box(px,py,cell,cell,(col+row)%2?'#cd9565':'#d9a371');
      box(px,py+cell-2,cell,2,'#bf865b');
      for(let j=0;j<7;j++)box(px+(j*19+11)%cell,py+(j*11+4)%cell,3,1,j%2?'#bc825b':'#e8b982');
      if(Math.abs(x-col)+Math.abs(y-row)===1 && board[row][col]!=='#'){
        for(const dx of [-1,1])for(const dy of [-1,1]){
          const a=mx+dx*(cell/2-5),b=my+dy*(cell/2-5);
          box(a-(dx>0?4:0),b,5,2,'#fae9ae');box(a,b-(dy>0?3:0),2,5,'#fae9ae');
        }
      }
      if(board[row][col]==='*'){
        for(const [a,b] of [[-.11,.06],[.09,.01],[.01,-.11]]){
          const gx=mx+a*cell,gy=my+b*cell;
          oval(gx,gy,cell*.091,cell*.102,'#925d32');oval(gx,gy-1.5,cell*.072,cell*.084,'#f9c44f');
          box(gx-2,gy-4,3,2,'#ffe9a0');
        }
      }
      if(board[row][col]==='#'){
        oval(mx,my+cell*.13,cell*.28,cell*.10,'#b77d57');
        oval(mx,my,cell*.23,cell*.20,'#726d61');oval(mx-2,my-3,cell*.19,cell*.16,'#a19b82');
        box(mx-cell*.13,my-cell*.11,cell*.13,2,'#d0c4a6');
      }
    }
    const f=Math.max(0,Math.min(1,(t-movedAt)/.13));
    const cx=left+cell*(.5+fromX+(x-fromX)*f),cy=top+cell*(.5+fromY+(y-fromY)*f);
    oval(cx,cy+cell*.24,cell*.27,cell*.07,'#b88560');
    g.save();g.translate(cx,cy-Math.sin(f*Math.PI)*cell*.1);g.scale(facing,1);
    const s=Math.max(1,Math.floor(cell/19));
    hen.forEach((row,yy)=>[...row].forEach((v,xx)=>{if(ink[v])box((xx-8)*s,(yy-7)*s,s,s,ink[v]);}));g.restore();
    box(0,0,320,25,'#35584a');
    label(words.score+' '+score,10,13,12,'#fff1cc','left');
    label(words.yard+' '+(yard+1)+'/3',160,13,12,'#fff1cc');
    label(Math.max(0,Math.ceil(35-t))+words.unit,310,13,12,'#fff1cc','right');
    const fy=top+4*cell+8;
    box(0,fy,320,h-fy,'#446650');label(clearUntil!==null?words.clear:words.tip,160,fy+11,11,'#fff0bd');
    if(h-fy>34)label(taken+' / 8 '+words.grain,160,fy+28,11,'#ffe19c');
  }
  function finish(){
    playing=false;
    const details=Object.fromEntries(Object.entries(copy).map(([key,v])=>[key,v.detail(count,cleared)]));
    api.end({score,detail:details[lang],details});
  }
  function frame(now){
    if(!playing)return;
    if(!document.hidden){
      t+=previous===null?0:Math.min(.25,(now-previous)/1000);
      if(t>=35 || (cleared===3 && t>=clearUntil)){finish();return;}
      if(clearUntil!==null && t>=clearUntil){yard++;clearUntil=null;loadYard();}
      draw();
    }
    previous=now;raf=requestAnimationFrame(frame);
  }
  canvas.addEventListener('pointerdown',e=>{
    if(pointer||e.button!==0)return;
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY};e.preventDefault();
  },options);
  canvas.addEventListener('pointerup',e=>{
    if(!pointer||e.pointerId!==pointer.id)return;
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;
    if(Math.max(Math.abs(dx),Math.abs(dy))>=17){if(Math.abs(dx)>Math.abs(dy))move(Math.sign(dx),0);else move(0,Math.sign(dy));return;}
    const r=canvas.getBoundingClientRect();
    const col=Math.floor(((e.clientX-r.left)*320/r.width-left)/cell);
    const row=Math.floor(((e.clientY-r.top)*h/r.height-top)/cell);
    move(col-x,row-y);
  },options);
  canvas.addEventListener('pointercancel',()=>{pointer=null;},options);
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(dir){e.preventDefault();move(...dir);}
  },options);
  document.addEventListener('visibilitychange',()=>{previous=null;pointer=null;},options);
  const observer=new ResizeObserver(resize);observer.observe(stage);
  loadYard();resize();draw();raf=requestAnimationFrame(frame);
  return ()=>{playing=false;cancelAnimationFrame(raf);observer.disconnect();events.abort();canvas.remove();};
}
