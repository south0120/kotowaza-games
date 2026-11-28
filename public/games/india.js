import { newGameNumbers } from '../intl/game-numbers.js';
import { roundCopy } from '../intl/rounds.js';
import { isRtl } from '../intl/direction.js';
const words = {
  ...roundCopy('india', 'details'),
  ja: {
    drop: '水滴',
    points: '点',
    goal: 'ねらう壺',
    pot: ['左', '中央', '右'],
    ready: '水路を切り替えて、一滴流そう',
    pour: '一滴流す',
    flow: '水が流れているよ',
    hit: '壺に届いた！ +100',
    miss: '別の壺に入ったよ',
    gate: '水路',
    side: ['左', '右'],
    details: n => '指定の壺に届いた水滴 ' + n + ' / 9滴'
  },
  en: {
    drop: 'Drop',
    points: 'pts',
    goal: 'Target',
    pot: ['Left', 'Middle', 'Right'],
    ready: 'Turn the channels, then release a drop',
    pour: 'Release a drop',
    flow: 'The drop is flowing',
    hit: 'In the marked pot! +100',
    miss: 'A different pot caught it',
    gate: 'Channel',
    side: ['left', 'right'],
    details: n => n + ' of 9 drops reached their marked pots'
  },
  zh: {
    drop: '水滴',
    points: '分',
    goal: '目标水罐',
    pot: ['左', '中', '右'],
    ready: '调整水道，然后放一滴水',
    pour: '放一滴水',
    flow: '水滴流动中',
    hit: '流入目标水罐！ +100',
    miss: '流入了另一个水罐',
    gate: '水道',
    side: ['左', '右'],
    details: n => '流入指定水罐的水滴：' + n + ' / 9'
  },
  hi: {
    drop: 'बूँद', points: 'अंक', goal: 'लक्ष्य', pot: ['बायाँ', 'बीच वाला', 'दायाँ'],
    ready: 'नालियाँ घुमाएँ, फिर एक बूँद छोड़ें', pour: 'बूँद छोड़ें',
    flow: 'बूँद बह रही है', hit: 'सही घड़े में गिरी! +100', miss: 'बूँद दूसरे घड़े में गिरी',
    gate: 'नाली', side: ['बाएँ', 'दाएँ'], details: n => 'सही घड़े तक पहुँची बूँदें: ' + n + '/9'
  },
  es: {
    drop: 'Gota', points: 'pts', goal: 'Destino', pot: ['izquierda', 'centro', 'derecha'],
    ready: 'Gira los canales y suelta una gota', pour: 'Soltar gota',
    flow: 'La gota está en camino', hit: '¡En la vasija indicada! +100', miss: 'Cayó en otra vasija',
    gate: 'Canal', side: ['izquierda', 'derecha'], details: n => 'Gotas que llegaron a la vasija indicada: ' + n + '/9'
  },
  ar: {
    drop: 'القطرة', points: 'نقطة', goal: 'الجرّة', pot: ['اليسرى', 'الوسطى', 'اليمنى'],
    ready: 'وجّه القنوات ثم أطلِق قطرة', pour: 'أطلِق قطرة',
    flow: 'القطرة في الطريق', hit: 'وصلت إلى الجرّة المطلوبة! +100', miss: 'سقطت في جرّة أخرى',
    gate: 'القناة', side: ['يسارًا', 'يمينًا'], details: n => 'عدد القطرات التي وصلت إلى الجرّة المطلوبة: ' + n + '/9'
  }
};
const targets = [0, 2, 1, 0, 1, 2, 1, 2, 0];
const switches = [[110, 49], [68, 88], [152, 88]];
const pots = [[26, 130], [110, 130], [194, 130]];
const marks = ['◆', '●', '▲'];
const potColors = ['#e39262', '#6fb9ac', '#b295c7'];
const W = 220,
  H = 177;

function rectangle(g, color, x, y, w, h) {
  g.fillStyle = color;
  g.fillRect(Math.round(x), Math.round(y), w, h);
}

function poly(g, color, points) {
  g.fillStyle = color;
  g.beginPath();
  points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.closePath();
  g.fill();
}

function bar(g, a, b, color, width, dy = 0) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(a[0], a[1] + dy);
  g.lineTo(b[0], b[1] + dy);
  g.stroke();
}

