import {playText} from '../intl/play-b.js';

const glyphs = [
  {kanji:'木',reading:'き',omit:2,strokes:[[[12,37],[88,37]],[[50,9],[50,92]],[[48,41],[38,58],[24,72],[10,81]],[[53,44],[63,59],[76,71],[91,80]]]},
  {kanji:'土',reading:'つち',omit:0,strokes:[[[22,40],[78,40]],[[50,13],[50,82]],[[10,83],[90,83]]]},
  {kanji:'大',reading:'おお',omit:2,strokes:[[[14,39],[86,39]],[[51,11],[49,44],[42,59],[28,76],[10,86]],[[52,44],[60,60],[74,75],[91,86]]]},
  {kanji:'王',reading:'おう',omit:1,strokes:[[[19,19],[81,19]],[[22,48],[78,48]],[[50,21],[50,82]],[[10,83],[90,83]]]},
  {kanji:'本',reading:'ほん',omit:4,strokes:[[[12,34],[88,34]],[[50,9],[50,92]],[[47,37],[36,54],[22,68],[9,75]],[[53,37],[66,55],[80,68],[92,74]],[[30,72],[70,72]]]}
];
const paper = pts => pts.map(([x,y])=>[54+x*2.12,48+y*2.12]);
const distance = (a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const lengthOf = pts => pts.slice(1).reduce((s,p,i)=>s+distance(p,pts[i]),0);
function nearStroke(p, points) {
  let best=Infinity;
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],dx=b[0]-a[0],dy=b[1]-a[1];
    const fraction=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));
    best=Math.min(best,distance(p,[a[0]+fraction*dx,a[1]+fraction*dy]));
  }
  return best;
}
export function mount(stage, api) {
  const t = playText('brush', api.lang);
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
  let index=0,score=0,excellent=0,trail=[],finger=null,grade=null,until=0,deadline=12;
  let cursor=[160,160],keyboard=false;
  function judge(){
    if(grade!==null)return;
    const target=paper(glyphs[index].strokes[glyphs[index].omit]);
    let value=0;
    if(trail.length>1 && lengthOf(trail)>=lengthOf(target)*.38){
      const endError=(distance(target[0],trail[0])+distance(target.at(-1),trail.at(-1)))/2;
      const middleError=trail.reduce((sum,p)=>sum+nearStroke(p,target),0)/trail.length;
      const lengthError=Math.abs(lengthOf(trail)-lengthOf(target));
      value=Math.max(0,Math.round(100-(endError*.8+middleError*.72+lengthError*.15)));
    }
    score+=value;if(value>=75)excellent++;
    grade=value;until=time+1.15;finger=null;
    api.tone?.(value>=75?780:330,.10);
  }
  function update(){
    if(grade===null && time>=deadline)judge();
    if(grade===null || time<until)return;
    if(++index===glyphs.length){finish(score,excellent);return;}
    trail=[];grade=null;deadline=time+12;keyboard=false;
  }
  function ink(points,color,width){
    line(points,color,width);
    if(points.length>1){const [x,y]=points[0];shape([[x-4,y-3],[x+4,y-2],[x+3,y+4],[x-3,y+3]],color);}
  }
  function draw(){
    box(-600,-600,1520,1520,'#5b443f');
    for(let y=-450;y<770;y+=17){box(-600,y,1520,1,'#695047');}
    box(17,5,286,311,'#b29770');box(13,2,286,311,'#efe1bc');box(20,8,272,300,'#fbf0d0');
    box(29,12,262,25,'#e8dbb5');text(t('model',glyphs[index].kanji),38,25,14,'#463c37','left');
    text(t('clock',index+1,Math.max(0,Math.ceil(deadline-time))),282,25,11,'#78594a','right');
    g.setLineDash([3,6]);line([[160,50],[160,260]],'#d6c9a9',1);line([[54,155],[266,155]],'#d6c9a9',1);g.setLineDash([]);
    glyphs[index].strokes.forEach((s,i)=>{
      if(i!==glyphs[index].omit)ink(paper(s),'#3a3833',7);
      else if(grade!==null)ink(paper(s),'#b24c39',3.5);
    });
    if(trail.length>1)ink(trail,grade===null?'#503f68':'#746d8b',5);
    if(keyboard && grade===null){circle(...cursor,4,'#b04637');}
    box(29,270,262,31,'#ede0ba');
    text(grade===null?t('prompt'):t(grade>=75?'good':grade>35?'near':'missed',grade),160,285,14,grade===null?'#5e4e43':'#9d4338');
  }
  on(canvas,'pointerdown',e=>{
    if(finger!==null || grade!==null || e.button!==0)return;
    const pt=point(e);if(pt[0]<26||pt[0]>294||pt[1]<40||pt[1]>267)return;
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
    finger=e.pointerId;keyboard=false;trail=[pt];
  });
  on(canvas,'pointermove',e=>{
    if(finger!==e.pointerId)return;
    const pt=point(e);if(distance(pt,trail.at(-1))>1.2)trail.push(pt);
  });
  on(canvas,'pointerup',e=>{if(finger===e.pointerId){trail.push(point(e));judge();}});
  on(canvas,'pointercancel',()=>{finger=null;trail=[];});
  on(window,'keydown',e=>{
    if(!alive || grade!==null || e.altKey || e.ctrlKey || e.metaKey)return;
    const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(dir){e.preventDefault();keyboard=true;cursor=cursor.map((v,i)=>Math.max(i?45:30,Math.min(i?264:290,v+dir[i]*5)));if(finger==='key')trail.push([...cursor]);}
    if(e.code==='Space'&&!e.repeat){e.preventDefault();keyboard=true;if(finger==='key')judge();else{finger='key';trail=[[...cursor]];}}
  });
  return begin(t('help'));
}

