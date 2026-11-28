import { gameNumbers, gameText, gameResult, counted } from '../intl/play-a.js';

const roundMs = 60_000;
const harvestWindowMs = 2_200;
const fruits = [
  { name: ["桃", "peach", "桃子"], growMs: 3_000, leaf: '#53905c' },
  { name: ["栗", "chestnut", "栗子"], growMs: 3_000, leaf: '#548c55' },
  { name: ["柿", "persimmon", "柿子"], growMs: 8_000, leaf: '#578d57' }
];

function rect(g, color, x, y, w, h) {
  g.fillStyle = color;
  g.fillRect(Math.round(x), Math.round(y), w, h);
}

function shape(g, color, vertices) {
  g.fillStyle = color;
  g.beginPath();
  vertices.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.closePath();
  g.fill();
}

function leaves(g, x, y, scale, dark, light) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  rect(g, dark, -13, -5, 26, 10);
  rect(g, dark, -10, -8, 20, 15);
  rect(g, dark, -5, -11, 10, 18);
  rect(g, light, -8, -6, 7, 3);
  rect(g, light, -4, -8, 7, 3);
  rect(g, light, 5, -4, 4, 2);
  g.restore();
}

function landscape(canvas) {
  // Keep the scene's pixel proportions in very wide and very tall game stages.
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const pixel = Math.max(1, Math.min(width / 248, height / 185));
  const w = canvas.width = Math.round(width / pixel);
  const h = canvas.height = Math.round(height / pixel);
  const g = canvas.getContext('2d');
  const horizon = Math.round(h * .16);
  rect(g, '#a9dccc', 0, 0, w, h);
  for (let x = 8; x < w + 30; x += 71) {
    const y = 3 + (x % 9);
    rect(g, '#fbf0ce', x, y + 2, 22, 3);
    rect(g, '#fbf0ce', x + 6, y, 10, 4);
  }
  const peaks = [[0, horizon + 2], [0, horizon - 8]];
  for (let x = 0; x < w + 30; x += 18) peaks.push([x, horizon - 6 - Math.abs(Math.sin(x * .05)) * 10]);
  peaks.push([w, horizon + 4]);
  shape(g, '#91b59a', peaks);
  rect(g, '#a7bb82', 0, horizon + 2, w, h - horizon);
  for (let x = 4; x < w; x += 15) {
    rect(g, '#83906e', x, horizon, 2, 5);
    leaves(g, x, horizon - 2 + (x % 3), .54, '#7fa177', '#9db681');
  }
  rect(g, '#e9d59f', 0, horizon + 8, w, 2);
  for (let x = 4; x < w; x += 10) rect(g, '#cfbd8b', x, horizon + 5, 2, 10);
  rect(g, '#c3c88d', 0, horizon + 15, w, h - horizon);
  const pathY = Math.floor(h * .57);
  rect(g, '#deca91', 0, pathY, w, 6);
  rect(g, '#bcb77e', 0, pathY, w, 1);
  for (let i = 0; i < Math.ceil(w * h / 260); i++) {
    const x = (i * 67 + 9) % w;
    const y = horizon + 17 + (i * 89) % Math.max(1, h - horizon - 17);
    rect(g, i % 4 ? '#adbc80' : '#d8d29a', x, y, 2, 1);
    if (i % 7 === 0) rect(g, '#91a773', x + 1, y - 2, 1, 2);
  }
}

function fruitSprite(g, kind, x, y) {
  g.save();
  g.translate(x, y);
  if (kind === 0) {
    shape(g, '#b65472', [[-6,-1],[-5,-4],[-2,-5],[0,-3],[3,-5],[6,-3],[7,0],[5,4],[1,7],[-1,7],[-6,2]]);
    shape(g, '#fa91a0', [[-5,-1],[-4,-3],[-2,-4],[0,-2],[3,-3],[5,-2],[5,1],[2,4],[0,5],[-4,2]]);
    rect(g, '#ffe1bd', -4, -2, 2, 3);
    rect(g, '#658c46', 0, -6, 4, 2);
  } else if (kind === 1) {
    shape(g, '#7c963c', [[-8,0],[-5,1],[-6,-4],[-3,-2],[0,-6],[2,-3],[6,-5],[5,-1],[8,0],[6,3],[6,5],[3,5],[2,7],[-5,5],[-5,3]]);
    shape(g, '#754834', [[-5,1],[-2,-3],[0,-6],[4,-2],[5,2],[4,5],[-4,5]]);
    shape(g, '#b77649', [[-4,1],[-1,-3],[0,-4],[3,-1],[3,2],[-4,2]]);
    rect(g, '#e5be8a', -4, 3, 7, 2);
  } else {
    rect(g, '#b65a32', -6, -2, 12, 8);
    rect(g, '#b65a32', -4, 5, 8, 2);
    rect(g, '#ff9949', -6, -2, 11, 5);
    rect(g, '#ff9949', -4, 2, 8, 3);
    rect(g, '#ffe1a2', -4, 0, 2, 3);
    rect(g, '#45703e', -4, -4, 8, 2);
    rect(g, '#45703e', -1, -6, 2, 5);
  }
  g.restore();
}

