import { newGameNumbers } from '../intl/game-numbers.js';
import { roundCopy } from '../intl/rounds.js';
import { isRtl } from '../intl/direction.js';
const language = {
  ...roundCopy('korea', 'result'),
  ja: {
    strand: '首飾り',
    points: '点',
    start: '玉の1から、番号順になぞろう',
    next: '次の玉',
    miss: 'その玉はまだだよ',
    done: 'ひと串完成！',
    clock: '秒',
    access: '玉を番号順に糸でつなぐ工房。矢印で選び、スペースで通す。',
    result: (b, s) => '通した玉 ' + b + '粒　完成した首飾り ' + s + '本'
  },
  en: {
    strand: 'Necklace',
    points: 'pts',
    start: 'Start at bead 1 and trace the numbers',
    next: 'Next bead',
    miss: 'Try the next number',
    done: 'Necklace complete!',
    clock: 's',
    access: 'Bead workshop. Select with arrow keys, thread with Space.',
    result: (b, s) => b + ' beads threaded · ' + s + ' necklaces made'
  },
  zh: {
    strand: '项链',
    points: '分',
    start: '从1号珠子开始，按顺序连线',
    next: '下一颗',
    miss: '还没有轮到这颗珠子',
    done: '一串完成！',
    clock: '秒',
    access: '按编号穿珠，方向键选择，空格穿线。',
    result: (b, s) => '穿入' + b + '颗珠子，完成' + s + '串项链'
  },
  hi: {
    strand: 'हार', points: 'अंक', start: 'मनका 1 चुनें और क्रम से धागा पिरोएँ',
    next: 'अगला मनका', miss: 'इसकी बारी अभी नहीं है', done: 'हार तैयार!', clock: ' से.',
    access: 'क्रम से मनके पिरोएँ। तीर कुंजियों से मनका चुनें और स्पेस दबाकर पिरोएँ।',
    result: (b, s) => 'पिरोए गए मनके: ' + b + ' · तैयार हार: ' + s
  },
  es: {
    strand: 'Collar', points: 'pts', start: 'Empieza en la cuenta 1 y sigue los números',
    next: 'Próxima cuenta', miss: 'Esa aún no toca', done: '¡Collar terminado!', clock: ' s',
    access: 'Ensarta las cuentas en orden. Usa las flechas para elegir una y la barra espaciadora para ensartarla.',
    result: (b, s) => 'Cuentas ensartadas: ' + b + ' · Collares terminados: ' + s
  },
  ar: {
    strand: 'العقد', points: 'نقطة', start: 'ابدأ بالخرزة 1 ومرّر الخيط بالترتيب',
    next: 'الخرزة التالية', miss: 'لم يحن دور هذه الخرزة', done: 'اكتمل العقد!', clock: ' ث',
    access: 'انظم الخرز بالترتيب. اختر خرزة بمفاتيح الأسهم واضغط مفتاح المسافة لإدخال الخيط.',
    result: (b, s) => 'عدد الخرزات المنظومة: ' + b + ' · عدد العقود المكتملة: ' + s
  }
};
const paths = [[0, 1, 4, 3, 6], [8, 5, 2, 1, 0], [2, 1, 4, 7, 8], [6, 3, 4, 5, 2]];
const gems = [
  ['#34572f', '#58a064', '#9be29b'], ['#784e2c', '#dca24a', '#ffe1a2'], ['#774660', '#c6769b', '#ffd3ce'],
  ['#325a70', '#64adbe', '#c4efe5'], ['#655388', '#9581c8', '#dfc7e8']
];
const W = 210,
  H = 178;
const loc = i => [53 + (i % 3) * 52, 39 + Math.floor(i / 3) * 48];
const box = (c, color, x, y, w, h) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};

function bead(c, x, y, n, label, on, cursor, t) {
  const color = gems[(n + 4) % 5];
  c.save();
  c.translate(x, y);
  box(c, '#173637', -12, 8, 25, 7);
  const layers = [[-8, -13, 16, 27], [-12, -10, 24, 21], [-15, -6, 30, 13]];
  for (const [a, b, w, h] of layers) box(c, n ? color[0] : '#5c6255', a, b, w, h);
  box(c, n ? color[1] : '#817e65', -11, -8, 22, 15);
  box(c, n ? color[1] : '#817e65', -7, -11, 15, 21);
  box(c, n ? color[2] : '#b9b18a', -8, -7, 6, 3);
  box(c, n ? color[2] : '#b9b18a', -11, -3, 4, 3);
  if (n) {
    box(c, '#304747', -6, -5, 12, 13);
    c.fillStyle = '#fff4d3';
    c.font = 'bold 12px monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(label, 0, 2);
  } else {
    box(c, '#4e564a', -2, -1, 4, 4);
  }
  if (on) {
    const d = Math.sin(t / 230) > .5 ? 1 : 0;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const px = sx * (15 + d),
        py = sy * (13 + d);
      box(c, '#ffe58b', sx < 0 ? px : px - 4, py, 5, 2);
      box(c, '#ffe58b', px, sy < 0 ? py : py - 4, 2, 5);
    }
  }
  if (cursor) {
    box(c, '#f5e9d0', -5, 17, 10, 2);
    box(c, '#f5e9d0', -2, 19, 4, 2);
  }
  c.restore();
}

