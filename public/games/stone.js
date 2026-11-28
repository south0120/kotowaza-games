import { actionText } from '../intl/rounds.js';
import { gameText, gameResult, counted } from '../intl/play-a.js';

const daysPerYear = 365;
const targetDays = 3 * daysPerYear;
const targetMs = 20_000;
const sitDurationMs = 800;
const fadeStartDays = daysPerYear + 150;
const fadeEndDays = 2 * daysPerYear;

function formatDays(days, language) {
  const years = Math.floor(days / daysPerYear), remainder = days % daysPerYear;
  return gameText(language).withValues('days', [years, remainder], `${years}年 ${remainder}日`, `${years}y ${remainder}d`, `${years}年${remainder}天`,
    `${years} साल ${remainder} दिन`, `${years} ${years === 1 ? "año" : "años"} ${remainder} ${remainder === 1 ? "día" : "días"}`, `سنوات: ${years} · أيام: ${remainder}`);
}

const seasons = [
  {
    sky: '#9fccd6',
    haze: '#d6dfbe',
    mount: '#94acaf',
    front: '#6f9692',
    water: '#8ab7b3',
    leaf: '#e8aac0',
    light: '#f4c8cf',
    ground: '#849875',
    moss: '#98ac70',
    sun: '#ffdfac',
    name: '春'
  },
  {
    sky: '#85bfd1',
    haze: '#d6e0bd',
    mount: '#87abaf',
    front: '#588e92',
    water: '#78aaa9',
    leaf: '#51806b',
    light: '#77a880',
    ground: '#678c66',
    moss: '#839c60',
    sun: '#ffe4a0',
    name: '夏'
  },
  {
    sky: '#e6ac94',
    haze: '#f0d1a6',
    mount: '#b49d98',
    front: '#8e827d',
    water: '#91a6a0',
    leaf: '#b16d48',
    light: '#df9c5f',
    ground: '#8b8060',
    moss: '#a5a16a',
    sun: '#ffe3a4',
    name: '秋'
  },
  {
    sky: '#a5b4cd',
    haze: '#d9d9e2',
    mount: '#959eb7',
    front: '#79899c',
    water: '#91aab8',
    leaf: '#77928c',
    light: '#c7d2cb',
    ground: '#a2b0af',
    moss: '#c8d1c4',
    sun: '#f6e4c2',
    name: '冬'
  }
];

function pixels(g, c, x, y, w, h) {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
}

function shape(g, c, points) {
  g.fillStyle = c;
  g.beginPath();
  points.forEach(([x, y], i) => i ? g.lineTo(Math.round(x), Math.round(y)) : g.moveTo(Math.round(x), Math.round(y)));
  g.closePath();
  g.fill();
}

function bough(g, x, y, s, season) {
  g.save();
  g.translate(Math.round(x), Math.round(y));
  g.scale(s, s);
  const leaf = season.leaf,
    light = season.light;
  shape(g, '#505b51', [[-3, 15], [-3, -3], [-7, -7], [-13, -9], [-13, -11], [-6, -10], [0, -6], [1, -12], [4, -16], [6, -16], [4, -12], [3, -4], [10, -6], [14, -10], [15, -8], [12, -4], [2, 1], [2, 15]]);
  for (const [a, b, size] of [[-12, -11, 1], [-4, -17, 1.15], [8, -17, 1], [15, -11, .8], [6, -23, .83]]) {
    const ww = Math.round(10 * size);
    pixels(g, leaf, a - ww, b - 3, 2 * ww, 5);
    pixels(g, leaf, a - ww + 3, b - 5, 2 * ww - 5, 9);
    pixels(g, leaf, a - ww + 6, b - 6, 2 * ww - 9, 6);
    pixels(g, light, a - ww + 3, b - 4, ww, 2);
  }
  g.restore();
}

