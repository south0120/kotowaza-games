import {playText} from '../intl/play-b.js';

const stringLength=330;
const snapDistance=36;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function inside(polygon,x,y){
  let contained=false;
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const [xi,yi]=polygon[i],[xj,yj]=polygon[j];
    if((yi>y)!==(yj>y) && x<(xj-xi)*(y-yi)/(yj-yi)+xi)contained=!contained;
  }
  return contained;
}
export function mount(stage, api) {
  const t = playText('rabbits', api.lang);
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;';
  canvas.tabIndex = 0;
  canvas.dir = t.direction;
  stage.append(canvas);
  const g = canvas.getContext('2d');
  const events = new AbortController();
  const on = (node, name, handler) => node.addEventListener(name, handler, {signal:events.signal});
  let size = 1, ox = 0, oy = 0, alive = true, raf = 0, previous = null, time = 0;
  const resize = () => {
    const box = stage.getBoundingClientRect(), density = Math.min(window.devicePixelRatio || 1, 2);
    if (!box.width || !box.height) return;
    const width = Math.round(box.width * density), height = Math.round(box.height * density);
    if(canvas.width !== width) canvas.width = width;
    if(canvas.height !== height) canvas.height = height;
    size = Math.min(canvas.width / 320, canvas.height / 320);
    ox = (canvas.width - 320 * size) / 2; oy = (canvas.height - 320 * size) / 2;
  };
  const observer = new ResizeObserver(resize);
  resize(); observer.observe(stage);
  const point = e => {
    const box = canvas.getBoundingClientRect();
    return [((e.clientX - box.left) / box.width * canvas.width - ox) / size, ((e.clientY - box.top) / box.height * canvas.height - oy) / size];
  };
  function box(x,y,w,h,fill) {g.fillStyle=fill;g.fillRect(x,y,w,h);}
  function circle(x,y,r,fill) {g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill();}
  function line(points,color,width=2,close=false) {
    g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    if(close)g.closePath();g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.strokeStyle=color;g.stroke();
  }
  function shape(points,color) {
    g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=color;g.fill();
  }
  function text(str,x,y,px,color,align='center') {
    g.fillStyle=color;g.font='bold '+px+'px system-ui, sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(str,x,y);
  }
  function finish(score,...values) {
    if(!alive)return;alive=false;api.end({score:Math.max(0,Math.round(score)),...t.result('result',...values)});
  }
  on(document,'visibilitychange',()=>{previous=null;});
  function tick(now) {
    if(!alive)return;
    const dt=previous===null?0:Math.min(.25,(now-previous)/1000);
    previous=now;
    if(!document.hidden){
      time+=dt;update();
      if(!alive)return;
      g.setTransform(size,0,0,size,ox,oy);draw();
    }
    raf=requestAnimationFrame(tick);
  }
  function begin(label) {
    canvas.setAttribute('aria-label',label);
    g.setTransform(size,0,0,size,ox,oy);draw();raf=requestAnimationFrame(tick);
    return ()=>{alive=false;cancelAnimationFrame(raf);observer.disconnect();events.abort();canvas.remove();};
  }
  let score=0,attempt=0,duos=0,trail=[],spent=0,finger=null,pauseUntil=0,notice='',closing=false;
  let cursor=[160,165],keyboard=false,held=null;
  const rabbitAt=(id,when)=>{
    const phase=when*(id?.90:1.04)+id*2.7+attempt*.8;
    return [160+Math.sin(phase)*(id?76:69)+Math.sin(when*2+id)*9,161+Math.cos(phase*1.44+id)*38+Math.sin(phase*.71)*11];
  };
  function start(pt,id){
    if(!alive||time<pauseUntil||closing||finger!==null||pt[0]<10||pt[0]>310||pt[1]<65||pt[1]>258)return;
    finger=id;trail=[pt];spent=0;notice='';
  }
  function hasBend(){
    const [startX,startY]=trail[0];
    const edge=trail.find(pt=>dist(trail[0],pt)>=6);
    if(!edge)return false;
    const dx=edge[0]-startX,dy=edge[1]-startY;
    const threshold=3*Math.hypot(dx,dy);
    return trail.some(([x,y])=>Math.abs(dx*(y-startY)-dy*(x-startX))>=threshold);
  }
  function canClose(){
    return spent>=18 && dist(trail[0],trail.at(-1))<=snapDistance && hasBend();
  }
  function extend(pt){
    if(finger===null)return;
    pt=[Math.max(8,Math.min(312,pt[0])),Math.max(63,Math.min(260,pt[1]))];
    const last=trail.at(-1), d=dist(last,pt);
    if(d<1.5)return;
    const remaining=stringLength-spent;
    if(d>=remaining){
      const fraction=remaining/d;
      trail.push([last[0]+(pt[0]-last[0])*fraction,last[1]+(pt[1]-last[1])*fraction]);
      spent=stringLength;
      seal(true);
      return;
    }
    spent+=d;trail.push(pt);
  }
  function seal(outOfFence=false){
    if(finger===null)return;
    finger=null;
    const valid=canClose();
    // A tap or a retraced line has no interior and can be redrawn for free.
    if(!valid && (spent<18 || !hasBend())){trail=[];spent=0;return;}
    held=[rabbitAt(0,time),rabbitAt(1,time)];
    const count=valid?held.filter(([x,y],id)=>{
      const bodyY=y-6-Math.abs(Math.sin(time*7+id*2))*4;
      return inside(trail,x,bodyY)||inside(trail,x,y);
    }).length:0;
    const points=[0,100,300][count];
    score+=points;if(count===2)duos++;
    if(valid)trail.push(trail[0]);
    notice=t(!valid?(outOfFence?'short':'open'):count===2?'double':count===1?'single':'escape');
    attempt++;pauseUntil=time+1.0;closing=attempt>=5;api.tone?.(count===2?815:count===1?620:225,.12);
  }
  function update(){
    if(time>=35 && finger!==null)seal();
    if((time>=35 || closing)&&time>=pauseUntil){finish(score,attempt,duos);return;}
    if(time>=pauseUntil && held){held=null;trail=[];spent=0;notice='';}
  }
  function bunny(id,x,y){
    const hop=held?0:Math.abs(Math.sin(time*7+id*2))*4;
    const facing=Math.cos(time*(id?.9:1.04)+id*2.7+attempt*.8)>0?1:-1;
    g.save();g.translate(x,y);g.scale(facing,1);
    g.save();g.scale(1,.3);circle(0,2,14,'#6b9362');g.restore();
    g.translate(0,-hop);
    const outline=id?'#725947':'#78757a',fur=id?'#c68e64':'#fff1d8',shade=id?'#ac7654':'#d9d5c3';
    g.fillStyle=outline;g.beginPath();g.ellipse(-1,-5,12,9,0,0,Math.PI*2);g.fill();
    g.fillStyle=fur;g.beginPath();g.ellipse(-2,-6,10,7,0,0,Math.PI*2);g.fill();
    line([[7,-14],[6,-29]],outline,5);line([[12,-14],[16,-27]],outline,5);
    line([[7,-14],[6,-28]],fur,3);line([[12,-14],[16,-26]],fur,3);
    line([[12,-18],[15,-24]],'#e1a29c',1.3);
    circle(9,-11,7.5,outline);circle(9,-12,6.5,fur);circle(11,-13,1.4,'#423c41');
    circle(16,-9,.95,'#c88783');circle(-12,-7,4,shade);
    line([[-7,0],[-2,0]],shade,3);line([[7,-1],[12,0]],fur,3);
    g.restore();
  }
  function draw(){
    box(-600,-600,1520,1520,'#728e65');box(0,0,320,320,'#aaca85');
    for(let i=0;i<150;i++){
      const x=(i*79)%320,y=38+(i*43)%233;
      box(x,y,3,1,i%2?'#93b77b':'#c3d99b');
      if(i%9===0){line([[x,y],[x+2,y-3],[x+3,y]],'#799f6c',1);circle(x+1,y-4,1.4,'#f9e5aa');}
    }
    box(0,0,320,48,'#6f965e');
    for(let x=-9;x<330;x+=23){circle(x,38+(x%3),14,'#729b66');circle(x+6,35,8,'#8bb078');}
    for(let i=0;i<13;i++){
      const x=i*26-6;
      box(x,51,5,14,'#805e50');box(x,49,4,14,'#b18d67');shape([[x-1,50],[x+2,46],[x+5,50]],'#d8b283');
    }
    box(0,53,320,3,'#aa8665');
    box(9,8,78,24,'#3b584b');text(t('points',score),48,20,13,'#fff1c9');
    box(187,8,124,24,'#3b584b');text(t('hud',5-attempt,Math.max(0,Math.ceil(35-time))),249,20,12,'#fff1c9');
    const positions=held||[rabbitAt(0,time),rabbitAt(1,time)];
    if(trail.length>1 && held && dist(trail[0],trail.at(-1))<1){
      g.save();g.globalAlpha=.22;shape(trail,'#527a43');g.restore();
    }
    positions.map((pt,i)=>({pt,i})).sort((a,b)=>a.pt[1]-b.pt[1]).forEach(({pt,i})=>bunny(i,...pt));
    if(trail.length){
      if(trail.length>1){line(trail,'#646049',4.5);line(trail,'#efd18d',2);}
      let last=trail[0];for(const pt of trail){if(dist(pt,last)>16){box(pt[0]-1.5,pt[1]-5,3,7,'#816346');last=pt;}}
      if(finger!==null && canClose()){
        g.save();g.setLineDash([5,3]);
        line([trail.at(-1),trail[0]],'#23594e',4);
        line([trail.at(-1),trail[0]],'#caffd9',2);
        g.restore();
        circle(...trail[0],9,'#caffd9');
      }
      circle(...trail[0],6,'#835f46');circle(...trail[0],3,'#fcd28d');
    }
    if(keyboard){circle(...cursor,4,'#f9eacc');}
    box(0,265,320,55,'#edf0c6');box(0,265,320,3,'#819b68');
    text(notice || t('prompt'),160,283,12,'#405846');
    box(28,299,264,7,'#b9c9a0');box(28,299,264*Math.max(0,1-spent/stringLength),7,spent>stringLength*.83?'#ba7955':'#6b9166');
  }
  on(canvas,'pointerdown',e=>{
    if(e.button!==0)return;canvas.focus({preventScroll:true});keyboard=false;start(point(e),e.pointerId);
    if(finger===e.pointerId)canvas.setPointerCapture(e.pointerId);
  });
  on(canvas,'pointermove',e=>{if(e.pointerId===finger)extend(point(e));});
  on(canvas,'pointerup',e=>{if(e.pointerId===finger){extend(point(e));seal();}});
  on(canvas,'pointercancel',e=>{if(e.pointerId===finger){finger=null;trail=[];spent=0;}});
  on(window,'keydown',e=>{
    if(!alive||e.altKey||e.ctrlKey||e.metaKey)return;
    const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(d){keyboard=true;e.preventDefault();cursor=[Math.max(10,Math.min(310,cursor[0]+d[0]*5)),Math.max(65,Math.min(258,cursor[1]+d[1]*5))];if(finger==='key')extend(cursor);}
    if(e.code==='Space'&&!e.repeat){keyboard=true;e.preventDefault();if(finger==='key')seal();else start([...cursor],'key');}
  });
  return begin(t('help'));
}