function draw(c, path, count, cursor, useKeys, t, beadLabels) {
  box(c, '#392e39', 0, 0, W, H);
  for (let x = 1; x < W; x += 13) {
    box(c, '#684a48', x, 0, 2, H);
    box(c, '#50403e', x + 4, 5, 1, H - 6);
  }
  box(c, '#97705a', 6, 5, W - 12, H - 10);
  box(c, '#233f40', 9, 8, W - 18, H - 16);
  box(c, '#365c55', 13, 12, W - 26, H - 24);
  for (let y = 16; y < H - 12; y += 8)
    for (let x = 16 + (y % 16 ? 0 : 4); x < W - 12; x += 8) box(c, '#41645b', x, y, 2, 1);
  for (const x of [15, W - 20])
    for (const y of [15, H - 20]) {
      box(c, '#d8bc7d', x, y, 5, 1);
      box(c, '#d8bc7d', x + 2, y - 2, 1, 5);
    }
  if (count) {
    const line = path.slice(0, count).map(loc);
    c.strokeStyle = '#6c443e';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(14, line[0][1] + 5);
    line.forEach(([x, y]) => c.lineTo(x, y + 2));
    c.stroke();
    c.strokeStyle = '#edc67e';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(14, line[0][1] + 3);
    line.forEach(([x, y]) => c.lineTo(x, y));
    c.stroke();
    for (const [x, y] of line) {
      box(c, '#7db49a', x - 7, y - 4, 14, 9);
      box(c, '#c1dba9', x - 4, y - 5, 8, 3);
      box(c, '#375b52', x - 1, y, 3, 2);
    }
  }
  for (let i = 0; i < 9; i++) {
    const n = path.indexOf(i) + 1;
    if (n && n <= count) continue;
    const [x, y] = loc(i);
    bead(c, x, y, n, beadLabels[n], n === count + 1, useKeys && cursor === i, t);
  }
}