const monk = [
  '       oo       ',
  '      obbo      ',
  '      obbo      ',
  '    oooooooo    ',
  '   obbbbbbbbo   ',
  '   obppppppbo   ',
  '   oppdppdppo   ',
  '    oppnnppo    ',
  '     odppdo     ',
  '    osrwwrso    ',
  '   ossrwwrsso   ',
  '   osrswrsrso   ',
  '  ossprrsppsoo  ',
  '  osppwwwppsso  ',
  ' ossrrrrrrrrsso ',
  'osssrrrssrrrssso',
  ' ossoooooooosso ',
  '  oooooooooooo  '
];

const standingMonk = [
  ...monk.slice(0, 9),
  '     orwwro     ',
  '    osrwwrso    ',
  '    osrwrssp    ',
  '    osrsrsop    ',
  '    opswrso     ',
  '     ossrso     ',
  '    ossrrrso    ',
  '    osrsrrso    ',
  '    ossrrrso    ',
  '     oooooo     ',
  '     onnono     ',
  '     opoppo     ',
  '    ooopoooo    '
];
const kneelingMonk = [
  ...monk.slice(0, 10),
  '   ossrwwrsoo   ',
  '   ossrwwrsso   ',
  '   opsrrrsppo   ',
  '    owwwwwso    ',
  '   osrrrrrsso   ',
  '  osrrsssrrrso  ',
  ' osrrrsooorrrso ',
  ' ooppoo  oooopo ',
  ' ooooo    ooooo '
];
const colors = {
    o: '#343e3c',
    b: '#51443f',
    p: '#e9bb8b',
    d: '#765952',
    n: '#ce8b68',
    s: '#547d80',
    r: '#779394',
    w: '#d9c9ac'
};

function drawMonk(g, progress) {
  // Approach the rock, step up and then fold the legs under the robe.
  const step = Math.min(1, progress / .7);
  const eased = step * step * (3 - 2 * step);
  const x = Math.round(-46 * (1 - eased));
  const y = Math.round(4 - 18 * eased - 9 * Math.sin(Math.PI * step));
  const pose = progress < .7 ? standingMonk : progress < 1 ? kneelingMonk : monk;
  pose.forEach((row, j) => Array.from(row).forEach((token, i) => {
    if (colors[token]) pixels(g, colors[token], x + i - 8, y + j - pose.length, 1, 1);
  }));
}