function marker(g, x, y, kind, color) {
  if (kind === 0) poly(g, color, [[x, y - 5], [x + 5, y], [x, y + 5], [x - 5, y]]);
  else if (kind === 1) {
    rectangle(g, color, x - 4, y - 3, 8, 6);
    rectangle(g, color, x - 2, y - 5, 4, 10);
  } else poly(g, color, [[x, y - 5], [x + 5, y + 4], [x - 5, y + 4]]);
}

function clay(g, x, y, i, marked, water) {
  rectangle(g, '#945b50', x - 18, y + 29, 36, 3);
  poly(g, '#744a43', [[x - 7, y - 1], [x + 7, y - 1], [x + 8, y + 5], [x + 14, y + 10], [x + 16, y + 17], [x + 13, y + 24], [x + 7, y + 29], [x - 8, y + 29], [x - 14, y + 23], [x - 16, y + 15], [x - 13, y + 9], [x - 7, y + 5]]);
  poly(g, potColors[i], [[x - 5, y + 2], [x + 5, y + 2], [x + 6, y + 7], [x + 13, y + 11], [x + 13, y + 18], [x + 10, y + 23], [x + 5, y + 26], [x - 7, y + 26], [x - 12, y + 21], [x - 14, y + 15], [x - 11, y + 10], [x - 5, y + 6]]);
  rectangle(g, '#f0c395', x - 8, y - 2, 16, 3);
  rectangle(g, '#644c49', x - 6, y - 2, 12, 1);
  // A glazed inset shows each drop accumulating inside the clay pot.
  rectangle(g, '#665f59', x + 7, y + 11, 4, 12);
  if (water) {
    const level = Math.min(10, water * 3);
    rectangle(g, '#8ee3d7', x + 8, y + 22 - level, 2, level);
    if (water >= 3) rectangle(g, '#a3e8dc', x - 4, y - 2, 8, 1);
  }
  rectangle(g, '#f5dbb0', x - 10, y + 10, 3, 6);
  marker(g, x + 1, y + 16, i, '#564d4b');
  if (marked) {
    const left = x - 20,
      right = x + 19;
    for (const dx of [left, right]) {
      rectangle(g, '#fff1aa', dx, y + 7, 2, 16);
      rectangle(g, '#fff1aa', dx === left ? dx : dx - 3, y + 6, 5, 2);
      rectangle(g, '#fff1aa', dx === left ? dx : dx - 3, y + 23, 5, 2);
    }
  }
}

function scene(g, gate, target, contents, drop, t) {
  rectangle(g, '#a8c7c3', 0, 0, W, H);
  rectangle(g, '#cdd4b6', 0, 24, W, 24);
  rectangle(g, '#ffdaa1', 170, 9, 13, 15);
  rectangle(g, '#ffdaa1', 167, 12, 19, 9);
  for (let j = 0; j < 3; j++) {
    const x = j * 79 - 10;
    rectangle(g, '#efdfb7', x, 10 + j * 4, 24, 2);
    rectangle(g, '#efdfb7', x + 7, 8 + j * 4, 12, 3);
  }
  poly(g, '#b9927d', [[0, 46], [0, 29], [16, 29], [16, 24], [21, 23], [24, 17], [26, 23], [31, 25], [31, 30], [44, 30], [44, 25], [47, 25], [47, 29], [69, 29], [69, 33], [89, 33], [89, 27], [95, 27], [95, 22], [97, 22], [97, 29], [122, 29], [122, 35], [144, 35], [144, 29], [153, 29], [156, 26], [157, 22], [160, 26], [163, 29], [182, 29], [182, 26], [198, 26], [198, 31], [220, 31], [220, 46]]);
  rectangle(g, '#c78e6c', 0, 40, W, 117);
  rectangle(g, '#deb584', 0, 40, W, 5);
  for (let y = 49; y < 145; y += 12) {
    for (let x = (y % 24 ? 0 : -14); x < W; x += 28) rectangle(g, '#b78065', x, y, 1, 10);
    rectangle(g, '#dba77a', 0, y + 9, W, 1);
  }
  for (const x of [2, 204]) {
    rectangle(g, '#a9775e', x, 45, 14, 100);
    rectangle(g, '#e8bc85', x + 2, 46, 3, 98);
    rectangle(g, '#efc991', x - 1, 44, 18, 3);
  }
  rectangle(g, '#d4a376', 0, 151, W, 26);
  rectangle(g, '#e9bc85', 0, 152, W, 4);
  for (let i = 0; i < 26; i++) rectangle(g, '#c2936d', i * 13 % W, 162 + (i * 17) % 15, 5, 1);
  for (let s = 0; s < 3; s++) {
    for (let side = 0; side < 2; side++) {
      const destination = s === 0 ? switches[1 + side] : pots[s - 1 + side];
      const a = switches[s],
        on = gate[s] === side;
      bar(g, a, destination, '#72583e', 8, 1);
      bar(g, a, destination, on ? '#c6a353' : '#ad905c', 6);
      bar(g, a, destination, on ? '#ffe399' : '#c7ae79', 2, -1);
      for (const q of [.28, .70]) {
        const x = Math.round(a[0] + (destination[0] - a[0]) * q),
          y = Math.round(a[1] + (destination[1] - a[1]) * q);
        rectangle(g, '#827149', x - 2, y - 2, 4, 4);
        rectangle(g, '#d4ba76', x - 1, y - 2, 3, 1);
      }
    }
  }
  rectangle(g, '#577c79', 86, 11, 23, 7);
  rectangle(g, '#afc9ae', 87, 11, 22, 2);
  rectangle(g, '#597c76', 105, 13, 10, 9);
  rectangle(g, '#445d60', 104, 20, 12, 3);
  rectangle(g, '#c1e8d7', 108, 22, 4, 4);
  bar(g, [110, 26], switches[0], '#9f9277', 2);
  pots.forEach(([x, y], i) => clay(g, x, y, i, target === i, contents[i]));
  if (drop) {
    const ms = Math.min(1230, Math.max(0, t - drop.start)),
      progress = ms / 410;
    const part = Math.min(2, Math.floor(progress)),
      u = Math.min(1, progress - part);
    const a = drop.route[part],
      b = drop.route[part + 1];
    const x = a[0] + (b[0] - a[0]) * u,
      y = a[1] + (b[1] - a[1]) * u;
    rectangle(g, '#f3fcdd', x - 1, y - 7, 2, 5);
    poly(g, '#377f98', [[x, y - 5], [x + 4, y + 1], [x + 3, y + 5], [x - 2, y + 5], [x - 4, y + 2]]);
    rectangle(g, '#89ecdf', x - 2, y, 4, 4);
    rectangle(g, '#e2fff1', x - 2, y, 2, 2);
  }
}

