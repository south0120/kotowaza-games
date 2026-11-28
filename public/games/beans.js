import { isRtl } from '../intl/direction.js';
import { gameNumbers, gameText, gameResult } from '../intl/play-a.js';

// The beans in the air keep falling after the player closes the dispenser.
const cups = [
  { target: 15, glaze: '#53b5af', shade: '#288683', wrap: '#e8f0b1' },
  { target: 20, glaze: '#e18969', shade: '#bd5e50', wrap: '#ffe4a0' },
  { target: 25, glaze: '#849ace', shade: '#586fa4', wrap: '#f1edbc' },
];
const colors = [['#643d45','#c9694b','#edab69'],['#603944','#9f5549','#e3986f'],['#684a3c','#b5814e','#ecd098']];
export function mount(stage, api) {
  const tr = gameText(api.lang);
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none;image-rendering:pixelated';
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', tr("豆を注ぐゲーム。長押し、またはスペースで注ぎ、離して止めます。", "Hold the screen or Space to pour beans. Release to stop.", "按住屏幕或空格键倒豆子，松开停止。"));
  stage.replaceChildren(canvas);
  const ctx = canvas.getContext('2d');
  const w = 360;
  let h = 400, cup = 0, landed = 0, emitted = 0, score = 0, exact = 0;
  let clock = 0, last = 0, next = 0, finishAt = 0, state = 'ready', active = true, raf;
  let airborne = [], mouseId = null, heldKey = false;
  const results = [];
  const ink = '#332d40';
  function r(x,y,width,height,color) {
    ctx.fillStyle = color; ctx.fillRect(Math.round(x),Math.round(y),Math.round(width),Math.round(height));
  }
  function txt(text,x,y,size,color = ink, align = 'center') {
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.font = 'bold ' + size + 'px system-ui,sans-serif'; ctx.direction = isRtl(api.lang) ? 'rtl' : 'ltr'; ctx.fillText(gameNumbers(api.lang,text),x,y);
  }
  function plate(x,y,width,height,fill) {
    r(x,y+2,width,height,ink); r(x+2,y,width-4,height,ink); r(x+2,y+2,width-4,height-3,fill);
  }
  function bean(x, y, size, style) {
    const [rim,skin,light] = colors[style % 3];
    r(x-3*size,y-2*size,6*size,5*size,rim); r(x-4*size,y-size,8*size,3*size,rim);
    r(x-3*size,y-size,6*size,3*size,skin); r(x-2*size,y-2*size,4*size,size,skin);
    r(x-2*size,y-size,2*size,size,light); r(x+size,y,size,size,rim);
  }
  function geom() {
    const top = h < 305 ? 32 : 47;
    const bottom = h - 60;
    const jarHeight = Math.min(124, Math.max(65,(bottom-top)*.48));
    const spacing = Math.min(10,(jarHeight-10)/6);
    return { top,bottom,jarHeight,spacing,spout:top + (h < 320 ? 28 : 41),jarTop:bottom-jarHeight };
  }
  function beanPosition(id, g) {
    const row = Math.floor(id / 5), col = id % 5;
    return {x: w/2 - 42 + ((col * 3 + row) % 5)*20 + (row%2 ? 3 : -2), y:g.bottom - 10 - row*g.spacing};
  }
  function emit() {
    airborne.push({id:emitted, born:clock, travel:.64 + (emitted % 3) * .045});
    emitted++;
  }
  function begin() {
    if (!active || state !== 'ready') return;
    state = 'pouring'; next = clock + .205; emit(); api.tone?.(350,.04);
  }
  function release() {
    if (state !== 'pouring') return;
    state = 'settling'; api.tone?.(200,.05);
  }
  function finishCup() {
    const diff = landed - cups[cup].target;
    const earned = Math.max(0,1000 - Math.abs(diff)*80);
    results.push({diff,earned}); score += earned;
    if (!diff) exact++;
    state = 'judged'; finishAt = clock+1.55;
    api.tone?.(!diff ? 880 : earned >= 750 ? 620 : 330,.14);
  }
  function draw() {
    const g = geom(), { top,bottom,spout,jarTop,spacing,jarHeight } = g, model = cups[cup];
    r(0,0,w,h,'#f6d9a1'); r(0,0,w,top-3,'#ffecc2');
    txt(tr.withValues('cup', [cup+1], `${cup+1}/3 杯`, `Cup ${cup+1}/3`, `第${cup+1}/3杯`,
      `प्याला ${cup+1}/3`,
      `Vaso ${cup+1}/3`,
      `الكوب ${cup+1}/3`),14,top/2,15,ink,'left');
    txt(tr.withValues('target', [model.target], `目標 ${model.target} 粒`, `Target: ${model.target}`, `目标 ${model.target} 粒`,
      `लक्ष्य ${model.target}`,
      `Meta: ${model.target}`,
      `الهدف: ${model.target}`),w/2,top/2,17);
    txt(score+tr(" 点", " pts", "分"),w-12,top/2,14,ink,'right');
    r(0,top-3,w,3,'#b17b69');
    // Printed sunbursts and woven shelf give each measure a market-stall backdrop.
    for (let y=top+12;y<bottom;y+=36) for(let x=((y-top-12)/36%2)*25;x<w;x+=50) {
      r(x,y,10,2,'#ebc78f');r(x+4,y-4,2,10,'#ebc78f');
    }
    for(let x=0;x<w;x+=24) {
      r(x,top,24,6,x%48===0 ? '#ca6552':'#f2b670');
      r(x+3,top+5,18,3,x%48===0 ? '#ca6552':'#f2b670');
    }
    // Painted grain hopper.
    const draining = state === 'pouring';
    r(143,top+4,75,12,ink);r(146,top+5,69,8,'#7d715e');
    r(149,top+14,63,6,ink);r(152,top+14,57,4,'#ceac70');
    const funnelHeight = Math.max(8,spout-top-20);
    for(let i=0;i<funnelHeight;i++) {
      const width = 52 - 37*i/funnelHeight;
      r(180-width/2,top+19+i,width,1,ink);
      r(182-width/2,top+19+i,width-4,1,'#a4a88a');
    }
    r(171,spout-2,18,5,ink);r(draining?183:169,spout,draining?9:22,4,draining?'#a5c69b':'#cf6b4e');
    // Ground and ceramic measuring cup, seen in cross section.
    r(0,bottom+4,w,h-bottom,'#bd8666');r(0,bottom+4,w,4,'#8d5f54');
    for(let x=0;x<w;x+=22) r(x,bottom+9,12,2,'#d99f74');
    r(109,jarTop+1,142,jarHeight,ink);
    r(113,jarTop+3,134,jarHeight-4,model.glaze);
    r(119,jarTop+6,122,jarHeight-12,'#f3dfb2');
    for(let i=1;i<=5;i++) r(120,bottom-8-i*spacing,9,2,'#b29378');
    const targetLine=beanPosition(model.target-1,g).y-3;
    for(let x=122;x<239;x+=9) r(x,targetLine,5,2,'#597970');
    for(let i=0;i<Math.min(landed,32);i++) {
      const p=beanPosition(i,g); bean(p.x,p.y,1.65,i);
    }
    if(landed>32) {
      for(let i=32;i<landed;i++) {
        const side=i%2===0?-1:1;
        bean(180+side*(76+(i-32)*5),bottom+2,1.6,i);
      }
    }
    r(107,jarTop-1,6,jarHeight+1,model.shade);r(246,jarTop-1,7,jarHeight+1,model.shade);
    r(103,jarTop-3,15,5,ink);r(242,jarTop-3,15,5,ink);
    r(109,bottom-4,142,7,ink);r(115,bottom-3,130,3,model.glaze);
    r(116,bottom+3,128,3,ink);
    r(85,targetLine-1,23,3,'#477d6c');
    txt(tr("目標", "Target", "目标"),80,targetLine,12,'#386f5d','right');
    // Animated paths fan out from the spout to the next empty spot.
    for (const b of airborne) {
      const p=beanPosition(b.id,g);
      const t=Math.max(0,Math.min(1,(clock-b.born)/b.travel));
      const x=180+(p.x-180)*t, y=spout+4+(p.y-spout-4)*t*t;
      bean(x,y,1.55,b.id);
    }
    const y = bottom+15;
    if(state==='judged') {
      const result=results[cup];
      const line=result.diff===0?tr("ぴったり！", "Exactly right!", "刚刚好！"):result.diff>0?tr.withValues('tooMany', [result.diff], `${result.diff} 粒 多かった`, `${result.diff} too many`, `多了${result.diff}粒`,
      `${result.diff} ज़्यादा`,
      `${result.diff === 1 ? "Sobra" : "Sobran"} ${result.diff}`,
      `زيادة: ${result.diff}`):tr.withValues('short', [-result.diff], `${-result.diff} 粒 足りない`, `${-result.diff} short`, `少了${-result.diff}粒`,
      `${-result.diff} कम`,
      `${result.diff === -1 ? "Falta" : "Faltan"} ${-result.diff}`,
      `النقص: ${-result.diff}`);
      plate(41,y,278,36,model.wrap);txt(line+'  +'+result.earned,w/2,y+18,17);
    } else {
      const msg={ready:tr("長押しで豆を注ぐ", "Hold to pour", "按住倒豆子"),pouring:tr("指を離して止める", "Release to stop", "松开停止"),settling:tr("落ちる豆を数え中…", "Counting beans…", "正在数豆子…")}[state];
      plate(20,y,320,36,state==='pouring'?'#adcfac':'#ffedc7');
      txt(msg,33,y+18,15,ink,'left');txt(landed+' / '+model.target+tr(" 粒", " beans", " 粒"),326,y+18,15,ink,'right');
    }
  }
  function update(ms) {
    if(!active) return;
    if(!last) last=ms;
    clock+=Math.min(.08,(ms-last)/1000); last=ms;
    if (state==='pouring' && clock>=next) {
      if (emitted>=36) release();
      else { emit(); next+=.205; }
    }
    airborne=airborne.filter(b=>{
      if (clock-b.born<b.travel) return true;
      landed++; return false;
    });
    if(state==='settling' && airborne.length===0) finishCup();
    if(state==='judged' && clock>=finishAt) {
      if(cup===cups.length-1) {
        active=false;
        const diffs = results.map(x => x.diff > 0 ? '+' + x.diff : String(x.diff)).join(' / ');
        api.end(gameResult(api.lang, score, 'beansResult', [exact, diffs], `ぴったり ${exact}/3 杯 ・ 目標との差 ${diffs} 粒`, `You filled ${exact} of 3 cups exactly. Your counts differed from the targets by ${diffs} beans.`, `3杯中有${exact}杯刚刚好。各杯与目标相差 ${diffs} 粒。`,
      `3 में से ${exact} प्यालों में ठीक उतने ही दाने पड़े जितने चाहिए थे। हर प्याले में लक्ष्य से अंतर: ${diffs} दाने।`,
      `Llenaste con precisión ${exact} de 3 vasos. La diferencia en cada uno fue de ${diffs} judías.`,
      `أصبت العدد المطلوب في ${exact} من أصل 3 أكواب. الفارق عن الهدف في الأكواب بالترتيب: ${diffs}.`));
        return;
      }
      cup++; landed=0; emitted=0; airborne=[]; state='ready';
    }
    draw(); raf=requestAnimationFrame(update);
  }
  function resize() {
    const box=stage.getBoundingClientRect();
    h=Math.max(235,Math.round(w*(box.height||400)/(box.width||w)));
    canvas.width=w; canvas.height=h;
  }
  function down(e) {
    if(e.button!==0 || mouseId!==null || state!=='ready') return;
    e.preventDefault(); canvas.focus({preventScroll:true});
    mouseId=e.pointerId; canvas.setPointerCapture?.(e.pointerId); begin();
  }
  function up(e) { if(e.pointerId===mouseId){mouseId=null;release();} }
  function keyDown(e) {
    if (![' ','Enter'].includes(e.key)||e.target.closest?.('button,input,select,textarea')) return;
    e.preventDefault(); if (!e.repeat && state==='ready' && !heldKey){heldKey=true; begin();}
  }
  function keyUp(e) {
    if(![' ','Enter'].includes(e.key)||!heldKey)return;
    heldKey=false; release();
  }
  function blur(){heldKey=false;mouseId=null;release();}
  resize(); const observer=new ResizeObserver(resize); observer.observe(stage);
  canvas.addEventListener('pointerdown',down); canvas.addEventListener('pointerup',up); canvas.addEventListener('pointercancel',up);
  window.addEventListener('keydown',keyDown); window.addEventListener('keyup',keyUp); window.addEventListener('blur',blur);
  draw(); raf=requestAnimationFrame(update);
  return ()=>{
    active=false;cancelAnimationFrame(raf);observer.disconnect();
    canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up);
    window.removeEventListener('keydown',keyDown);window.removeEventListener('keyup',keyUp);window.removeEventListener('blur',blur);
    canvas.remove();
  };
}