function paint(g, w, h, elapsedMs, sitProgress, t) {
  const phase = Math.floor(elapsedMs * 12 / targetMs) % 4,
    c = seasons[phase];
  const horizon = Math.floor(h * .51),
    stoneY = Math.floor(h * .85),
    center = Math.round(w * .52);
  pixels(g, c.sky, 0, 0, w, h);
  pixels(g, c.haze, 0, horizon - 20, w, 27);
  const sunX = 202 + Math.floor(Math.sin(t * .04) * 5),
    sunY = Math.round(horizon * .53);
  pixels(g, c.sun, sunX - 9, sunY - 6, 18, 12);
  pixels(g, c.sun, sunX - 6, sunY - 9, 12, 18);
  for (let i = 0; i < 4; i++) {
    const x = ((i * 78 + t * .85) % (w + 42)) - 25,
      y = Math.round(h * .20) + (i % 3) * 7;
    pixels(g, '#f1e6cf', x, y, 18, 2);
    pixels(g, '#f1e6cf', x + 6, y - 2, 15, 3);
    pixels(g, '#f1e6cf', x + 11, y - 3, 6, 2);
  }
  const summitX = 108,
    summit = horizon - Math.min(50, h * .29);
  shape(g, c.mount, [[0, horizon], [0, horizon - 7], [21, horizon - 5], [40, horizon - 14], [67, horizon - 19], [87, summit + 18], [summitX, summit], [120, summit], [134, summit + 16], [153, horizon - 18], [177, horizon - 11], [208, horizon - 3], [w, horizon - 7], [w, horizon]]);
  shape(g, '#e6e4d5', [[87, summit + 18], [summitX, summit], [120, summit], [136, summit + 19], [128, summit + 16], [125, summit + 18], [119, summit + 11], [115, summit + 14], [109, summit + 8], [105, summit + 12], [101, summit + 11], [96, summit + 16]]);
  shape(g, c.front, [[0, horizon - 12], [19, horizon - 18], [38, horizon - 15], [60, horizon - 6], [81, horizon - 8], [106, horizon], [164, horizon - 6], [185, horizon - 15], [204, horizon - 19], [228, horizon - 18], [249, horizon - 24], [w, horizon - 20], [w, horizon + 6], [0, horizon + 6]]);
  pixels(g, c.water, 0, horizon + 4, w, h - horizon);
  for (let i = 0; i < 34; i++) {
    const x = (i * 47 + Math.round(Math.sin(t * .65 + i) * 3)) % w,
      y = horizon + 7 + (i * 13) % Math.max(1, stoneY - horizon - 5);
    pixels(g, i % 4 ? '#b3c6ba' : '#6f9d9f', x, y, 3 + i % 9, 1);
  }
  const gateX = 209,
    gateY = horizon + 7;
  for (const dx of [0, 13]) pixels(g, '#ac6251', gateX + dx, gateY - 18, 2, 21);
  pixels(g, '#ab604e', gateX - 4, gateY - 19, 23, 3);
  pixels(g, '#595a52', gateX - 5, gateY - 20, 25, 2);
  pixels(g, '#ab604e', gateX - 2, gateY - 13, 20, 2);
  shape(g, c.ground, [[0, stoneY - 7], [28, stoneY - 13], [56, stoneY - 7], [84, stoneY + 1], [126, stoneY - 2], [165, stoneY + 3], [196, stoneY - 1], [229, stoneY + 1], [w, stoneY - 6], [w, h], [0, h]]);
  shape(g, c.moss, [[0, stoneY - 7], [28, stoneY - 13], [56, stoneY - 7], [80, stoneY], [61, stoneY - 4], [28, stoneY - 10], [0, stoneY - 4]]);
  bough(g, 23, stoneY - 22, 1.13, c);
  bough(g, -3, stoneY - 27, .85, c);
  bough(g, 264, stoneY - 22, .86, c);
  const rockW = Math.max(1, Math.min(2, (stoneY - horizon) / 44));
  g.save();
  g.translate(center, stoneY);
  g.scale(rockW, rockW);
  shape(g, '#505e5d', [[-32, 3], [-30, -7], [-23, -13], [-12, -16], [12, -16], [26, -11], [32, -4], [33, 3], [22, 7], [-24, 7]]);
  shape(g, '#83908a', [[-29, -6], [-23, -12], [-10, -15], [11, -15], [25, -10], [11, -9], [-2, -5], [-16, -4]]);
  shape(g, '#70807a', [[-3, -5], [11, -9], [25, -10], [30, -4], [24, 0], [7, 1], [-6, 4], [-16, 2]]);
  pixels(g, c.moss, -22, -12, 11, 2);
  pixels(g, c.moss, 7, -14, 8, 2);
  drawMonk(g, sitProgress);
  g.restore();
  for (let i = 0; i < 19; i++) {
    const x = i * 49 % w,
      yy = stoneY + 9 + (i * 19) % Math.max(1, h - stoneY - 8);
    pixels(g, i % 4 ? c.moss : '#c6be99', x, yy, 3 + i % 6, 1);
  }
  for (let i = 0; i < 6; i++) {
    const x = (i * 43 + t * (phase === 3 ? 1.1 : 2)) % (w + 3);
    const y = (i * 37 + t * (phase === 3 ? 3 : 2.1)) % Math.max(1, stoneY - 9);
    if (phase !== 1) pixels(g, phase === 3 ? '#f6f4e8' : phase === 2 ? '#d49968' : '#f3c0cf', x + Math.sin(i + t * .5) * 4, y, 2, phase === 3 ? 2 : 1);
    else if (i < 2) {
      pixels(g, '#687e72', x, y + 15, 3, 1);
      pixels(g, '#687e72', x + 3, y + 14, 2, 1);
    }
  }
}

