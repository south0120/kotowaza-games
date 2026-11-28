import { gameText, gameResult } from '../intl/play-a.js';

// Aim and collision use a fixed logical field so all screen sizes get the same five shots.
const W = 240;
const H = 250;
const START_Y = 77;
const EYE_Y = 190;
const GRAVITY = 168;
const WINDS = [9, -22, 34, -31, 19];
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function street(g) {
  const r = (x, y, w, h, color) => { g.fillStyle = color; g.fillRect(x, y, w, h); };
  const sky = g.createLinearGradient(0, 60, 0, 190);
  sky.addColorStop(0, '#80b8c5'); sky.addColorStop(.52, '#e2d8b5'); sky.addColorStop(1, '#ffdda1');
  r(0, 0, W, H, sky);
  r(162, 99, 17, 17, '#fff0bb'); r(159, 103, 23, 9, '#fff0bb');
  const cloud = (x, y, size) => {
    r(x, y + 2, size, 2, '#d6cfc0'); r(x + 4, y, size - 9, 3, '#fff0d2');
    r(x + 9, y - 2, size - 18, 3, '#fff0d2');
  };
  cloud(18, 103, 33); cloud(95, 117, 31); cloud(180, 91, 38);
  // A distant row of tile roofs, a footpath and trimmed garden shrubs.
  for (let i = 0; i < 12; i++) {
    const x = i * 23 - 8, y = 145 + (i * 13 % 11);
    r(x, y + 2, 23, 28, '#b19d8c'); r(x, y, 24, 3, '#8d9090');
    r(x + 3, y - 2, 19, 3, '#959e9a'); r(x + 6, y - 4, 13, 2, '#a2a69b');
    r(x + 3, y + 8, 4, 7, '#8b8985'); r(x + 13, y + 8, 4, 7, '#9a8e83');
  }
  const leaves = (x,y,colour,light) => {
    r(x-9,y-3,19,8,colour); r(x-5,y-7,12,12,colour);
    r(x-5,y-5,5,3,light); r(x+2,y-3,4,2,light); r(x-9,y,4,2,light);
  };
  for(let i=0;i<14;i++) leaves(i*19,163-(i*3%7),'#64867e','#91a88a');
  r(0, 170, W, 19, '#dbbea1'); r(0, 169, W, 3, '#727f77');
  for(let i=0;i<24;i++) r(i*11,169,2,2,'#9aa197');
  for(let i=0;i<6;i++) r(i*45,173,2,16,'#baa187');
  r(0,188,W,3,'#977b70'); r(0,191,W,59,'#c8aa87');
  r(0,195,W,2,'#dbc6a0'); r(0,206,W,2,'#d5ba98'); r(0,229,W,2,'#b79a7c');
  for(let i=0;i<25;i++){
    const x=i*47%W, y=198+i*19%51;
    r(x,y,4+i%7,1,i%2?'#d9be99':'#ba9c80');
  }
  // The bottle hangs out from the second floor. Draw the balcony and shoji at full width.
  r(0,0,W,67,'#50515b'); r(0,4,W,49,'#b88d70');
  for(let x=3;x<W;x+=42){
    r(x,8,38,36,'#6d5555'); r(x+2,10,34,31,'#f1c398');
    r(x+4,11,30,24,'#f7d6a4'); r(x+18,10,2,31,'#a87862');
    r(x+2,21,34,2,'#bc896a'); r(x+2,31,34,2,'#bc896a');
  }
  r(0,0,W,5,'#394256'); r(0,5,W,2,'#839496'); r(0,43,W,5,'#70505a');
  r(0,46,W,5,'#865e57'); r(0,46,W,2,'#bf8c6a');
  for(let x=4;x<W;x+=12){r(x,49,4,12,'#694e53');r(x,49,1,10,'#b08065');}
  r(0,60,W,4,'#d4a077');r(0,64,W,5,'#735653');r(0,69,W,3,'#494c56');
  // Stone lantern and foreground vegetation create a frame around the playable area.
  r(9,182,4,25,'#6d7067');r(4,179,14,4,'#69817b');r(7,174,8,6,'#a49a85');
  r(10,175,3,4,'#e0b982');r(3,172,16,3,'#676f69');r(7,169,8,3,'#7c8273');
  for(const [x,y] of [[0,199],[4,202],[233,200],[239,196]]) leaves(x,y,'#527768','#86a077');
}

