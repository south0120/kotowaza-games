import { newGameNumbers } from '../intl/game-numbers.js';
import {playText} from '../intl/play-b.js';

const animals=['fox','tanuki','rabbit','pig','cat','chipmunk'];
const rounds=[[0,4,1],[2,5,3],[1,0,4],[3,1,2],[5,0,4],[4,3,5],[0,2,1],[2,3,4]];
export function mount(stage, api) {
  const t = playText('tails', api.lang);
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
  function text(str,x,y,px,color,align='center',maxWidth=320) {
    g.fillStyle=color;g.font='bold '+px+'px system-ui, sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(str,x,y,maxWidth);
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
  let n=0,score=0,correct=0,chosen=null,revealUntil=0,deadline=6;
  const choices=()=>{const row=rounds[n],i=(n*7+1)%3;return [...row.slice(i),...row.slice(0,i)];};
  function answer(idx){
    if(chosen!==null || !alive)return;
    chosen=idx;const ok=idx===rounds[n][0];
    if(ok){correct++;score+=100+Math.max(0,Math.ceil((deadline-time)*10));}
    api.tone?.(ok?735:230,.10);revealUntil=time+1.05;
  }
  function update(){
    if(chosen===null && time>=deadline)answer(-1);
    if(chosen===null || time<revealUntil)return;
    if(++n===rounds.length){finish(score,correct,rounds.length);return;}
    chosen=null;deadline=time+6;
  }
  function tail(id){
    g.save();g.translate(144,174);g.rotate(Math.sin(time*2.8+n)*.085);
    const curve=(nodes,color,width)=>line(nodes,color,width);
    if(id===0){
      shape([[-8,8],[4,-14],[24,-39],[47,-54],[80,-59],[65,-46],[67,-40],[48,-25],[37,-15],[9,8]],'#643c3a');
      shape([[-4,6],[9,-18],[26,-36],[49,-51],[74,-55],[63,-45],[65,-41],[47,-29],[32,-14],[8,6]],'#da8548');
      shape([[44,-49],[73,-56],[63,-45],[65,-42],[49,-31],[50,-40],[44,-38]],'#ffe5bb');
    }else if(id===1){
      const path=[[0,0],[17,-8],[31,-19],[38,-36],[37,-49]];
      curve(path,'#533e43',23);curve(path,'#b09770',18);
      curve([[15,-9],[21,-12]],'#71594d',18);curve([[29,-20],[32,-25]],'#71594d',18);curve([[37,-40],[37,-48]],'#624e47',18);
    }else if(id===2){
      circle(8,-11,19,'#b9b0ae');circle(12,-16,17,'#eee5d7');circle(4,-20,10,'#fff1df');
      circle(22,-21,9,'#fff1df');circle(12,-28,7,'#fff2de');
    }else if(id===3){
      const path=[[0,1],[9,-12],[22,-15],[34,-24],[35,-35],[27,-40],[19,-37],[17,-30],[21,-24],[30,-23],[39,-28],[46,-39]];
      curve(path,'#9b626a',9);curve(path,'#f1a0a0',5);
    }else if(id===4){
      const path=[[0,4],[18,-4],[34,-17],[34,-35],[29,-48],[34,-60],[48,-64]];
      curve(path,'#41394a',10);curve(path,'#797586',6);
      curve([[36,-61],[47,-64]],'#e5d5b7',6);
    }else{
      const path=[[0,4],[20,-12],[36,-22],[47,-39],[46,-55],[35,-68],[20,-69],[14,-58]];
      curve(path,'#684947',26);curve(path,'#bb7957',20);
      curve([[20,-11],[35,-23],[43,-37],[42,-52],[32,-61],[23,-62]],'#f0c48a',5);
      curve([[16,-9],[30,-21],[38,-39],[35,-49]],'#8f573d',3);
    }
    g.restore();
  }
  function face(id){
    g.save();g.translate(115,161);
    const colors=['#d78c55','#9f8b79','#e5dbca','#e1a2a0','#837f8b','#ba8d66'];
    const c=colors[id];
    if(id===2){line([[-7,-10],[-12,-36]],c,8);line([[5,-11],[8,-38]],c,8);line([[-11,-27],[-12,-35]],'#d3a8ad',3);}
    else if(id===0||id===4){shape([[-15,-7],[-15,-24],[-3,-13],[6,-13],[17,-23],[15,-3]],c);}
    else{circle(-11,-12,7,c);circle(11,-12,7,c);}
    circle(0,-2,17,c);
    if(id===1){line([[-12,-6],[-6,-3]],'#4e4648',6);line([[11,-6],[5,-3]],'#4e4648',6);}
    circle(-6,-5,2,'#40363f');circle(6,-5,2,'#40363f');
    if(id===3){circle(0,2,6,'#d48487');circle(-2,2,1,'#75555c');circle(2,2,1,'#75555c');}
    else shape([[-3,0],[3,0],[0,4]],'#574447');
    g.restore();
  }
  function draw(){
    box(-600,-600,1520,1520,'#203e4b');box(0,0,320,227,'#314e61');
    for(let i=0;i<22;i++)circle(5+i*53%310,30+i*17%76,i%4===0?1.5:.8,'#e4d6a5');
    circle(252,72,19,'#eed5a2');circle(247,69,3,'#dfc592');circle(259,79,2,'#dfc592');
    for(let i=0;i<11;i++){
      const x=i*33-8,y=100+i*23%39;
      shape([[x-37,175],[x,y],[x+36,175]],i%2?'#385459':'#3b5e62');
      box(x-2,y+32,4,52,'#3b5358');
    }
    for(let i=0;i<4;i++){const x=20+i*91;circle(x,156+(i%2)*4,30,'#3d655e');circle(x+23,162,25,'#466a5b');}
    box(0,174,320,67,'#627d61');
    tail(rounds[n][0]);
    if(chosen!==null)face(rounds[n][0]);
    for(let i=0;i<8;i++){
      const x=58+i*13;
      circle(x,184+(i%3)*2,12,i%2?'#416b53':'#476f52');
      line([[x,182],[x+4,178]],'#6f8c60',2);
    }
    for(let i=0;i<22;i++){const x=(i*67)%320,y=195+(i*11)%31;line([[x,y],[x+2,y-4],[x+3,y-1]],'#84956c',1);}
    box(9,9,60,22,'#263d47');text(newGameNumbers(api.lang,(n+1)+' / 8'),39,20,12,'#fff1cb');
    box(245,9,66,22,'#263d47');text(t('points',score),278,20,12,'#fff1cb');
    box(88,12,142,7,'#273e46');box(90,14,Math.max(0,138*(deadline-time)/6),3,'#edc774');
    box(0,230,320,90,'#e9debb');box(0,230,320,3,'#7c8b66');
    text(chosen===null?t('prompt'):t(chosen===rounds[n][0]?'correct':'reveal',t(animals[rounds[n][0]])),160,250,16,'#364b49');
    choices().forEach((a,i)=>{
      const x=8+i*103,ok=chosen!==null&&a===rounds[n][0];
      box(x,271,97,38,'#6d715d');box(x,267,97,38,ok?'#83ad80':'#fff2ce');
      text(t(animals[a]),x+48,286,14,'#374a47','center',89);text(newGameNumbers(api.lang,String(i+1)),x+7,274,8,'#8c9074');
    });
  }
  on(canvas,'pointerdown',e=>{
    if(e.button!==0)return;canvas.focus({preventScroll:true});const [x,y]=point(e);
    if(y<263||y>311)return;
    const i=Math.floor((x-8)/103);if(i>=0&&i<3&&x<=8+i*103+97)answer(choices()[i]);
  });
  on(window,'keydown',e=>{if(!e.repeat && /^[123]$/.test(e.key) && !e.altKey && !e.ctrlKey && !e.metaKey)answer(choices()[Number(e.key)-1]);});
  return begin(t('help'));
}