export function mount(stage, api) {
  const tr = gameText(api.lang);
  function el(tag, css, parent) {
    const n = document.createElement(tag);
    n.style.cssText = css;
    parent.append(n);
    return n;
  }
  const root = el('div', 'position:relative;width:100%;height:100%;min-height:220px;display:flex;flex-direction:column;overflow:hidden;background:#394e4e;color:#fff4da;font-family:system-ui,sans-serif;user-select:none;touch-action:manipulation', stage);
  const view = el('div', 'position:relative;flex:1;min-height:0', root);
  const canvas = el('canvas', 'width:100%;height:100%;image-rendering:pixelated;display:block', view);
  canvas.setAttribute('aria-hidden', 'true');
  const readout = el('div', 'position:absolute;top:10px;left:50%;transform:translateX(-50%);min-width:8.2em;box-sizing:border-box;white-space:nowrap;text-align:center;padding:6px 12px;background:#344246f0;border:1px solid #a1aea4;border-radius:4px;color:#ffedc6;font:bold clamp(19px,5vw,25px)/1.25 system-ui,sans-serif;font-variant-numeric:tabular-nums', view);
  readout.setAttribute('role', 'timer');
  readout.setAttribute('aria-live', 'off');
  const panel = el('div', 'padding:7px 12px 9px;background:#364d4f;display:flex;align-items:center;gap:8px;justify-content:space-between', root);
  const caption = el('div', 'color:#fff3d2;font:bold 12px/1.55 system-ui,sans-serif', panel);
  caption.textContent = tr.withValues('stoneGoal', [], '目標　3年＝20秒', 'Goal: 3 years = 20 s', '目标：3年＝20秒', 'लक्ष्य: 3 साल = 20 सेकंड', 'Meta: 3 años en 20 s', 'الهدف: ثلاث سنوات في 20 ثانية');
  const button = el('button', 'background:#f5d9a8;border:1px solid #f8e9c6;border-bottom:3px solid #be9b71;border-radius:6px;min-height:44px;min-width:110px;padding:5px 16px;color:#384645;font:bold 15px/1.3 system-ui,sans-serif;cursor:pointer', panel);
  readout.dir = caption.dir = button.dir = 'auto';
  button.type = 'button';
  button.textContent = tr("スタート", "Start", "开始");
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const g = canvas.getContext('2d');
  let sitStartedAt = null,
    seatedAt = null,
    active = true,
    frame = 0;

  function resize() {
    const b = view.getBoundingClientRect();
    canvas.width = 276;
    canvas.height = b.width ? Math.max(82, Math.round(276 * b.height / b.width)) : 152;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(view);
  resize();

  function act() {
    if (!active) return;
    const now = performance.now();
    if (sitStartedAt === null) {
      sitStartedAt = now;
      button.disabled = true;
      button.textContent = tr.withValues('sitting', [], '座っています…', 'Sitting down…', '正在坐下…', 'बैठ रहे हैं…', 'Tomando asiento…', 'يجلس الآن…');
      api.tone?.(330, .13);
      return;
    }
    if (seatedAt === null) return;
    active = false;
    cancelAnimationFrame(frame);
    button.disabled = true;
    button.textContent = tr("記録しました", "Recorded", "已记录");
    const elapsedMs = now - seatedAt;
    const actual = Math.round(elapsedMs / 10);
    const wholeDays = Math.floor(elapsedMs * targetDays / targetMs);
    const diff = actual - targetMs / 10,
      sign = diff < 0 ? '−' : '+';
    const seconds = (Math.abs(diff) / 100).toFixed(2),
      days = (Math.abs(diff) * 10 * targetDays / targetMs).toFixed(1);
    api.tone?.(Math.abs(diff) < 50 ? 660 : 350, .22);
    const elapsedSeconds = (actual / 100).toFixed(2);
    const timing = diff === 0 ? 'Exactly on time!' : `${seconds}s (${days} ${Number(days) === 1 ? 'day' : 'days'}) ${diff < 0 ? 'early' : 'late'}.`;
    const timingZh = diff === 0 ? '分毫不差！' : `${diff < 0 ? '提前' : '超出'}${seconds}秒（${days}天）。`;
    const timingHi = diff === 0 ? 'बिलकुल समय पर!' : `लक्ष्य से ${seconds} सेकंड (${days} दिन) ${diff < 0 ? 'पहले' : 'बाद'}।`;
    const timingEs = diff === 0 ? '¡Justo a tiempo!' : `Te levantaste ${seconds} s (${days} ${Number(days) === 1 ? 'día' : 'días'}) ${diff < 0 ? 'antes' : 'después'} del objetivo.`;
    const timingAr = diff === 0 ? 'في الموعد بالضبط!' : `قمت ${diff < 0 ? 'قبل الموعد' : 'بعد الموعد'} بمقدار ${seconds} ث (ما يعادل ${days} يوم).`;
    api.end(gameResult(api.lang, Math.abs(diff), 'stoneResult', locale => [
      wholeDays, elapsedSeconds, diff === 0 ? actionText(locale, 'stoneExact') :
        actionText(locale, diff < 0 ? 'stoneEarly' : 'stoneLate', seconds, days),
    ],
      `記録 ${formatDays(wholeDays, 'ja')}（${wholeDays}日・${elapsedSeconds}秒）　目標との差 ${sign}${seconds}秒（${sign}${days}日）`,
      `You sat for ${formatDays(wholeDays, 'en')} (${counted(wholeDays, 'day')}, ${elapsedSeconds}s). ${timing}`,
      `坐了${formatDays(wholeDays, 'zh')}（共${wholeDays}天，用时${elapsedSeconds}秒）。${timingZh}`,
      `आप ${wholeDays} दिन बैठे रहे (${elapsedSeconds} सेकंड)। ${timingHi}`,
      `Pasaste ${counted(wholeDays, "día")} en la piedra (${elapsedSeconds} s). ${timingEs}`,
      `عدد الأيام على الصخرة: ${wholeDays}، أي ${elapsedSeconds} ثانية. ${timingAr}`));
  }

  function key(e) {
    if (!['Space', 'Enter'].includes(e.code) || e.altKey || e.ctrlKey || e.metaKey || !active) return;
    if (e.target instanceof Element && !root.contains(e.target) && e.target.closest('button, a, input, textarea, select')) return;
    e.preventDefault();
    if (!e.repeat) act();
  }

  function tick() {
    if (!active) return;
    const now = performance.now();
    const reducedMotion = motionPreference.matches;
    const sitProgress = sitStartedAt === null ? 0 :
      reducedMotion ? 1 : Math.min(1, (now - sitStartedAt) / sitDurationMs);
    if (seatedAt === null && sitProgress === 1) {
      seatedAt = now;
      button.disabled = false;
      button.textContent = tr("立ち上がる", "Stand up", "站起来");
    }
    const elapsedMs = seatedAt === null ? 0 : now - seatedAt;
    const elapsedDays = elapsedMs * targetDays / targetMs;
    if (elapsedDays < fadeEndDays) {
      const days = Math.floor(elapsedDays);
      const text = formatDays(days, api.lang);
      if (readout.textContent !== text) readout.textContent = text;
      readout.style.opacity = String(Math.min(1, (fadeEndDays - elapsedDays) / (fadeEndDays - fadeStartDays)));
    } else if (!readout.hidden) {
      readout.hidden = true;
      readout.style.opacity = '0';
      readout.textContent = '';
      readout.setAttribute('aria-hidden', 'true');
    }
    paint(g, canvas.width, canvas.height, elapsedMs, sitProgress, reducedMotion ? 0 : now / 1000);
    frame = requestAnimationFrame(tick);
  }
  function tapScene() {
    if (seatedAt !== null) act();
  }
  button.addEventListener('click', act);
  canvas.addEventListener('pointerdown', tapScene);
  window.addEventListener('keydown', key);
  tick();
  return () => {
    active = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    button.removeEventListener('click', act);
    canvas.removeEventListener('pointerdown', tapScene);
    window.removeEventListener('keydown', key);
    root.remove();
  };
}