export function mount(stage, api) {
  const tr = gameText(api.lang);
  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:100%;height:100%;position:relative;overflow:hidden;background:#ae9780;touch-action:none;isolation:isolate';
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  c.style.cssText = 'display:block;width:100%;height:100%;image-rendering:pixelated;touch-action:none;outline-offset:-3px';
  c.tabIndex = 0; c.setAttribute('role','application');
  c.setAttribute('aria-label',tr("二階から目薬。マウスを左右に動かし、クリックで一滴落とします。タッチやペンでは左右に動かして離します。キーボードでは左右キーとスペース。", "Move the mouse sideways and click to drop. With a finger or pen, drag and release. Use the arrow keys and Space on a keyboard.", "左右移动鼠标，点击滴下眼药水。触屏或触控笔可左右拖动后松开。键盘用左右键移动，空格键滴下。"));
  const status = document.createElement('div');
  status.style.cssText = 'position:absolute;inset:8px 8px auto;display:flex;align-items:center;justify-content:space-between;gap:5px;pointer-events:none;color:#faf0d2;font:700 12px/1.2 system-ui,sans-serif';
  const pill = () => {
    const el = document.createElement('span');
    el.style.cssText = 'background:#272d43ed;border:1px solid #e7bd87;padding:4px 8px;box-shadow:2px 2px 0 #3d313a99;white-space:nowrap';
    status.append(el); return el;
  };
  const counter = pill(), windLabel = pill();
  counter.dir = windLabel.dir = 'auto';
  const notice = document.createElement('div');
  notice.setAttribute('role','status');
  notice.dir = 'auto';
  notice.style.cssText = 'position:absolute;bottom:5%;width:max-content;max-width:90%;left:50%;transform:translateX(-50%);background:#303446ed;color:#ffebb1;border:1px solid #efca88;padding:4px 12px;font:bold 15px/1.35 system-ui,sans-serif;pointer-events:none;text-align:center;white-space:nowrap;display:none';
  wrap.append(c,status,notice); stage.append(wrap);
  const g = c.getContext('2d'), backdrop = document.createElement('canvas');
  backdrop.width = W; backdrop.height = H;
  street(backdrop.getContext('2d'));
  const rect = (x,y,w,h,color) => {g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h);};
  const path = (coords, color) => {g.fillStyle=color;g.beginPath();coords.forEach(([x,y],i)=>i?g.lineTo(Math.round(x),Math.round(y)):g.moveTo(Math.round(x),Math.round(y)));g.closePath();g.fill();};
  let turn=0, score=0, aim=116, localTime=0, phase='aim', tDrop=0, xStart=0;
  let lastTime=null, frame=0, pointer=null, keys=new Set(), resultAge=0, lastTrail=[], hit=null, active=true;
  const eyeX = () => 121 + 44 * Math.sin(localTime * .77 + turn * 1.71);
  const wind = () => WINDS[turn];
  const flightTime = Math.sqrt(2*(EYE_Y-START_Y)/GRAVITY);
  function updateCounter(left) {
    counter.textContent = tr.withValues('drops', [left, score], `あと${left}滴 ｜ ${score}点`, `${left} ${left === 1 ? 'drop' : 'drops'} left · ${score} pts`, `剩余${left}滴 ｜ ${score}分`,
      `${left} ${left === 1 ? "बूँद" : "बूँदें"} शेष · ${score} अंक`,
      `${left} ${left === 1 ? "gota" : "gotas"} · ${score} pts`,
      `قطرات متبقية: ${left} · النقاط: ${score}`);
  }
  function updateHud() {
    updateCounter(5 - turn);
    const mag = Math.abs(wind());
    const strength = mag < 12 ? tr('弱', 'light', '弱') : mag < 30 ? tr('中', 'medium', '中') : tr('強', 'strong', '强');
    windLabel.textContent = tr('風 ', 'Wind ', '风向 ') + (wind()>0 ? '→' : '←') + ' ' + strength;
  }
  function drop() {
    if (phase!=='aim'||!active) return;
    phase='fall'; xStart=aim; tDrop=0; hit=null;
    notice.style.display='none';
    api.tone?.(510,.06);
  }
  const dropX = t => xStart + .5 * wind() * t*t;
  const dropY = t => START_Y + .5 * GRAVITY * t*t;
  function land() {
    const x=dropX(flightTime), tx=eyeX(), dist=Math.abs(x-tx);
    const points=dist<=7 ? Math.round(100*Math.max(0,1-Math.max(0,dist-.9)/7.1)) : 0;
    score+=points;
    hit={x,y:EYE_Y,points,target:tx};
    lastTrail=[];
    for(let t=.04;t<flightTime;t+=.1) lastTrail.push([dropX(t),dropY(t)]);
    lastTrail.push([x,EYE_Y]);
    phase='result'; resultAge=0; updateCounter(4 - turn);
    const miss=dist<14?tr("目のわき！", "So close!", "差一点！"):dist<23?tr("ほっぺ！", "On the cheek!", "滴到脸颊了！"):tr("はずれ！", "Miss!", "没滴中！");
    notice.textContent=points===100 ? tr('ど真ん中！ ＋100点', 'Bullseye! +100 pts', '命中正中间！+100分') : points>0 ? tr.withValues('onTarget', [points], `命中！ ＋${points}点`, `On target! +${points} pts`, `滴中了！+${points}分`,
      `निशाना लगा! +${points} अंक`,
      `¡Acertaste! +${points} pts`,
      `أصبت! +${points} نقطة`) : miss + tr(' 0点',' 0 pts',' 0分');
    notice.style.display='block';api.tone?.(points>0?760:220,.12);
  }
  function cloth() {
    // A hanging tenugui also acts as the wind indicator when playing without sound.
    rect(0,84,4,19,'#66595b');rect(4,84,49,2,'#8b7769');
    const d=wind()*(.21+.045*Math.sin(localTime*4));
    for(const [x,color,mark] of [[9,'#dedbbe','#be755e'],[29,'#78a9a5','#f0deb2']]){
      path([[x,86],[x+13,86],[x+14+d,102],[x+7+d,104],[x+d,102]],color);
      rect(x+d*.8+2,98,9,2,mark);rect(x+2,84,2,4,'#886b56');
    }
  }
  function character(tx) {
    const x=Math.round(tx)-7, y=EYE_Y;
    rect(x-17,y+37,33,3,'#ab8d74');
    rect(x-10,y+29,6,7,'#544c58'); rect(x+4,y+29,6,7,'#544c58');
    rect(x-13,y+34,10,3,'#514d53');rect(x+4,y+34,10,3,'#514d53');
    path([[x-10,y+14],[x+9,y+14],[x+16,y+28],[x+8,y+31],[x-13,y+30],[x-17,y+24]],'#4a6272');
    path([[x-8,y+16],[x+6,y+15],[x+2,y+25]],'#e0c294');
    path([[x-8,y+16],[x-4,y+15],[x+6,y+28],[x+2,y+29]],'#78959b');
    rect(x-12,y+27,23,4,'#9a6659');
    // Broad cheek, raised face, one open eye and one squeezed shut.
    const face=[[x-15,y-12],[x-10,y-17],[x+8,y-17],[x+15,y-12],[x+18,y-5],[x+18,y+6],[x+12,y+12],[x+6,y+15],[x-6,y+15],[x-13,y+9],[x-16,y+5]];
    path(face,'#674d51');
    path([[x-14,y-9],[x-7,y-15],[x+8,y-15],[x+15,y-9],[x+16,y+5],[x+10,y+11],[x+3,y+13],[x-6,y+12],[x-12,y+7]],'#e7aa84');
    path([[x-12,y-8],[x-6,y-13],[x+8,y-13],[x+13,y-7],[x+13,y+2],[x+9,y+7],[x-5,y+8],[x-11,y+4]],'#ffcc9e');
    path([[x-15,y-8],[x-16,y-12],[x-12,y-16],[x-8,y-17],[x-6,y-20],[x+3,y-19],[x+9,y-17],[x+14,y-13],[x+11,y-9],[x+7,y-12],[x+2,y-10],[x-1,y-13],[x-8,y-9],[x-12,y-1]],'#4b4552');
    rect(x-4,y-17,7,2,'#796775');rect(x-11,y-13,5,2,'#796775');
    rect(x-10,y-3,6,2,'#665052');rect(x-8,y-4,4,2,'#665052');
    rect(x+2,y-5,9,2,'#715452'); rect(x,y+5,3,2,'#bd806b');rect(x+1,y+10,5,1,'#a56560');
    rect(x+1,y-2,12,4,'#f9f3cf');rect(x+3,y-3,8,1,'#654e51');
    rect(x+6,y-2,3,3,'#463e4c'); rect(x+7,y-2,1,1,'#fff9df');
    rect(x-10,y+4,4,2,'#d9927d');rect(x+11,y+4,3,2,'#d9927d');
    // Four small brackets identify the scoring eye while keeping the eye itself readable.
    if (phase==='aim' || phase==='fall') {
      for (const k of [-1,1]) {rect(tx+k*9-(k>0?2:0),y-6,3,1,'#fff5a9');rect(tx+k*9-(k>0?2:0),y+5,3,1,'#fff5a9');}
    }
  }
  function bottle() {
    const x=Math.round(aim);
    // Cropped sleeve at the window; the fingers grip the bottle upside down.
    rect(x-29,41,17,11,'#425866');rect(x-27,42,15,6,'#668592');rect(x-15,42,4,11,'#dde0c2');
    rect(x-11,44,16,9,'#e2a57d');rect(x-9,44,13,4,'#ffd1a0');
    rect(x-8,43,16,18,'#475563');rect(x-6,41,12,4,'#475563');
    rect(x-6,44,12,15,'#b8d6cc');rect(x-4,44,3,13,'#edf4d7');
    rect(x-7,48,14,6,'#ecb47c');rect(x-3,50,6,2,'#ca7465');
    rect(x-5,60,10,4,'#3e727f');rect(x-3,64,6,5,'#93d3d3');rect(x-1,69,2,5,'#e4f4d9');
    rect(x-10,47,5,3,'#d59877');rect(x-10,52,5,3,'#d59877');
    if (phase==='aim'){rect(x-1,74,3,3,'#a8f4ed');rect(x,77,1,1,'#f4ffec');}
  }
  function paint() {
    g.imageSmoothingEnabled=false;g.drawImage(backdrop,0,0);cloth();
    if(lastTrail.length && (phase==='aim'||phase==='result')){
      for(const [x,y] of lastTrail)rect(x,y,2,1,'#dff3d6');
    }
    character(hit && phase==='result' ? hit.target : eyeX());bottle();
    if(phase==='fall'){
      const x=dropX(tDrop),y=dropY(tDrop);
      for(let i=3;i>=1;i--){const t=tDrop-i*.055;if(t>=0)rect(dropX(t),dropY(t),1,2,'#e2f1d7');}
      rect(x-1,y-4,2,3,'#a7f0e8');rect(x-3,y-1,6,4,'#5eb5be');rect(x-2,y,4,4,'#b7f5ee');rect(x-1,y,2,2,'#faffec');
    }
    if(phase==='result'&&hit){
      const d=Math.min(13,Math.round(resultAge*24));
      if(resultAge<.6)for(const [dx,dy] of [[-1,-1],[1,-1],[-1,0],[1,0],[0,-1]])rect(hit.x+dx*d,hit.y+dy*d,2,2,'#d8fff3');
      rect(hit.x-2,hit.y+1,4,2,'#74c4c7');
    }
  }
  function end() {
    active=false;
    api.end(gameResult(api.lang, score, 'eyeResult', [score], `5滴の合計 ${score} / 500点`, `Five drops scored ${score} out of 500.`, `5滴眼药水共得${score}分，满分500分。`,
      `पाँच बूँदों में आपको 500 में से ${score} अंक मिले।`,
      `Con cinco gotas conseguiste ${score} de 500 puntos.`,
      `أحرزت ${score} من أصل 500 نقطة بخمس قطرات.`));
  }
  function tick(now) {
    if(!active) return;
    const dt=lastTime===null?0:Math.max(0,Math.min(.05,(now-lastTime)/1000));
    lastTime=now;
    if(phase!=='result') {
      if(phase==='aim') {
        localTime+=dt;
        const dx=Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft'));
        aim=clamp(aim+dx*dt*83,10,W-10);
      }else{
        const elapsed=Math.min(dt,flightTime-tDrop);
        tDrop+=elapsed;localTime+=elapsed;
        if(tDrop>=flightTime-1e-8) land();
      }
    } else {
      resultAge+=dt;
      if(resultAge>=.95){
        if(turn===4){end();return;}
        turn++;phase='aim';localTime=0;hit=null;notice.style.display='none';updateHud();
      }
    }
    paint();frame=requestAnimationFrame(tick);
  }
  function pointerAim(e) {
    const bounds = c.getBoundingClientRect();
    if (bounds.width) aim = clamp((e.clientX - bounds.left) * W / bounds.width, 10, W - 10);
  }
  function down(e) {
    if(!active||phase!=='aim'||pointer!==null||e.button!==0)return;
    e.preventDefault();c.focus({preventScroll:true});pointer=e.pointerId;pointerAim(e);c.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!active) return;
    if (pointer === e.pointerId) {
      e.preventDefault();
      pointerAim(e);
    } else if (pointer === null && e.pointerType === 'mouse' && e.buttons === 0) {
      pointerAim(e);
    }
  }
  function up(e) {if(pointer===e.pointerId){e.preventDefault();pointerAim(e);pointer=null;drop();}}
  function cancel(e) {if(pointer===e.pointerId)pointer=null;}
  function keyDown(e){
    if(!['ArrowLeft','ArrowRight','Space','Enter'].includes(e.code))return;
    e.preventDefault();
    if((e.code==='Space'||e.code==='Enter')&&!e.repeat)drop();
    else keys.add(e.code);
  }
  function keyUp(e){if(keys.delete(e.code))e.preventDefault();}
  function clearKeys(){keys.clear();}
  c.addEventListener('pointerenter',move);c.addEventListener('pointerdown',down);c.addEventListener('pointermove',move);c.addEventListener('pointerup',up);
  c.addEventListener('pointercancel',cancel);c.addEventListener('lostpointercapture',cancel);
  c.addEventListener('keydown',keyDown);c.addEventListener('keyup',keyUp);c.addEventListener('blur',clearKeys);
  updateHud();paint();frame=requestAnimationFrame(tick);
  return () => {
    active=false;cancelAnimationFrame(frame);keys.clear();c.removeEventListener('pointerenter',move);c.removeEventListener('pointerdown',down);c.removeEventListener('pointermove',move);
    c.removeEventListener('pointerup',up);c.removeEventListener('pointercancel',cancel);c.removeEventListener('lostpointercapture',cancel);
    c.removeEventListener('keydown',keyDown);c.removeEventListener('keyup',keyUp);c.removeEventListener('blur',clearKeys);
    wrap.remove();
  };
}
