import { newGameNumbers } from '../intl/game-numbers.js';
import { roundCopy } from '../intl/rounds.js';
import { isRtl } from '../intl/direction.js';
const copy = {
  ...roundCopy('usa', 'detail', (perfect, good) => [perfect + good, perfect]),
  ja:{score:'得点',stitch:'針',tip:'針先が金の輪に重なったらタップ',perfect:'ぴったり！',good:'縫えた！',miss:'輪から外れた',late:'時間切れ',label:'金色の輪を狙い、タップかスペースで一針縫う。',detail:(p,g)=>'9か所のうち'+(p+g)+'か所を繕った。中心に通した針は'+p+'本！'},
  en:{score:'Score',stitch:'Stitch',tip:'Tap when the tip meets the ring',perfect:'Right in the center!',good:'Mended!',miss:'Missed the ring',late:'Time’s up',label:'Tap or press Space to sew when the needle tip meets the gold ring.',detail:(p,g)=>'Tears mended: '+(p+g)+' of 9. Center hits: '+p+'.'},
  zh:{score:'得分',stitch:'针',tip:'针尖对准金环时轻点屏幕',perfect:'正中圆心！',good:'缝好了！',miss:'偏离了金环',late:'时间到了',label:'针尖对准金环时，点击或按空格键落针。',detail:(p,g)=>'补好了9处裂口中的'+(p+g)+'处，其中'+p+'针命中圆心！'},
  hi:{score:'अंक',stitch:'टाँका',tip:'सुई की नोक सुनहरे घेरे में आए तो छुएँ',perfect:'ठीक बीच में!',good:'टाँका लग गया!',miss:'घेरे से बाहर',late:'समय पूरा',label:'सुई की नोक सुनहरे घेरे में आए तो स्क्रीन छुएँ या स्पेस दबाकर टाँका लगाएँ।',detail:(p,g)=>'सिले गए चीरे: '+(p+g)+'/9 · बीच में लगे टाँके: '+p},
  es:{score:'Puntos',stitch:'Puntada',tip:'Toca cuando la punta entre en el aro',perfect:'¡Justo en el centro!',good:'¡Remendado!',miss:'Fuera del aro',late:'Se acabó el tiempo',label:'Cuando la punta de la aguja llegue al aro dorado, toca la pantalla o pulsa la barra espaciadora para coser.',detail:(p,g)=>'Desgarros reparados: '+(p+g)+'/9 · Aciertos en el centro: '+p},
  ar:{score:'النقاط',stitch:'الغرزة',tip:'المس الشاشة حين يبلغ سنّ الإبرة الحلقة',perfect:'في المركز تمامًا!',good:'تمّ الرتق!',miss:'خارج الحلقة',late:'انتهى الوقت',label:'عندما يصل سنّ الإبرة إلى الحلقة الذهبية، المس الشاشة أو اضغط مفتاح المسافة لتخيط غرزة.',detail:(p,g)=>'عدد الشقوق التي رتقتها: '+(p+g)+'/9 · عدد الغرز في المركز: '+p}
};
const colors=[['#90b5ae','#83aaa5','#476f72'],['#e5a3a5','#d69397','#995e70'],['#a7afc8','#99a1bc','#636c8b']];

