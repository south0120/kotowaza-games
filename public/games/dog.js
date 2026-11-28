import { isRtl } from '../intl/direction.js';
import { gameNumbers, gameText, gameResult, counted } from '../intl/play-a.js';

const duration = 45;
const lanes = [-1,0,1];
const luckValue = 350;
const luckDuration = .55;
const shops = [
  ['茶','#ead3a1','#4a7265','#56967f'], ['湯','#ddbdac','#536982','#6b90a1'],
  ['そば','#e7ba91','#885642','#be694f'], ['本','#e4caac','#675d77','#8c819b']
];
const dog = [
  '  kk         kk  ',' kttk       kttk ',' ktptk     ktptk ',' kttttkkkkkttttk ',
  ' kttttooooootttk ','ktttoooooooootttk','ktttoooooooooottk','ktttttoooooottttk',
  ' kctttttttttttck ','  kccccccccccck  ','   krrrrrrrrrk   ','   krrryrryrrk   ',
  '   kttoooootttk  ','  kttooooocccctk ',' kttoooocckkkcck ',' ktttoockttttkcck',
  ' ktttockcttcckcck',' kttttttccccccck','  kttttttkccccck ','  ktcccttcttttk  ',
  '   kccccccccck   ','    kkkk kkkk    '
];
const fur={k:'#463347',t:'#d88b49',o:'#eead66',c:'#ffe7b1',p:'#b97370',r:'#b4403c',y:'#ffd36d'};

function makeCourse() {
  const luckyAfter=[3,12,21].map(start=>start+Math.floor(Math.random()*5));
  const doubles=[6,10,14,18,22,26].map(start=>start+Math.floor(Math.random()*4));
  const repeatedKind=Math.random()<.5?'treat':'coin';
  const differentAt=Math.floor(Math.random()*3);
  const waves=[], fortunes=[];
  for(let i=0;i<30;i++){
    const at=2.2+i*1.25+fortunes.length*2+(Math.random()-.5)*.14;
    const warning=1.20-.28*i/29+Math.random()*.08;
    waves.push({at,warning,double:doubles.includes(i),side:Math.random()<.5?-1:1});
    if(luckyAfter.includes(i)){
      const kind=fortunes.length===differentAt?(repeatedKind==='treat'?'coin':'treat'):repeatedKind;
      fortunes.push({at:at+.82+Math.random()*.18,side:Math.random()<.5?-1:1,kind});
    }
  }
  return {waves,fortunes};
}

function chooseDanger(wave,lane){
  const other=lanes.filter(x=>x!==lane);
  if(!wave.double){
    return [Math.random()<.62?lane:other[Math.floor(Math.random()*other.length)]];
  }
  // Even a two-stick wave leaves an escape one lane change away at reveal.
  const nearby=other.filter(x=>Math.abs(x-lane)===1);
  const safe=nearby[Math.floor(Math.random()*nearby.length)];
  return lanes.filter(x=>x!==safe);
}