export function mount(stage, api) {
  const lang = language[api.lang] ? api.lang : 'ja';
  const text = language[lang];
  const beadLabels = Array.from({ length: 6 }, (_, n) => newGameNumbers(lang, String(n)));
  const root = document.createElement('div');
  root.lang = lang;
  root.dir = 'ltr';
  root.style.cssText = 'height:100%;width:100%;display:flex;flex-direction:column;overflow:hidden;background:#392e39;color:#fff2d6;font:700 clamp(13px,3.6vw,17px)/1.4 system-ui,sans-serif;touch-action:none;user-select:none';
  const hud = document.createElement('div');
  hud.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:4px;padding:7px 10px;background:#304946;font-variant-numeric:tabular-nums';
  const roundText = document.createElement('span'),
    timer = document.createElement('span'),
    points = document.createElement('span');
  hud.append(roundText, timer, points);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.tabIndex = 0;
  canvas.style.cssText = 'display:block;flex:1;width:100%;height:0;min-height:0;object-fit:contain;image-rendering:pixelated;touch-action:none';
  canvas.setAttribute('aria-label', text.access);
  const message = document.createElement('div');
  message.style.cssText = 'padding:7px 8px;text-align:center;background:#304946;color:#ffde9e;min-height:1.4em';
  message.setAttribute('aria-live', 'polite');
  if (isRtl(lang)) [roundText, timer, points, message].forEach(el => { el.dir = 'rtl'; });
  root.append(hud, canvas, message);
  stage.append(root);
  const c = canvas.getContext('2d'),
    events = new AbortController(),
    opts = {
      signal: events.signal
    };
  let round = 0,
    count = 0,
    threaded = 0,
    score = 0,
    finished = 0,
    clean = true;
  let active = true,
    frame = 0,
    started = null,
    unlockAt = 0,
    cursor = paths[0][0],
    useKeys = false,
    pointer = null,
    last = -1;
  let pausedAt = document.hidden ? performance.now() : null,
    pausedTotal = 0;
  const clock = () => (pausedAt ?? performance.now()) - pausedTotal;

  function end() {
    if (!active) return;
    active = false;
    cancelAnimationFrame(frame);
    const details = Object.fromEntries(Object.entries(language).map(([k, v]) => [k, v.result(threaded, finished)]));
    api.end({
      score,
      detail: details[lang],
      details
    });
  }

  function advance(t) {
    if (started !== null && t - started >= 30000) {
      end();
      return false;
    }
    if (unlockAt && t >= unlockAt) {
      round++;
      count = 0;
      clean = true;
      unlockAt = 0;
      cursor = paths[round][0];
      last = -1;
      message.textContent = text.next + ' ' + beadLabels[1];
    }
    return true;
  }

  function render() {
    if (!active || pausedAt !== null) return;
    const t = clock();
    if (!advance(t)) return;
    roundText.textContent = newGameNumbers(lang, text.strand + ' ' + (round + 1) + '/4');
    timer.textContent = newGameNumbers(lang, Math.ceil((30000 - (started === null ? 0 : t - started)) / 1000) + text.clock);
    points.textContent = newGameNumbers(lang, score + ' ' + text.points);
    draw(c, paths[round], count, cursor, useKeys, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : t, beadLabels);
    frame = requestAnimationFrame(render);
  }

  function take(index) {
    if (!active || document.hidden || pausedAt !== null) return;
    const t = clock();
    if (!advance(t) || unlockAt) return;
    const path = paths[round];
    if (index !== path[count]) {
      if (started !== null && !path.slice(0, count).includes(index)) {
        clean = false;
        message.textContent = text.miss + ' · ' + text.next + ' ' + beadLabels[count + 1];
      }
      return;
    }
    if (started === null) started = t;
    count++;
    threaded++;
    score += 100;
    api.tone?.(390 + count * 78, .065);
    if (count === 5) {
      finished++;
      if (clean) score += 50;
      message.textContent = text.done + (clean ? newGameNumbers(lang, ' +50') : '');
      if (finished === 4) {
        end();
        return;
      }
      unlockAt = t + 460;
    } else message.textContent = text.next + ' ' + beadLabels[count + 1];
  }

  function hit(e) {
    const b = canvas.getBoundingClientRect(),
      s = Math.min(b.width / W, b.height / H);
    if (!s) return -1;
    const x = (e.clientX - b.left - (b.width - W * s) / 2) / s,
      y = (e.clientY - b.top - (b.height - H * s) / 2) / s;
    for (let i = 0; i < 9; i++) {
      const [px, py] = loc(i);
      if (Math.hypot(x - px, y - py) <= 19) return i;
    }
    return -1;
  }

  function track(e) {
    if (pointer !== e.pointerId) return;
    const i = hit(e);
    if (i !== -1 && i !== last) {
      last = i;
      cursor = i;
      take(i);
    }
  }
  canvas.addEventListener('pointerdown', e => {
    if (!active || pointer !== null || e.button !== 0) return;
    e.preventDefault();
    useKeys = false;
    last = -1;
    pointer = e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    canvas.focus({
      preventScroll: true
    });
    track(e);
  }, opts);
  canvas.addEventListener('pointermove', track, opts);
  const release = e => {
    if (pointer === e.pointerId) {
      pointer = null;
      last = -1;
    }
  };
  canvas.addEventListener('pointerup', release, opts);
  canvas.addEventListener('pointercancel', release, opts);
  window.addEventListener('keydown', e => {
    if (!active || e.ctrlKey || e.metaKey || e.altKey || e.repeat || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Enter'].includes(e.key)) return;
    if (e.target instanceof Element && !root.contains(e.target) && e.target.closest('a,button,input,select,textarea')) return;
    e.preventDefault();
    useKeys = true;
    if (e.key === 'ArrowLeft' && cursor % 3 > 0) cursor--;
    else if (e.key === 'ArrowRight' && cursor % 3 < 2) cursor++;
    else if (e.key === 'ArrowUp' && cursor > 2) cursor -= 3;
    else if (e.key === 'ArrowDown' && cursor < 6) cursor += 3;
    else if (e.key === ' ' || e.key === 'Enter') take(cursor);
  }, opts);
  document.addEventListener('visibilitychange', () => {
    if (!active) return;
    if (document.hidden && pausedAt === null) {
      pausedAt = performance.now();
      cancelAnimationFrame(frame);
      pointer = null;
      last = -1;
    } else if (!document.hidden && pausedAt !== null) {
      pausedTotal += performance.now() - pausedAt;
      pausedAt = null;
      render();
    }
  }, opts);
  message.textContent = text.start;
  if (pausedAt === null) render();
  return () => {
    active = false;
    cancelAnimationFrame(frame);
    events.abort();
    root.remove();
  };
}
