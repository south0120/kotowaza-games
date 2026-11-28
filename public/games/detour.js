import {playText} from '../intl/play-b.js';

const maps=[
  {title:'sweetShop',from:5,to:9,gate:[7,8],wait:8,roads:[[5,6,7,8,9],[6,1,2,3,8],[5,10,15,16,17,18,19,14,9],[10,11,6],[13,14],[3,4,9]]},
  {title:'diner',from:10,to:14,gate:[11,12],wait:1,roads:[[10,11,12,13,14],[11,6,7,8,13],[10,15,16,17,18,19,14],[0,1,2,7],[2,3,4,9,14],[5,6]]},
  {title:'postOffice',from:0,to:19,gate:[12,13],wait:6,roads:[[0,1,6,7,12,13,18,19],[1,2,3,4,9,14,19],[0,5,10,15,16,17,12],[2,7],[6,11,12],[8,13],[17,18]]}
];
const key=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b);
const xy=id=>[35+(id%5)*62,77+Math.floor(id/5)*49];
function network(m) {
  const links=new Map(),gate=key(...m.gate);
  for(const path of m.roads)for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],id=key(a,b);
    links.set(id,{a,b,minutes:id===gate?1+m.wait:1});
  }
  const best=Array(20).fill(Infinity);best[m.from]=0;
  for(let i=0;i<19;i++)for(const {a,b,minutes} of links.values()){
    best[a]=Math.min(best[a],best[b]+minutes);best[b]=Math.min(best[b],best[a]+minutes);
  }
  return {links,best:best[m.to]};
}
export function mount(stage, api) {
  const t = playText('detour', api.lang);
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
  let n=0,map=maps[0],graph=network(map),route=[map.from],minutes=0,total=0,perfect=0,finished=false;
  let until=0,active=null,lastPoint=null,gain=0;
  const here=()=>route.at(-1);
  function step(node){
    if(finished||node===here()||!alive)return;
    const edge=graph.links.get(key(here(),node));if(!edge)return;
    if(route.at(-2)===node){route.pop();minutes-=edge.minutes;return;}
    if(route.includes(node))return;
    route.push(node);minutes+=edge.minutes;api.tone?.(390+minutes*12,.045);
    if(node!==map.to)return;
    finished=true;active=null;until=time+1.75;
    gain=Math.max(0,300-25*(minutes-graph.best));total+=gain;
    if(minutes===graph.best)perfect++;
  }
  function update(){
    if(!finished||time<until)return;
    if(++n===maps.length){finish(total,perfect);return;}
    map=maps[n];graph=network(map);route=[map.from];minutes=0;finished=false;
  }
  function nearest(pt){
    let best=-1,d=19;
    for(let i=0;i<20;i++){
      const [x,y]=xy(i),l=Math.hypot(pt[0]-x,pt[1]-y);
      if(l<d){best=i;d=l;}
    }
    return best;
  }
  function visit(pt){
    if(lastPoint){
      const dx=pt[0]-lastPoint[0],dy=pt[1]-lastPoint[1],steps=Math.ceil(Math.hypot(dx,dy)/7);
      for(let k=1;k<=steps && !finished;k++)step(nearest([lastPoint[0]+dx*k/steps,lastPoint[1]+dy*k/steps]));
    }else step(nearest(pt));
    lastPoint=pt;
  }
  function building(x,y,id){
    const wall=['#debe8f','#e8d3ab','#d4bc9a'][id%3],roof=['#a76a61','#667b84','#6f907d'][id%3];
    box(x-12,y-5,25,16,'#a69f82');box(x-13,y-8,25,15,wall);
    shape([[x-16,y-8],[x-10,y-16],[x+8,y-16],[x+16,y-8]],roof);
    box(x-8,y-5,5,5,'#8cabb0');box(x+1,y-5,5,10,'#876f5c');
  }
  function tree(x,y){
    box(x-1,y,3,8,'#8b7b60');circle(x-3,y-3,5,'#729775');circle(x+3,y-4,6,'#86aa7f');circle(x,y-8,5,'#93b884');
  }
  function draw(){
    box(-600,-600,1520,1520,'#b6c6ad');box(0,0,320,320,'#e4dfbe');
    for(let i=0;i<28;i++){const x=i*47%320,y=53+i*13%205;line([[x,y],[x+4,y-1]],'#cbd1ad',1);}
    for(let y=0;y<3;y++)for(let x=0;x<4;x++){
      const i=y*4+x,cx=66+x*62,cy=102+y*49;
      if((i+n)%3===1){tree(cx-6,cy+2);tree(cx+9,cy-5);}
      else building(cx,cy+2,i+n);
    }
    for(const {a,b} of graph.links.values())line([xy(a),xy(b)],'#a5a48c',11);
    for(const {a,b} of graph.links.values())line([xy(a),xy(b)],'#fbf0d2',8);
    graph.links.forEach(({a,b})=>{circle(...xy(a),4,'#a9af93');circle(...xy(b),4,'#a9af93');});
    const [ax,ay]=xy(map.gate[0]),[bx,by]=xy(map.gate[1]),gx=(ax+bx)/2,gy=(ay+by)/2;
    for(let y=-12;y<=12;y+=4)box(gx-6,gy+y,12,2,'#99836c');
    line([[gx-3,gy-15],[gx-3,gy+15]],'#655f5a',1.5);line([[gx+3,gy-15],[gx+3,gy+15]],'#655f5a',1.5);
    line([[gx-9,gy-7],[gx+3,gy-7]],'#e2b455',3);
    for(let k=0;k<3;k++)box(gx-8+k*4,gy-8,2,3,'#564f43');
    circle(gx-8,gy-12,3,Math.sin(time*5)>0?'#e87753':'#925147');
    box(gx-16,gy+13,32,11,'#866350');text(t('gate',map.wait),gx,gy+18,8,'#fff1c7');
    if(route.length>1){line(route.map(xy),'#368c84',5);line(route.map(xy),'#82c3a4',1.4);}
    const [sx,sy]=xy(map.from),[tx,ty]=xy(map.to);
    circle(sx,sy,8,'#527e73');text(t('start'),sx,sy,9,'#fff0c1');
    line([[tx,ty+4],[tx,ty-17]],'#6e5149',2);
    shape([[tx+1,ty-18],[tx+17,ty-15],[tx+1,ty-9]],'#c75e4c');
    const [px,py]=xy(here());
    circle(px,py,8,'#41665e');circle(px,py,5,'#f6d37a');box(px-3,py-4,6,6,'#d09b58');
    box(0,0,320,48,'#425f5c');text(t('job',n+1),12,15,10,'#c4dec6','left');
    text(t(map.title),12,33,15,'#fff1c7','left');text(t('minutes',minutes),306,25,19,'#ffe1a5','right');
    box(0,254,320,66,'#f7edcc');box(0,254,320,3,'#a9ad8d');
    text(finished?t(minutes===graph.best?'fastest':'delivered',gain):t('prompt'),160,276,13,'#42594f');
    text(finished?t('compare',minutes,graph.best):t('wait',map.wait),160,300,11,'#746d56');
  }
  on(canvas,'pointerdown',e=>{
    if(e.button!==0||active!==null||finished)return;
    const pt=point(e);if(nearest(pt)<0)return;
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
    active=e.pointerId;lastPoint=null;visit(pt);
  });
  on(canvas,'pointermove',e=>{if(e.pointerId===active)visit(point(e));});
  on(canvas,'pointerup',e=>{if(e.pointerId===active){visit(point(e));active=null;lastPoint=null;}});
  on(canvas,'pointercancel',()=>{active=null;lastPoint=null;});
  on(window,'keydown',e=>{
    if(!alive||e.altKey||e.ctrlKey||e.metaKey||finished)return;
    const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[e.key];
    if(dir){e.preventDefault();if(!e.repeat)step(here()+dir);}
    else if(e.key==='Backspace'){e.preventDefault();if(route.length>1)step(route.at(-2));}
  });
  return begin(t('help'));
}