// A single leaf peeks past the common canopy. Its pixel outline is the early clue.
const leafTips = [
  ['     XX', '   XXX ', ' XXXXX ', 'XXX    '],
  ['  X X X ', ' XXXXXXX', ' XXXXXXX', ' XX X X '],
  ['  XXXX ', ' XXXXXX', ' XXXXXX', '  XXXX ']
];

function leafTip(g, kind) {
  rect(g, '#527946', 18, -3, 4, 1);
  leafTips[kind].forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === 'X') rect(g, y < 2 ? '#81a85e' : '#56834b', 20 + x, y - 6, 1, 1);
    }
  });
}

function drawPlot(g, plot, time, reducedMotion) {
  g.clearRect(0, 0, 76, 62);
  // A patch of freshly furrowed earth remains visible even when it has no tree.
  shape(g, '#a69b6d', [[4,49],[12,43],[63,43],[72,49],[72,54],[62,59],[14,59],[4,55]]);
  shape(g, '#ba7e47', [[4,48],[14,42],[62,42],[72,48],[72,52],[62,56],[14,56],[4,52]]);
  shape(g, '#d7a25d', [[5,48],[14,43],[61,43],[70,48],[63,51],[12,51]]);
  for (let x = 16; x < 64; x += 10) rect(g, '#a56b41', x, 48, 5, 1);
  if (!plot.plant) {
    if (plot.wilted) {
      rect(g, '#896649', 37, 33, 3, 15);
      shape(g, '#938357', [[38,38],[32,33],[28,35],[26,40],[29,40],[32,36],[38,40]]);
      shape(g, '#a68b50', [[39,36],[43,30],[49,31],[52,36],[49,37],[46,33],[43,33]]);
    } else {
      rect(g, '#865833', 33, 46, 10, 3);
      rect(g, '#efc888', 33, 49, 10, 1);
    }
    return;
  }
  const { kind, planted } = plot.plant;
  const age = Math.max(0, time - planted);
  const late = age - fruits[kind].growMs;
  // All species grow the same initial silhouette. The shape of the fruit appears only upon ripening.
  const growth = Math.min(1, age / 1900);
  const trunk = Math.round(6 + growth * 20);
  const crown = 48 - trunk;
  rect(g, '#76553e', 36, crown, 4, trunk);
  rect(g, '#ad7b51', 37, crown + 3, 1, trunk - 3);
  if (age < 560) {
    shape(g, '#52875b', [[38,crown+3],[31,crown-2],[28,crown-2],[30,crown+1],[38,crown+5]]);
    shape(g, '#78a65c', [[38,crown+3],[43,crown-2],[48,crown-4],[46,crown],[38,crown+5]]);
    return;
  }
  g.save();
  g.translate(38, crown);
  const scale = .48 + growth * .52;
  g.scale(scale, scale);
  leaves(g, -11, 3, .96, '#4e7954', '#79a35f');
  leaves(g, 11, 2, .97, '#4e7954', '#78a15a');
  leaves(g, 0, -5, 1.05, fruits[kind].leaf, '#91b86d');
  leafTip(g, kind);
  const spots = [[-12,4], [1,-6], [12,6]];
  if (late >= 0) {
    const bounce = reducedMotion ? 0 : Math.round(Math.sin(late / 125));
    for (const [x,y] of spots) fruitSprite(g, kind, x, y + bounce);
    if (late < 750) {
      rect(g, '#fffae4', -23, -11 + bounce, 7, 1);
      rect(g, '#fffae4', -20, -14 + bounce, 1, 7);
      rect(g, '#fffae4', 21, -7 - bounce, 5, 1);
      rect(g, '#fffae4', 23, -9 - bounce, 1, 5);
    }
  } else if (late >= -250) {
    for (const [x,y] of spots) {
      rect(g, '#e3d9a3', x - 2, y, 4, 2);
      rect(g, '#fff0ba', x - 1, y - 1, 2, 2);
    }
  }
  g.restore();
}