export function mount(stage, api) {
  const lang = words[api.lang] ? api.lang : 'ja',
    text = words[lang];
  const root = document.createElement('div');
  root.lang = lang;
  root.dir = 'ltr';
  root.style.cssText = 'width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;background:#b8846a;color:#fff1cc;font:700 clamp(12px,3.2vw,16px)/1.4 system-ui,sans-serif;touch-action:manipulation;user-select:none';
  const hud = document.createElement('div');
  hud.style.cssText = 'background:#544541;display:flex;justify-content:space-between;align-items:center;gap:4px;padding:7px 9px;font-variant-numeric:tabular-nums';
  const count = document.createElement('span'),
    goal = document.createElement('span'),
    points = document.createElement('span');
  hud.append(count, goal, points);
  const area = document.createElement('div');
  area.style.cssText = 'position:relative;display:grid;place-items:center;flex:1;min-height:0';
  const board = document.createElement('div');
  board.style.cssText = 'position:relative;overflow:visible';
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = 'width:100%;height:100%;display:block;image-rendering:pixelated';
  canvas.setAttribute('aria-hidden', 'true');
  board.append(canvas);
  area.append(board);
  const footer = document.createElement('div');
  footer.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 9px;background:#544541;min-height:44px';
  const note = document.createElement('span');
  note.style.cssText = 'flex:1;min-width:0;font-size:clamp(12px,3vw,15px)';
  note.setAttribute('aria-live', 'polite');
  const send = document.createElement('button');
  send.type = 'button';
  send.textContent = text.pour;
  send.style.cssText = 'min-height:44px;padding:5px 12px;border:1px solid #654c39;border-bottom:3px solid #92724c;border-radius:6px;background:#ffdf99;color:#45382f;font:inherit;cursor:pointer;touch-action:manipulation';
  if (isRtl(lang)) [count, goal, points, note, send].forEach(el => { el.dir = 'rtl'; });
  footer.append(note, send);
  root.append(hud, area, footer);
  stage.append(root);
  const events = new AbortController(),
    opts = {
      signal: events.signal
    },
    g = canvas.getContext('2d'),
    gates = [0, 1, 0],
    contents = [0, 0, 0];
  let active = true,
    attempt = 0,
    correct = 0,
    flying = null,
    frame = 0,
    pausedAt = document.hidden ? performance.now() : null,
    pausedTotal = 0;
  const clock = () => (pausedAt ?? performance.now()) - pausedTotal;
  const buttons = switches.map(([x, y], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'position:absolute;transform:translate(-50%,-50%);min-width:44px;min-height:44px;background:transparent;border:0;border-radius:8px;color:#fff2cb;padding:0;cursor:pointer;font:800 clamp(13px,3.5vw,17px)/1.25 system-ui,sans-serif;touch-action:manipulation';
    b.style.left = (100 * x / W) + '%';
    b.style.top = (100 * y / H) + '%';
    const label = document.createElement('span');
    label.style.cssText = 'display:inline-block;padding:2px 5px;background:#4b6958;border:1px solid #3e5246;border-bottom:3px solid #3e5246;border-radius:4px;pointer-events:none';
    b.append(label);
    b.addEventListener('click', () => flip(i), opts);
    board.append(b);
    return b;
  });

  function sizes() {
    const r = area.getBoundingClientRect(),
      s = Math.min(r.width / W, r.height / H);
    board.style.width = (W * s) + 'px';
    board.style.height = (H * s) + 'px';
  }
  const observer = new ResizeObserver(sizes);
  observer.observe(area);
  sizes();

  function refresh() {
    count.textContent = newGameNumbers(lang, text.drop + ' ' + (attempt + 1) + '/9');
    goal.textContent = text.goal + ' ' + marks[targets[attempt]] + ' ' + text.pot[targets[attempt]];
    points.textContent = newGameNumbers(lang, correct * 100 + ' ' + text.points);
    send.disabled = !!flying;
    for (let i = 0; i < 3; i++) {
      const button = buttons[i];
      button.disabled = !!flying;
      button.firstChild.textContent = newGameNumbers(lang, String(i + 1)) + ' ' + (gates[i] ? '▶' : '◀');
      button.setAttribute('aria-label', newGameNumbers(lang, text.gate + ' ' + (i + 1) + ' · ' + text.side[gates[i]]));
    }
    scene(g, gates, targets[attempt], contents, flying, clock());
  }

  function flip(i) {
    if (!active || flying || document.hidden) return;
    gates[i] = 1 - gates[i];
    api.tone?.(315 + i * 50, .045);
    refresh();
  }

  function pour() {
    if (!active || flying || document.hidden) return;
    const lower = 1 + gates[0],
      dest = lower - 1 + gates[lower];
    flying = {
      start: clock(),
      dest,
      route: [[110, 25], switches[0], switches[lower], pots[dest]]
    };
    note.textContent = text.flow;
    api.tone?.(485, .075);
    refresh();
    frame = requestAnimationFrame(tick);
  }

  function tick() {
    if (!active || !flying || pausedAt !== null) return;
    const time = clock();
    if (time - flying.start < 1230) {
      scene(g, gates, targets[attempt], contents, flying, time);
      frame = requestAnimationFrame(tick);
      return;
    }
    const dest = flying.dest,
      success = dest === targets[attempt];
    flying = null;
    contents[dest]++;
    if (success) correct++;
    note.textContent = success ? text.hit : text.miss;
    api.tone?.(success ? 700 : 270, .1);
    attempt++;
    if (attempt === targets.length) {
      const details = Object.fromEntries(Object.entries(words).map(([k, v]) => [k, v.details(correct)]));
      active = false;
      api.end({
        score: correct * 100,
        detail: details[lang],
        details
      });
      return;
    }
    refresh();
  }
  send.addEventListener('click', pour, opts);
  window.addEventListener('keydown', e => {
    if (!active || e.repeat || e.ctrlKey || e.altKey || e.metaKey || !['1', '2', '3', ' ', 'Enter'].includes(e.key)) return;
    if (e.target instanceof Element && !root.contains(e.target) && e.target.closest('a,button,input,select,textarea')) return;
    e.preventDefault();
    if ('123'.includes(e.key)) flip(Number(e.key) - 1);
    else pour();
  }, opts);
  document.addEventListener('visibilitychange', () => {
    if (!active) return;
    if (document.hidden && pausedAt === null) {
      pausedAt = performance.now();
      cancelAnimationFrame(frame);
    } else if (!document.hidden && pausedAt !== null) {
      pausedTotal += performance.now() - pausedAt;
      pausedAt = null;
      if (flying) tick();
    }
  }, opts);
  note.textContent = text.ready;
  refresh();
  return () => {
    active = false;
    events.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    root.remove();
  };
}