export function mount(stage,api){
  const lang=copy[api.lang]?api.lang:'ja', words=copy[lang];
  const canvas=document.createElement('canvas');
  canvas.style.cssText='display:block;width:100%;height:100%;touch-action:none;image-rendering:pixelated';
  canvas.lang=lang; canvas.dir='ltr';
  canvas.tabIndex=0;canvas.setAttribute('aria-label',words.label);stage.append(canvas);
  const g=canvas.getContext('2d'), events=new AbortController(), options={signal:events.signal};
  let h=400,t=0,start=0,round=0,target,phase,direction,speed,lock=null,score=0,needle;
  let playing=true,previous=null,raf,feedback='',lastPoints=null;
  const stitches=[];
  function resize(){
    const r=stage.getBoundingClientRect();if(!r.width||!r.height)return;
    h=Math.max(160,Math.round(320*r.height/r.width));
    if(canvas.width!==320)canvas.width=320;
    if(canvas.height!==h)canvas.height=h;
  }
  function next(){
    target=78+Math.random()*164;
    direction=Math.random()<.5?1:-1;
    phase=direction>0?0:Math.PI;
    speed=1.98+round*.12;
    start=t;lock=null;feedback='';
    needle=position();
  }
  function position(){return 160+115*Math.sin((t-start)*speed+phase);}
  function radius(){return Math.max(13,23-(t-start)*2.2-round*.36);}
  function resolve(timedOut){
    if(!playing || lock!==null || document.hidden)return;
    needle=position();
    const d=Math.abs(needle-target), r=radius();
    lastPoints=timedOut||d>r?0:d<=r*.48?150:80;
    score+=lastPoints;
    stitches.push(lastPoints);
    feedback=timedOut?words.late:lastPoints===150?words.perfect:lastPoints===80?words.good:words.miss;
    api.tone?.(lastPoints===150?820:lastPoints===80?590:205,.10);
    lock=t+.55;
  }
  function box(x,y,w,height,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(height));}
  function path(pts,c,width=2){
    g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.stroke();
  }
  function ring(x,y,rx,ry,c,stroke=0){
    g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    if(stroke){g.strokeStyle=c;g.lineWidth=stroke;g.stroke();}else{g.fillStyle=c;g.fill();}
  }
  function label(s,x,y,size,c,align='center'){
    g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.font='bold '+size+'px system-ui,sans-serif';g.direction=isRtl(lang)?'rtl':'ltr';g.fillText(newGameNumbers(lang,s),x,y,298);
  }
  function draw(){
    const [cloth,shadow,seam]=colors[round%3],cy=Math.round(h*.51),r=radius();
    box(0,0,320,h,'#62464e');
    for(let yy=0;yy<h;yy+=18){box(0,yy,320,2,'#533d46');for(let xx=yy%31;xx<320;xx+=58)box(xx,yy+7,23,1,'#78545a');}
    const a=38,b=h-36;
    box(11,a+3,299,b-a,'#372f3e');box(8,a,302,b-a,'#e8d2b0');box(14,a+6,290,b-a-12,cloth);
    for(let yy=a+10;yy<b-6;yy+=9){box(14,yy,290,2,shadow);box(14,yy+3,290,1,shadow);}
    for(let xx=17;xx<304;xx+=9){box(xx,a+6,2,b-a-12,shadow);box(xx+3,a+6,1,b-a-12,shadow);}
    for(let xx=14;xx<304;xx+=9){box(xx,a+3,5,1,'#a78572');box(xx,b-4,5,1,'#a78572');}
    for(let yy=a+10;yy<b-8;yy+=8){box(10,yy,1,4,'#a78572');box(307,yy,1,4,'#a78572');}
    for(let xx=28;xx<294;xx+=9){box(xx,cy,4,1,seam);}
    const gap=lock!==null&&lastPoints?8:14+Math.min(12,(t-start)*4);
    const rip=[[target-gap,cy],[target-7,cy-2],[target-3,cy+3],[target+4,cy-3],[target+10,cy+1],[target+gap,cy-1]];
    path(rip,seam,4);path(rip,'#544650',1.6);
    if(lock===null){
      ring(target,cy,r,r,'#76553b',3.4);ring(target,cy,r,r,'#ffdf77',1.9);
      ring(target,cy,r*.48,r*.48,'#fff1b3',1.8);
      for(const side of [-1,1])box(target+side*(r+4)-1,cy-1,3,2,'#ffec9f');
    }else if(lastPoints){
      for(let dx=-7;dx<=9;dx+=7){path([[target+dx-2,cy-5],[target+dx+1,cy+4]],'#713d59',4);path([[target+dx-2,cy-5],[target+dx+1,cy+4]],'#ffe3a5',2);}
    }
    if(lock===null)needle=position();
    const tipY=cy+(lock===null?0:5*Math.sin(Math.min(1,(t-lock+.55)/.55)*Math.PI));
    const eyeX=needle+17,eyeY=tipY-48;
    g.beginPath();g.moveTo(eyeX,eyeY);g.bezierCurveTo(eyeX+32,eyeY+6,eyeX+39,eyeY-22,eyeX+61,eyeY-15);g.strokeStyle='#8b3451';g.lineWidth=2.6;g.stroke();
    path([[needle,tipY],[eyeX-2,eyeY],[eyeX+2,eyeY-3],[eyeX+4,eyeY+1],[needle,tipY]],'#545463',2.5);
    path([[needle+1,tipY-3],[eyeX+2,eyeY+1]],'#f7f1da',2);
    ring(eyeX+.2,eyeY+2,1.6,2.5,'#757384');
    box(0,0,320,29,'#413749');label(words.score+' '+score,11,15,12,'#ffe7cc','left');
    label(words.stitch+' '+(round+1)+'/9',308,15,12,'#ffdfbd','right');
    const stitchY=b-13;
    stitches.forEach((v,i)=>{const x=92+i*17;path([[x-3,stitchY+2],[x+3,stitchY-2]],v?'#875266':'#797279',3);});
    for(let i=stitches.length;i<9;i++)ring(92+i*17,stitchY,1.4,1.4,seam);
    box(0,h-27,320,27,'#413749');
    label(feedback+(lock!==null&&lastPoints?' +'+lastPoints:'')||words.tip,160,h-14,12,'#ffe7cc');
    box(0,29,320,3,'#6b545a');box(0,29,320*Math.max(0,1-(t-start)/3.2),3,'#ffd782');
  }
  function finish(){
    playing=false;
    const perfect=stitches.filter(s=>s===150).length,good=stitches.filter(s=>s===80).length;
    const details=Object.fromEntries(Object.entries(copy).map(([key,v])=>[key,v.detail(perfect,good)]));
    api.end({score,detail:details[lang],details});
  }
  function frame(now){
    if(!playing)return;
    if(!document.hidden){
      t+=previous===null?0:Math.min(.25,(now-previous)/1000);
      if(lock===null && t-start>=3.2)resolve(true);
      if(lock!==null && t>=lock){
        if(stitches.length===9){finish();return;}
        round++;next();
      }
      draw();
    }
    previous=now;raf=requestAnimationFrame(frame);
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.isPrimary===false)return;
    e.preventDefault();canvas.focus({preventScroll:true});resolve(false);if(playing)draw();
  },options);
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
    if(e.code==='Space'||e.key==='Enter'){e.preventDefault();resolve(false);if(playing)draw();}
  },options);
  document.addEventListener('visibilitychange',()=>{previous=null;},options);
  const observer=new ResizeObserver(resize);observer.observe(stage);
  resize();next();draw();raf=requestAnimationFrame(frame);
  return ()=>{playing=false;cancelAnimationFrame(raf);observer.disconnect();events.abort();canvas.remove();};
}