export function mount(stage, api) {
  const tr = gameText(api.lang);
  function element(tag, cls, parent) {
    const result = document.createElement(tag);
    result.className = cls;
    parent.append(result);
    return result;
  }
  const root = element('div', 'koto-orchard', stage);
  const style = element('style', '', root);
  style.textContent = `
  .koto-orchard{position:relative;display:flex;flex-direction:column;width:100%;height:100%;min-height:0;overflow:hidden;font-family:system-ui,sans-serif;color:#343c2c;background:#b5c187;user-select:none;touch-action:manipulation}
  .koto-orchard .ko-hud{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 12px;background:#324c42;color:#fff4d7;box-shadow:inset 0 -3px #657f62;z-index:1}
  .koto-orchard .ko-badge{font-size:clamp(14px,3.8vw,19px);line-height:1.35;font-weight:800;white-space:nowrap;font-variant-numeric:tabular-nums}
  .koto-orchard .ko-area{position:relative;flex:1;min-height:0;isolation:isolate}
  .koto-orchard .ko-land{position:absolute;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated}
  .koto-orchard .ko-gardens{position:absolute;inset:14% 2% 2%;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));align-items:center;gap:2px}
  .koto-orchard .ko-plot{position:relative;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:0;width:100%;height:100%;min-width:0;min-height:44px;padding:0 1px;background:transparent;border:1px solid transparent;border-radius:10px;line-height:1.1;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;appearance:none}
  .koto-orchard .ko-plot:focus-visible{outline:3px solid #314b42;outline-offset:-3px}
  .koto-orchard .ko-plot:active .ko-tag{transform:translateY(1px)}
  .koto-orchard .ko-art{display:block;max-width:125px;width:100%;max-height:calc(100% - 26px);height:auto;object-fit:contain;image-rendering:pixelated;pointer-events:none}
  .koto-orchard .ko-tag{display:flex;align-items:center;justify-content:center;gap:3px;padding:3px 5px;max-width:100%;box-sizing:border-box;background:#fff1cc;border:1px solid #8f8156;box-shadow:0 2px #a7966d;border-radius:4px;color:#414330;font:bold clamp(12px,2.8vw,15px)/1.2 system-ui,sans-serif;white-space:nowrap;pointer-events:none}
  .koto-orchard .ko-number{font:700 .85em/1 ui-monospace,monospace;border-right:1px solid #ac9c72;padding-right:3px}
  .koto-orchard .ko-plot[data-state="growing"] .ko-tag{background:#dce5b7;color:#465c40}
  .koto-orchard .ko-plot[data-state="ripe"] .ko-tag{background:#ffe082;color:#573f21;border-color:#926335}
  .koto-orchard .ko-gain{position:absolute;top:8%;left:50%;transform:translateX(-50%);color:#654324;background:#ffeaa8;border-radius:5px;font:bold 14px/1.2 ui-monospace,monospace;padding:2px 5px;pointer-events:none}
  .koto-orchard .ko-gain[hidden]{display:none}
  .koto-orchard .ko-status{margin:0;padding:5px 8px;text-align:center;background:#dbc38e;color:#473c28;font:700 clamp(12px,3vw,15px)/1.45 system-ui,sans-serif;min-height:1.45em}
  @media(prefers-reduced-motion:reduce){.koto-orchard .ko-plot:active .ko-tag{transform:none}}
  `;
  const hud = element('div', 'ko-hud', root);
  const timer = element('span', 'ko-badge', hud);
  const tally = element('span', 'ko-badge', hud);
  timer.setAttribute('role', 'timer');
  const area = element('div', 'ko-area', root);
  const background = element('canvas', 'ko-land', area);
  background.setAttribute('aria-hidden', 'true');
  const gardens = element('div', 'ko-gardens', area);
  const status = element('p', 'ko-status', root);
  status.dir = timer.dir = tally.dir = 'auto';
  status.setAttribute('aria-live', 'polite');
  status.textContent = tr("空いた庭をタップして、種を植えよう", "Tap an empty plot to plant a seed.", "轻点空地，种下一颗种子。");
  tally.textContent = tr("0 点", "0 pts", "0分");
  const instant = () => performance.now();
  let start = null;
  let pausedAt = null;
  let pausedMs = 0;
  let score = 0;
  let harvested = 0;
  let perfect = 0;
  let active = true;
  let frame = 0;
  let renderedAt = -Infinity;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const activeTime = () => start === null ? 0 : Math.max(0, (pausedAt ?? instant()) - start - pausedMs);
  const plots = Array.from({ length: 7 }, (_, index) => {
    const button = element('button', 'ko-plot', gardens);
    button.type = 'button';
    const firstColumn = index < 3 ? 2 + 2 * index : 1 + 2 * (index - 3);
    button.style.gridColumn = firstColumn + ' / span 2';
    button.style.gridRow = index < 3 ? '1' : '2';
    const canvas = element('canvas', 'ko-art', button);
    canvas.width = 76;
    canvas.height = 62;
    canvas.setAttribute('aria-hidden', 'true');
    const tag = element('span', 'ko-tag', button);
    element('span', 'ko-number', tag).textContent = gameNumbers(api.lang, String(index + 1));
    const label = element('span', '', tag);
    const gain = element('span', 'ko-gain', button);
    gain.setAttribute('aria-hidden', 'true');
    gain.hidden = true;
    button.addEventListener('click', () => act(index));
    return { button, label, gain, g: canvas.getContext('2d'), plant: null, wilted: false, gainUntil: 0 };
  });
  const observer = new ResizeObserver(() => landscape(background));
  observer.observe(area);
  landscape(background);

  function render(t) {
    const remaining = Math.ceil(Math.max(0, roundMs - t) / 1000);
    const clockText = tr.withValues('fruitRemaining', [remaining], `残り ${remaining}年`, `${remaining} ${remaining === 1 ? 'year' : 'years'} left`, `剩余${remaining}年`,
      `${remaining} साल शेष`,
      remaining === 1 ? "Queda 1 año" : `Quedan ${remaining} años`,
      `السنوات المتبقية: ${remaining}`);
    if (timer.textContent !== clockText) timer.textContent = clockText;
    for (const [i, plot] of plots.entries()) {
      const plant = plot.plant;
      const ripe = plant && t - plant.planted >= fruits[plant.kind].growMs;
      const state = plant ? (ripe ? 'ripe' : 'growing') : (plot.wilted ? 'wilted' : 'empty');
      if (plot.button.dataset.state !== state) {
        plot.button.dataset.state = state;
        const name = ripe ? tr(...fruits[plant.kind].name) : '';
        const labels = {
          ripe: [tr(name + '収穫', 'Pick', '采' + name), tr.withValues('pickFruit', [name], name + 'を収穫', 'Pick the ' + name, '收获' + name, name + ' तोड़ें', 'Cosechar ' + name, 'اقطف ' + name)],
          growing: [tr('成長中', 'Growing', '生长中'), tr('成長中', 'Growing', '正在生长')],
          empty: [tr('植える', 'Plant', '播种'), tr('種を植える', 'Plant a seed', '播种')],
          wilted: [tr('再植え', 'Replant', '重种'), tr('植え直す', 'Plant again', '重新播种')]
        };
        const [short, long] = labels[state];
        plot.label.textContent = short;
        plot.button.setAttribute('aria-label', tr.withValues('plot', [i+1, long], `${i+1}番の庭、${long}`, `Plot ${i+1}: ${long}`, `第${i+1}块地，${long}`,
      `क्यारी ${i+1}। ${long}`,
      `Parcela ${i+1}: ${long}`,
      `القطعة ${i+1}: ${long}`));
      }
      plot.gain.hidden = t >= plot.gainUntil;
      drawPlot(plot.g, plot, t, reduceMotion.matches);
    }
  }

  function advance(t) {
    if (t >= roundMs) {
      active = false;
      cancelAnimationFrame(frame);
      timer.textContent = tr("残り 0年", "0 years left", "剩余0年");
      api.end(gameResult(api.lang, score, 'fruitResult', [harvested, perfect], `60年の収穫 ${harvested}回　うち満点 ${perfect}回`, `Over 60 years, you harvested ${counted(harvested, 'time')}. You timed ${perfect} perfectly.`, `60年间收获${harvested}次，其中${perfect}次恰逢成熟。`,
      `60 साल में आपने ${harvested} बार फल तोड़े। इनमें से ${perfect} बार आपने बिल्कुल सही समय चुना।`,
      `En 60 años hiciste ${counted(harvested, "cosecha")}. En ${perfect} acertaste de lleno con el momento.`,
      `خلال ستين سنة بلغ عدد مرات القطف ${harvested}، منها ${perfect} في لحظة النضج بالضبط.`));
      return false;
    }
    for (const plot of plots) {
      if (plot.plant && t - plot.plant.planted >= fruits[plot.plant.kind].growMs + harvestWindowMs) {
        plot.plant = null;
        plot.wilted = true;
      }
    }
    return true;
  }

  function act(i) {
    if (!active || pausedAt !== null || document.hidden) return;
    if (start === null) {
      start = instant();
      frame = requestAnimationFrame(tick);
      status.textContent = tr("60年の果樹園、スタート！", "Your orchard’s 60 years start now!", "果园的60年开始了！");
    }
    const t = activeTime();
    if (!advance(t)) return;
    const plot = plots[i];
    if (!plot.plant) {
      plot.plant = { kind: Math.floor(Math.random() * fruits.length), planted: t };
      plot.wilted = false;
      api.tone?.(260 + i * 12, .045);
    } else {
      const type = fruits[plot.plant.kind];
      const late = t - plot.plant.planted - type.growMs;
      if (late < 0) return;
      const points = Math.max(1, 100 - Math.ceil(Math.max(0, late - 120) * 99 / (harvestWindowMs - 120)));
      score += points;
      harvested++;
      if (points === 100) perfect++;
      plot.plant = null;
      plot.gain.textContent = gameNumbers(api.lang, '+' + points);
      plot.gainUntil = t + 600;
      tally.textContent = gameNumbers(api.lang, score + tr(" 点", " pts", "分"));
      const fruitName = tr(...type.name);
      status.textContent = tr.withValues(points === 100 ? 'pickedPerfect' : 'picked', [fruitName, points], `${type.name[0]}を収穫！　${points === 100 ? 'ぴったり！ ' : ''}+${points}点`, `Picked a ${type.name[1]}! ${points === 100 ? 'Perfect! ' : ''}+${points} pts`, `收获${type.name[2]}！${points === 100 ? '时机刚好！' : ''}+${points}分`,
      `${fruitName} तोड़ा! ${points === 100 ? "एकदम सही समय! " : ""}+${points} अंक`,
      `¡Cosecha de ${fruitName}! ${points === 100 ? "¡Justo a tiempo! " : ""}+${points} pts`,
      `قطفت ${fruitName}! ${points === 100 ? "في لحظة النضج! " : ""}+${points} نقطة`);
      api.tone?.(points >= 80 ? 700 : 520, .11);
    }
    render(t);
  }

  function tick() {
    if (!active || pausedAt !== null) return;
    const t = activeTime();
    if (!advance(t)) return;
    if (t - renderedAt >= 1000 / 30) {
      renderedAt = t;
      render(t);
    }
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    if (!active || start === null || pausedAt !== null) return;
    pausedAt = instant();
    cancelAnimationFrame(frame);
    timer.textContent = tr("一時停止中", "Paused", "已暂停");
  }

  function resume() {
    if (!active || pausedAt === null || document.hidden) return;
    pausedMs += instant() - pausedAt;
    pausedAt = null;
    renderedAt = -Infinity;
    tick();
  }

  function visibility() {
    if (document.hidden) pause();
    else resume();
  }

  function key(e) {
    if (!/^[1-7]$/.test(e.key) || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    e.preventDefault();
    act(Number(e.key) - 1);
  }

  window.addEventListener('keydown', key);
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', resume);
  document.addEventListener('visibilitychange', visibility);
  render(0);

  return () => {
    active = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('keydown', key);
    window.removeEventListener('pagehide', pause);
    window.removeEventListener('pageshow', resume);
    document.removeEventListener('visibilitychange', visibility);
    root.remove();
  };
}