export function mount(stage,api){
  const tr = gameText(api.lang);
  const canvas=document.createElement('canvas');
  canvas.style.cssText='width:100%;height:100%;display:block;touch-action:none;image-rendering:pixelated;';
  canvas.tabIndex=0;
  canvas.setAttribute('aria-label',tr("商店街ラン。画面の左右をタップかスワイプ、または矢印キーで移動。転がり込む棒を避けよう。", "Dodge the rolling sticks. Tap the left or right side, swipe, or press the arrow keys to change lanes.", "在商店街躲开滚来的木棒。轻点屏幕左右侧、左右滑动，或按左右方向键换道。"));
  stage.append(canvas);
  const ctx=canvas.getContext('2d'), course=makeCourse();
  const img=document.createElement('canvas');
  img.width=18; img.height=dog.length;
  const pixel=img.getContext('2d');
  dog.forEach((line,y)=>Array.from(line).forEach((v,x)=>{
    if(fur[v]) { pixel.fillStyle=fur[v]; pixel.fillRect(x,y,1,1); }
  }));
  let h=400, horizon=110, ground=340, t=0, prev=null, raf=0, running=true;
  let lane=0, pos=0, score=0, chain=0, dodges=0, treats=0, coins=0, hits=0, stumble=0, popup, pointer;
  const events=new AbortController();
  const on=(node,e,f)=>node.addEventListener(e,f,{signal:events.signal});
  const resize=()=>{
    const box=stage.getBoundingClientRect();
    if(!box.width || !box.height) return;
    h=Math.max(160,Math.round(320*box.height/box.width)); if(canvas.width!==320)canvas.width=320; if(canvas.height!==h)canvas.height=h;
    ctx.imageSmoothingEnabled=false; horizon=Math.round(h*.30);ground=Math.round(h*.865);
  };
  resize(); const observer=new ResizeObserver(resize); observer.observe(stage);
  function shift(dir){ if(running) lane=Math.max(-1,Math.min(1,lane+dir)); }
  on(canvas,'pointerdown',e=>{
    if(pointer || e.button!==0)return;
    e.preventDefault(); canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
    pointer={id:e.pointerId,x:e.clientX};
  });
  on(canvas,'pointermove',e=>{
    if(!pointer || pointer.id!==e.pointerId || pointer.moved) return;
    const dx=e.clientX-pointer.x;
    if(Math.abs(dx)>=18){shift(Math.sign(dx));pointer.moved=true;}
  });
  on(canvas,'pointerup',e=>{
    if(!pointer || pointer.id!==e.pointerId)return;
    if(!pointer.moved){
      const dx=e.clientX-pointer.x, box=canvas.getBoundingClientRect();
      shift(Math.abs(dx)>=18?Math.sign(dx):(e.clientX<box.left+box.width/2?-1:1));
    }
    pointer=null;
  });
  on(canvas,'pointercancel',()=>{pointer=null;});
  on(window,'keydown',e=>{
    if(e.altKey || e.metaKey || e.ctrlKey || !running)return;
    const dir={ArrowLeft:-1,ArrowRight:1,a:-1,d:1}[e.key];
    if(dir){e.preventDefault();if(!e.repeat)shift(dir);}
  });
  on(document,'visibilitychange',()=>{prev=null;});
  function rect(x,y,w,height,c){
    ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(height)));
  }
  function poly(points,c){
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(Math.round(x),Math.round(y)):ctx.moveTo(Math.round(x),Math.round(y)));
    ctx.closePath();ctx.fillStyle=c;ctx.fill();
  }
  function text(str,x,y,size,c,align='center'){
    ctx.font='bold '+size+'px ui-monospace, monospace, sans-serif';ctx.textBaseline='middle';
    ctx.direction=isRtl(api.lang) ? 'rtl' : 'ltr';
    ctx.textAlign=align;ctx.fillStyle=c;ctx.fillText(gameNumbers(api.lang,str),Math.round(x),Math.round(y));
  }
  // z measures the travel time from each street object to the dog's feet.
  const scale=z=>.91/(.91+Math.max(-.51,z));
  const p=(x,z,up=0)=>{const s=scale(z);return [160+x*s,horizon+(ground-horizon-up)*s];};
  const strip=(a,b,z1,z2,c)=>poly([p(a,z1),p(b,z1),p(b,z2),p(a,z2)],c);
  const wall=(x1,x2,z1,z2,lo,hi,c)=>poly([p(x1,z1,lo),p(x2,z2,lo),p(x2,z2,hi),p(x1,z1,hi)],c);

  function street(){
    rect(0,0,320,horizon+1,'#8ec8cd');rect(0,horizon*.52,320,horizon*.50,'#c5d8c5');
    rect(0,horizon*.77,320,horizon*.25,'#ead9b7');
    const sy=horizon*.31;
    rect(197,sy,15,19,'#ffe09a');rect(193,sy+4,23,11,'#ffe09a');
    for(let i=0;i<4;i++){
      const x=(30+i*89-t*.7+360)%360-25,y=horizon*(i%2?.45:.26);
      rect(x,y,25,3,'#e5edcf');rect(x+6,y-3,13,3,'#e5edcf');
    }
    const top=horizon-42;
    poly([[62,horizon],[114,horizon-12],[155,top],[166,top],[204,horizon-15],[236,horizon]],'#91a5a1');
    poly([[132,horizon-26],[155,top],[166,top],[181,horizon-29],[173,horizon-32],[167,horizon-26],[162,horizon-33],[149,horizon-26],[148,horizon-30]],'#f0e8cc');
    for(let i=0;i<22;i++){const y=horizon-3-(i*23%10);rect(i*15,y,15,horizon-y+1,i%2?'#96aba2':'#869f98');}
    rect(140,horizon-14,40,3,'#624a49');rect(143,horizon-11,34,3,'#a85e49');rect(147,horizon-8,3,14,'#b56549');rect(170,horizon-8,3,14,'#b56549');rect(145,horizon-5,30,2,'#885546');
    rect(0,horizon+1,320,h-horizon,'#b5a9a0');
    strip(-134,134,-.47,25,'#847d7b');strip(-125,125,-.47,25,'#ac9890');
    for(const side of [-1,1]){
      strip(side*118,side*121,-.47,25,'#f2dab0');strip(side*125,side*132,-.47,25,'#5f6667');
    }
    for(let z=9-t%.58;z>-.40;z-=.58){
      const near=Math.max(-.43,z-.20);
      for(const x of [-40,40])strip(x-1.4,x+1.4,near,z+.02,'#e7c9ad');
      for(const side of [-1,1])strip(side*133,side*153,near,Math.max(near,z-.06),'#d4c5ac');
    }
  }
  function building(side,z,idx){
    const [sign,color,trim,awning]=shops[(idx*3+(side===1?2:0))%4];
    const height=[66,83,72,76][(idx+(side===1?1:0))%4], back=z+1.42;
    const rise=(ground-horizon+10)/78;
    const front=(a,b,lo,hi,c)=>wall(side*a,side*b,z,z,lo*rise,hi*rise,c);
    const inner=(a,b,lo,hi,c,x=149)=>wall(side*x,side*x,a,b,lo*rise,hi*rise,c);
    inner(z,back,0,height,'#716667');inner(z,back,4,height-3,color);
    inner(z,back,height-3,height+3,'#494b54',145);
    for(let i=0;i<3;i++){
      const a=z+.1+i*.44;
      inner(a,a+.34,5,30,'#564e52');inner(a+.03,a+.30,8,26,i%2?'#99a69c':'#d3c493');
      inner(a+.15,a+.18,8,27,trim);inner(a,a+.35,31,40,awning,143);
      inner(a+.03,a+.09,31,40,'#efdcab',143);
      if(height>68){inner(a+.05,a+.30,47,60,'#647374');inner(a+.08,a+.26,49,57,'#bacebd');}
    }
    front(149,270,0,height,'#6b5859');front(151,268,4,height-3,color);
    front(145,272,height,height+4,'#454852');front(151,268,height-4,height,trim);
    poly([p(side*143,z,(height+4)*rise),p(side*172,z,(height+15)*rise),p(side*262,z,(height+15)*rise),p(side*273,z,(height+4)*rise)],'#64626c');
    front(152,266,29,39,awning);
    for(let x=154;x<266;x+=16){
      front(x,x+12,5,27,'#5f5858');front(x+1,x+10,8,24,'#a3aca0');front(x,x+5,29,39,'#f1d9a7');
    }
    front(154,193,44,60,trim);const [x,y]=p(side*174,z,52*rise),s=scale(z);
    if(s>.27)text(sign,x,y,Math.max(5,Math.round(13*s)),'#ffedbb');
    const [lx,ly]=p(side*140,z+.12,38*rise),ls=scale(z+.12);
    rect(lx-3*ls,ly-11*ls,7*ls,2*ls,'#48444b');rect(lx-3*ls,ly-9*ls,7*ls,11*ls,'#ba5143');
    rect(lx-4*ls,ly-7*ls,9*ls,6*ls,'#ed8465');rect(lx-2*ls,ly+2*ls,5*ls,2*ls,'#6f5049');
  }

  function stick(wave,target){
    const z=wave.at-t,s=scale(z),[x,y]=p(target*79,z);
    const entering=Math.max(0,1-(wave.warning-z)/.24),side=target||wave.side;
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    ctx.translate(side*20*entering,0);
    poly([[-30,2],[25,4],[32,1],[-25,-1]],'#756b6b');
    ctx.translate(0,-7*Math.sin(entering*Math.PI));
    ctx.rotate(side*entering*.55);
    poly([[-32,-5],[23,-18],[30,-16],[32,-11],[-25,1],[-32,0]],'#4d3b40');
    poly([[-29,-5],[24,-16],[28,-14],[-26,-1]],'#b7804e');
    poly([[-22,-6],[-17,-7],[-15,-2],[-20,-1]],'#f7d38e');
    poly([[13,-13],[18,-14],[20,-9],[15,-8]],'#f7d38e');
    poly([[-4,-10],[-11,-18],[-7,-20],[0,-11]],'#694c45');
    rect(-11,-20,5,3,'#d59a65');
    ctx.restore();
  }
  function shopGift(gift){
    const f=(t-gift.at)/luckDuration;
    const startX=160+gift.side*166, endX=160+pos*79;
    const y=ground-49-(1-f)*(ground-horizon)*.30-26*Math.sin(f*Math.PI);
    ctx.save();ctx.translate(startX+(endX-startX)*f,y);
    ctx.rotate(gift.side*(1-f)*2.4);ctx.scale(.7+f*.3,.7+f*.3);
    const bone=[[-12,-3],[-10,-6],[-6,-6],[-3,-2],[4,-4],[5,-8],[10,-10],[13,-7],[12,-3],[15,-1],[14,3],[10,5],[6,2],[-2,4],[-4,8],[-8,9],[-11,6],[-10,3],[-13,1]];
    poly(bone,'#724b36');ctx.scale(.82,.82);poly(bone,'#f8ba4f');
    poly([[-9,-3],[-6,-4],[-3,-1],[6,-4],[7,-7],[10,-7],[8,-2],[-4,2]],'#fff0ad');
    rect(-18,-10,3,3,'#fff1ad');rect(17,5,3,3,'#fff1ad');ctx.restore();
  }
  function foundCoin(event){
    const f=(t-event.at)/luckDuration;
    const x=event.foundX+(160+pos*79-event.foundX)*f+event.side*21;
    const y=ground-8-42*Math.sin(f*Math.PI*.62);
    ctx.save();ctx.translate(x,y);ctx.rotate(-.32);
    ctx.scale(.55+.45*Math.sin(f*Math.PI),.7+.3*f);
    const oval=[[-5,-11],[4,-11],[8,-7],[8,6],[4,11],[-4,11],[-8,7],[-8,-6]];
    poly(oval,'#74502d');ctx.scale(.80,.84);poly(oval,'#ffcd56');
    for(let line=-6;line<=6;line+=4)rect(-4,line,8,2,'#c98138');
    rect(-5,-6,2,10,'#ffed9a');ctx.restore();
    const spread=12+f*8;
    text('✦',x-spread,y-2,9,'#fff3bd');text('✦',x+spread,y-8,7,'#fff3bd');
  }
  function shiba(){
    const x=160+pos*79,step=Math.sin(t*16),hit=t<stumble;
    ctx.save();ctx.translate(Math.round(x),ground);
    const size=Math.min(1,(ground-horizon)/144);
    ctx.scale(size,size);
    poly([[-23,0],[-13,-4],[14,-4],[23,0],[15,3],[-14,3]],'#736970');
    if(hit)ctx.rotate(Math.sin(t*27)*.11);
    const stride=hit?1:Math.round(step*3);
    for(const [sx,dy] of [[-9,stride],[7,-stride]]){
      rect(sx-3,-13+dy,7,11,'#523c43');rect(sx-2,-11+dy,5,7,'#d58d52');rect(sx-3,-5+dy,7,4,'#ffe4ae');
    }
    ctx.drawImage(img,-21,-52-Math.round(Math.abs(step)*2),43,48);
    ctx.restore();
    if(hit){text('✦',x-20,ground-42,11,'#ffdc6b');text('✦',x+20,ground-50,9,'#fff2ae');}
  }
  function hud(){
    rect(7,7,86,24,'#4c4047');rect(9,9,82,20,'#f7e5bf');
    text(tr("得点", "Score", "得分"),15,20,9,'#71564b','left');text(String(score),87,20,14,'#3e363e','right');
    rect(240,7,73,24,'#4c4047');rect(242,9,69,20,'#f7e5bf');
    text(tr("残り", "Time", "剩余"),248,20,9,'#71564b','left');text(Math.max(0,Math.ceil(duration-t))+tr("秒", "s", "秒"),306,20,12,'#3e363e','right');
    if(popup && t<popup.until){
      const x=160+popup.lane*79,y=ground-63-(t-popup.since)*11;
      text(popup.str,x+1,y+1,12,'#50434a');text(popup.str,x,y,12,popup.color);
    }
    for(const [x,dir] of [[15,-1],[305,1]])poly([[x+4*dir,h-15],[x-3*dir,h-20],[x-3*dir,h-10]],'#f7deb7');
  }
  function draw(){
    street();
    const order=[], block=Math.floor(t/1.62);
    for(let i=block;i<block+9;i++){
      const z=i*1.62-t;
      if(z+1.42>=-.51)order.push({z,render:()=>{building(-1,z,i);building(1,z,i);}});
    }
    for(const wave of course.waves){
      if(wave.lanes && !wave.done){
        order.push({z:wave.at-t,render:()=>wave.lanes.forEach(target=>stick(wave,target))});
      }
    }
    order.sort((a,b)=>b.z-a.z).forEach(o=>o.render());
    shiba();
    for(const fortune of course.fortunes){
      if(t<fortune.at || fortune.received)continue;
      if(fortune.kind==='treat')shopGift(fortune);
      else foundCoin(fortune);
    }
    hud();
  }
  function update(dt){
    pos+=(lane-pos)*(1-Math.exp(-dt*18));
    for(const wave of course.waves){
      if(wave.done || t<wave.at-wave.warning)continue;
      if(!wave.lanes)wave.lanes=chooseDanger(wave,lane);
      if(t<wave.at)continue;
      wave.done=true;
      if(wave.lanes.every(target=>Math.abs(pos-target)>.48)){
        const gain=100+Math.min(chain,5)*10;
        score+=gain;dodges++;chain++;
        popup={lane,str:'+'+gain,color:'#ffdf76',since:t,until:t+.60};
        api.tone?.(560+Math.min(chain,5)*50,.07);
      }else{
        hits++;chain=0;stumble=t+.56;
        popup={lane,str:tr("ゴツン！", "Bonk!", "撞上了！"),color:'#fff0cb',since:t,until:t+.60};
        api.tone?.(125,.12);
      }
    }
    for(const fortune of course.fortunes){
      if(fortune.received || t<fortune.at)continue;
      if(fortune.foundX===undefined)fortune.foundX=160+pos*79;
      if(t<fortune.at+luckDuration)continue;
      fortune.received=true;score+=luckValue;
      const isTreat=fortune.kind==='treat';
      if(isTreat)treats++;else coins++;
      popup={lane,str:(isTreat?tr("おすそわけ！", "Free treat!", "收到点心！"):tr("小判発見！", "Gold coin!", "捡到金币！"))+' +'+luckValue,color:'#ffe574',since:t,until:t+1.05};
      api.tone?.(isTreat?940:1120,.16);
    }
  }
  function tick(now){
    if(!running)return;
    const dt=prev===null?0:Math.min((now-prev)/1000,.25);prev=now;
    if(!document.hidden){t=Math.min(duration,t+dt);update(dt);draw();}
    if(t>=duration){
      running=false;
      api.end(gameResult(api.lang, score, 'dogResult', [dodges, hits, treats, coins],
        `回避 ${dodges}回、衝突 ${hits}回。金のおやつ${treats}個と小判${coins}枚を手に、商店街を走りきった！`,
        `You dodged ${counted(dodges, 'stick')} and hit ${hits}. You found ${counted(treats, 'golden treat')} and ${counted(coins, 'coin')}.`,
        `跑完商店街！成功躲避${dodges}次，碰撞${hits}次，获得${treats}份金色点心和${coins}枚金币。`,
      `आप ${dodges} बार लकड़ियों से बचे और ${hits} बार टकराए। रास्ते में मिले सुनहरे इनाम: ${treats}। मिले सिक्के: ${coins}।`,
      `Terminaste la carrera con ${dodges} ${dodges === 1 ? "esquiva" : "esquivas"} y ${hits} ${hits === 1 ? "choque" : "choques"}. Recogiste ${counted(treats, "premio dorado", "premios dorados")} y ${counted(coins, "moneda")}.`,
      `أنهيت السباق! مرات تفادي العصي: ${dodges}، والاصطدامات: ${hits}. وجدت مكافآت ذهبية عددها ${treats}، وعملات عددها ${coins}.`));
    }else raf=requestAnimationFrame(tick);
  }
  draw();raf=requestAnimationFrame(tick);
  return ()=>{running=false;cancelAnimationFrame(raf);observer.disconnect();events.abort();canvas.remove();};
}

