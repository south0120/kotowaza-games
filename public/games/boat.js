import { actionText } from '../intl/rounds.js';
import { isRtl } from '../intl/direction.js';
import { gameNumbers, gameText, gameResult } from '../intl/play-a.js';

// Each reach of the river has a sheltered branch and a faster, more lucrative one.
const LEG_TIME = 9.6;
const FORK_TIME = 2.7;
const END_SCENE = 3.2;
const reachData = [
  { name: ["朝市の渡し", "Market Ferry", "早市渡口"], calm: ["魚市場", "Fish Market", "鱼市"], rapid: ["宝の早瀬", "Gold Rapids", "藏宝急流"], fastSide: 1, times: [4.35, 6.45, 8.40], cue: ["積荷", "cargo", "货箱"], success: ["積荷を拾った", "Cargo secured", "捞到了货箱"], water: '#468e9a', foam: '#8ad5cd', bank: '#a5c485', sky: '#8bc5d1' },
  { name: ["岩鳴り峡", "Echo Gorge", "回声峡"], calm: ["青い入江", "Blue Inlet", "蓝湾"], rapid: ["双子岩", "Twin Rocks", "双子岩"], fastSide: 0, times: [4.20, 6.60, 8.25], cue: ["岩", "rock", "岩石"], success: ["岩をかわした", "Rock dodged", "避开了岩石"], water: '#477795', foam: '#92c4d5', bank: '#8ca490', sky: '#9bb7c4' },
  { name: ["紅葉の吊橋", "Maple Bridge", "红叶吊桥"], calm: ["橋のわき", "Bridge Bank", "桥边"], rapid: ["橋の真下", "Underpass", "桥下"], fastSide: 1, times: [4.55, 6.05, 8.45], cue: ["橋", "bridge", "桥"], success: ["橋をくぐった", "Bridge cleared", "穿过了桥洞"], water: '#4b8b90', foam: '#a4d3bd', bank: '#c19c77', sky: '#efb595' },
  { name: ["白雲の瀬", "Cloud Rapids", "白云浅滩"], calm: ["雲の水路", "Cloud Canal", "云间水道"], rapid: ["滝の近道", "Falls Shortcut", "瀑布捷径"], fastSide: 0, times: [4.15, 6.35, 8.35], cue: ["大波", "wave", "大浪"], success: ["波を越えた", "Wave cleared", "越过了大浪"], water: '#536c91', foam: '#c0cedb', bank: '#a39e9b', sky: '#baadca' },
];
const finish = LEG_TIME * reachData.length;
const within = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const ramp = n => { n = within(n, 0, 1); return n * n * (3 - 2 * n); };

function node(tag, css, text = '') {
  const element = document.createElement(tag);
  element.style.cssText = css;
  element.textContent = text;
  return element;
}

function makeView(stage, tr) {
  const root = node('div', 'width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;background:#213e50;color:#fff2c9;touch-action:none;user-select:none;font:700 13px/1.2 system-ui,sans-serif');
  const hud = node('div', 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;background:#20384c;border-bottom:2px solid #4e6873;min-height:30px;box-sizing:border-box;font-variant-numeric:tabular-nums');
  const title = node('strong', 'font-size:clamp(11px,3vw,14px);white-space:nowrap');
  const risk = node('span', 'font-size:11px;color:#f6c098;white-space:nowrap');
  const points = node('b', 'font-size:clamp(12px,3.3vw,16px);white-space:nowrap', tr("0 点", "0 pts", "0分"));
  hud.append(title, risk, points);

  const scene = node('div', 'position:relative;flex:1;min-height:0');
  const canvas = node('canvas', 'display:block;width:100%;height:100%;image-rendering:pixelated');
  canvas.setAttribute('aria-label', tr("船とその手前の白い線。流れてくる目標が線に重なる瞬間に漕ぎます", "Row when the target reaches the white line in front of the boat.", "目标漂到船前的白线时划桨。"));
  const banner = node('output', 'position:absolute;left:50%;top:7px;transform:translateX(-50%);box-sizing:border-box;max-width:94%;width:max-content;white-space:normal;text-align:center;background:#24374de8;color:#fff3c5;border:1px solid #b9bd96;border-radius:4px;padding:4px 9px;font:800 clamp(11px,3.3vw,15px)/1.25 system-ui;pointer-events:none');
  banner.setAttribute('aria-live', 'polite');
  scene.append(canvas, banner);

  const deck = node('div', 'padding:4px 7px 7px;background:#253c4a;flex-shrink:0;min-height:61px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:3px');
  const hint = node('div', 'font-size:clamp(10px,2.8vw,12px);text-align:center;min-height:14px;color:#eae1c4');
  const padLine = node('div', 'display:flex;gap:6px');
  const buttonStyle = 'cursor:pointer;flex:1;min-width:0;min-height:46px;line-height:1.1;padding:3px 2px;border:2px solid #152b39;border-bottom-width:4px;border-radius:6px;font:800 clamp(12px,3.6vw,16px)/1.15 system-ui;color:#233748;touch-action:manipulation';
  const options = [0, 1].map(() => {
    const button = node('button', buttonStyle);
    button.type = 'button';
    padLine.append(button);
    return button;
  });
  const paddle = node('button', buttonStyle + ';background:#ffe49a;border-bottom-color:#b38d51', tr("漕ぐ", "Row", "划桨"));
  paddle.type = 'button';
  padLine.append(paddle);
  const progress = node('div', 'height:3px;background:#142b3b');
  const fill = node('div', 'height:100%;background:#d8b17a;transition:width .12s linear;width:0');
  progress.append(fill);
  deck.append(hint, padLine);
  root.append(hud, scene, progress, deck);
  for (const label of [title, risk, points, hint, banner, paddle]) label.dir = 'auto';
  stage.append(root);
  return { root, title, risk, points, scene, canvas, banner, deck, hint, options, paddle, fill };
}

export function mount(stage, api) {
  const tr = gameText(api.lang);
  const reaches = reachData.map(reach => ({
    ...reach, name: tr(...reach.name), calm: tr(...reach.calm), rapid: tr(...reach.rapid),
    cue: tr(...reach.cue), success: tr(...reach.success),
  }));
  const view = makeView(stage, tr), controller = new AbortController(), signal = controller.signal;
  const ctx = view.canvas.getContext('2d');
  const state = { leg: 0, side: null, locked: false, hard: false, drift: 1, score: 0, next: 0, hits: 0, localHits: 0, bold: 0, perfects: 0, rescued: 0, t: 0, flash: null, feedback: '', until: 0, cameraSide: 0, ending: false, mountain: false, duckSince: null, lift: false };
  let done = false, raf = 0, previous = 0;
  const started = performance.now();
  let hiddenAt = document.hidden ? started : null, hiddenDuration = 0;

  function setRisk(value) {
    state.drift = within(value, 0, 6);
    view.risk.textContent = tr("山寄り ", "Drift ", "偏航 ") + '▰'.repeat(state.drift) + '▱'.repeat(6 - state.drift);
    view.risk.setAttribute('aria-label', tr("山へそれる危険 ", "Risk of drifting into the mountain: ", "偏向山边的风险 ") + gameNumbers(api.lang, state.drift + '/6'));
    view.risk.style.color = state.drift >= 4 ? '#ffb294' : '#dbc997';
  }
  function award(points) {
    state.score += points;
    view.points.textContent = gameNumbers(api.lang, state.score + tr(" 点", " pts", "分"));
  }
  function message(text, duration) {
    state.feedback = text;
    state.until = state.t + duration;
    view.banner.textContent = gameNumbers(api.lang, text);
  }
  function forkButtons() {
    const reach = reaches[state.leg];
    for (let i = 0; i < 2; i++) {
      const hard = i === reach.fastSide, mark = i ? '▶' : '◀';
      const text = (i ? '' : mark + ' ') + (hard ? reach.rapid : reach.calm) + (i ? ' ' + mark : '');
      const button = view.options[i];
      if (isRtl(api.lang)) {
        const label = node('bdi', '', hard ? reach.rapid : reach.calm);
        const arrow = document.createTextNode(i ? ' ' + mark : mark + ' ');
        button.dir = 'ltr';
        button.replaceChildren(...(i ? [label, arrow] : [arrow, label]));
      } else {
        button.replaceChildren(document.createTextNode(text));
      }
      button.append(node('span', 'display:block;font-size:10px;line-height:1.2;font-weight:700', hard ? tr("急流・高得点", "Rapids · high score", "急流 · 高分") : tr("穏流・舵が安定", "Calm · safer", "缓流 · 更稳")));
      button.setAttribute('aria-pressed', String(state.side === i));
      button.style.background = state.side === i ? '#fff2bc' : hard ? '#ffc391' : '#a3dec9';
      button.style.borderColor = state.side === i ? '#fff3c9' : hard ? '#af7959' : '#4d9081';
      button.hidden = false;
    }
  }
  function startLeg(index) {
    state.leg = index; state.side = null; state.locked = false; state.hard = false;
    state.next = 0; state.localHits = 0; state.duckSince = null; state.lift = false; state.feedback = ''; state.until = 0; state.flash = null;
    view.title.textContent = gameNumbers(api.lang, (index + 1) + '/4　' + reaches[index].name);
    view.paddle.hidden = true;
    forkButtons();
    view.hint.textContent = tr("分かれ道！ 左右の行き先を選ぶ", "River fork! Choose left or right.", "岔口到了！选左边或右边。");
    view.banner.textContent = tr("「左だ！」「いや、右だ！」", "“Left!” “No, right!”", "“往左！”“不，往右！”");
  }
  function select(side) {
    if (state.side !== side) api.tone?.(side ? 520 : 390, .055);
    state.side = side;
    forkButtons();
    const reach = reaches[state.leg];
    const route = side === reach.fastSide ? reach.rapid : reach.calm;
    message(tr.withValues('heading', [route], `${route} へ舵を切る！`, `Heading for ${route}!`, `转向${route}！`,
      `${route} की ओर मुड़े!`,
      `¡Rumbo a ${route}!`,
      `نتجه إلى ${route}!`), .9);
  }
  function lock() {
    const reach = reaches[state.leg], auto = state.side === null;
    if (auto) {
      state.side = reach.fastSide;
      setRisk(state.drift + 1);
    }
    state.locked = true; state.hard = state.side === reach.fastSide;
    if (state.hard) state.bold++;
    else setRisk(state.drift - 1);
    for (const b of view.options) b.hidden = true;
    view.paddle.hidden = false;
    const bridge = state.leg === 2;
    view.paddle.textContent = bridge ? tr("長押しで伏せる", "Hold to duck", "按住俯身") : tr("ひと漕ぎ！", "Row!", "划桨！");
    view.hint.textContent = bridge ? tr("橋が来たら長押し。くぐったら離そう", "Hold before the bridge. Release once you’re through.", "桥快到了，按住俯身，过桥后松开。") : tr.withValues('rowCue', [reach.cue], `${reach.cue}の印が白線に重なったら漕ぐ`, `Row when the ${reach.cue} reaches the white line.`, `${reach.cue}标记与白线重合时划桨。`,
      `${reach.cue} का निशान सफ़ेद रेखा पर आए तो चप्पू चलाएँ।`,
      `Rema cuando la señal de ${reach.cue} llegue a la línea blanca.`,
      `جدّف عندما تلامس علامة ${reach.cue} الخط الأبيض.`);
    message(auto ? tr("船頭任せで急流へ！", "The crew chose the rapids!", "船夫把船驶进了急流！") : (state.hard ? tr.withValues('into', [reach.rapid], `${reach.rapid}に突入！`, `Into ${reach.rapid}!`, `冲进${reach.rapid}！`,
      `${reach.rapid} की ओर!`,
      `¡Entramos en ${reach.rapid}!`,
      `إلى ${reach.rapid}!`) : tr.withValues('entering', [reach.calm], `${reach.calm}へ進入！`, `Entering ${reach.calm}!`, `驶入${reach.calm}！`,
      `${reach.calm} पर पहुँच गए!`,
      `Entramos en ${reach.calm}.`,
      `وصلنا إلى ${reach.calm}!`)), .85);
  }
  function judge(grade) {
    const reach = reaches[state.leg];
    state.next++;
    let label = '';
    if (grade > 0) {
      const amount = state.hard ? (grade === 2 ? 200 : 125) : (grade === 2 ? 110 : 75);
      state.hits++; state.localHits++; if (grade === 2) state.perfects++;
      award(amount);
      label = (grade === 2 ? tr("ぴったり！", "Perfect!", "正好！") : reach.success + tr('！', '!', '！')) + ' +' + amount;
      api.tone?.(grade === 2 ? 720 : 510, .08);
    } else {
      setRisk(state.drift + (state.hard ? 2 : 1));
      label = state.leg === 2 ? tr("橋にひっかかった！", "Hit the bridge!", "撞到桥了！") : grade === -1 ? tr("早すぎた！ 船が山側へ…", "Too soon! Drifting inland…", "太早了！船偏向山边……") : tr("流された！ 船が山側へ…", "Swept toward the mountain!", "船被水流推向山边！");
      api.tone?.(170, .12);
    }
    state.flash = { time: state.t, hit: grade > 0, leg: state.leg };
    if (state.next === 3 && state.localHits === 3) {
      const bonus = state.hard ? 200 : 100;
      award(bonus); setRisk(state.drift - 1); state.rescued++;
      label = tr("三連続成功！ 航路ボーナス +", "Three in a row! Bonus +", "连续成功三次！航线奖励 +") + bonus;
    }
    message(label, state.next === 3 ? .95 : .76);
  }
  function stroke() {
    if (state.next >= 3) return;
    const reach = reaches[state.leg], local = state.t - state.leg * LEG_TIME;
    const delta = local - reach.times[state.next], ok = state.hard ? .29 : .52;
    if (delta < -.9) { message(tr("まだ先！ 白線でひと漕ぎ", "Wait for the white line!", "再等等，到白线再划！"), .42); return; }
    if (delta < -ok) { judge(-1); return; }
    const tight = state.hard ? .13 : .24;
    if (delta <= ok) judge(Math.abs(delta) <= tight ? 2 : 1);
  }
  function passBridge() {
    const lead = state.t - state.duckSince;
    const onTime = state.hard ? lead >= .41 && lead <= 1.18 : lead >= .31 && lead <= 1.44;
    judge(state.duckSince !== null && !state.lift && lead >= .12 ? (onTime ? 2 : 1) : 0);
    if (state.duckSince !== null) {
      state.lift = true;
      view.paddle.textContent = tr("くぐった！ 指を離す", "Clear! Release now", "过去了！可以松开了");
    }
  }
  function rise() {
    if (state.duckSince === null) return;
    advance(now());
    if (!done && !state.ending && state.leg === 2 && state.locked && !state.lift && state.next < 3) {
      const delta = state.t - (state.leg * LEG_TIME + reaches[2].times[state.next]);
      if (delta >= -.06 && state.t - state.duckSince >= .20) passBridge();
    }
    state.duckSince = null; state.lift = false;
    if (!done && !state.ending && state.leg === 2 && state.locked) view.paddle.textContent = tr("長押しで伏せる", "Hold to duck", "按住俯身");
  }
  function endScene() {
    state.ending = true;
    state.mountain = state.drift >= 4;
    view.title.textContent = state.mountain ? tr("終着　雲見山", "Mt. Kumomi", "终点 · 云见山") : tr("終着　灯籠港", "Lantern Port", "终点 · 灯笼港");
    view.banner.textContent = state.mountain ? tr("あれっ、ここは山のてっぺん！", "How did we reach the summit?!", "咦，怎么到了山顶！") : tr("全員の舵が合った！ 灯籠港へ", "All in sync! Lantern Port ahead", "合力掌舵，抵达灯笼港！");
    view.hint.textContent = state.mountain ? tr("船頭たちは頂上でひと休み", "The crew rests on the summit.", "船夫们在山顶休息。") : tr("町のみんなが船をお出迎え", "The town welcomes you home.", "全镇的人都来迎接你们。");
    view.options.forEach(b => { b.hidden = true; });
    view.paddle.hidden = true;
  }
  function advance(t) {
    if (done) return;
    state.t = t;
    while (!state.ending) {
      const local = t - state.leg * LEG_TIME, reach = reaches[state.leg];
      if (!state.locked && local >= FORK_TIME) lock();
      if (state.leg === 2) {
        while (state.locked && state.next < 3 && local >= reach.times[state.next] + .16) passBridge();
      } else {
        while (state.locked && state.next < 3 && local > reach.times[state.next] + (state.hard ? .29 : .52)) judge(0);
      }
      if (local < LEG_TIME) break;
      if (state.leg === reaches.length - 1) endScene();
      else startLeg(state.leg + 1);
    }
    if (t >= finish + END_SCENE) {
      done = true;
      api.end(gameResult(api.lang, state.score, 'boatResult', locale => [actionText(locale, state.mountain ? 'boatSummit' : 'boatPort'), state.hits, state.bold],
        `${state.mountain ? 'まさかの登頂！' : '灯籠港に到着！'}　成功 ${state.hits}/12 回・急流 ${state.bold}/4 区間`,
        `${state.mountain ? 'You reached the summit!' : 'Welcome to Lantern Port!'} You made ${state.hits} of 12 moves on time and took the rapids on ${state.bold} of 4 stretches.`,
        `${state.mountain ? '居然到山顶了！' : '到达灯笼港！'}操作成功${state.hits}/12次，选择急流${state.bold}/4段。`,
      `${state.mountain ? 'आप चोटी पर पहुँच गए!' : 'आप लालटेन बंदरगाह पहुँच गए!'} 12 में से ${state.hits} चालें सही समय पर चलीं। 4 में से ${state.bold} हिस्सों में आपने तेज़ धार ली।`,
      `${state.mountain ? '¡Llegaste a la cima!' : '¡Llegaste a Puerto Farol!'} Acertaste ${state.hits} de 12 maniobras y tomaste los rápidos en ${state.bold} de 4 tramos.`,
      `${state.mountain ? 'وصلت إلى القمة!' : 'وصلت إلى ميناء الفوانيس!'} نفّذت ${state.hits} من أصل 12 حركة في وقتها، وسلكت التيار السريع في ${state.bold} من أصل 4 مقاطع.`));
    }
  }
  function now() {
    return ((hiddenAt ?? performance.now()) - started - hiddenDuration) / 1000;
  }
  function input(action) {
    advance(now());
    if (done || state.ending) return;
    if (!state.locked && action !== 'row') select(action);
    else if (state.locked && state.leg === 2 && state.next < 3) {
      if (state.duckSince === null) {
        state.duckSince = state.t;
        view.paddle.textContent = tr("伏せて通過中…", "Ducking…", "俯身通过中……");
        api.tone?.(285, .045);
      }
    } else if (state.locked) stroke();
  }
  let heldPointer = null, heldKey = null;
  function pressPointer(e, action) {
    if (e.button !== 0 || heldPointer !== null) return;
    e.preventDefault(); heldPointer = e.pointerId;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
    input(action);
  }
  function releasePointer(e) {
    if (e.pointerId !== heldPointer) return;
    heldPointer = null; rise();
  }
  function bind(button, action) {
    button.addEventListener('pointerdown', e => pressPointer(e, action), { signal });
    button.addEventListener('click', e => {
      if (e.detail !== 0) return;
      if (state.leg === 2 && state.duckSince !== null) rise();
      else input(action);
    }, { signal });
  }
  bind(view.options[0], 0); bind(view.options[1], 1); bind(view.paddle, 'row');
  view.canvas.addEventListener('pointerdown', e => {
    const bounds = view.canvas.getBoundingClientRect();
    pressPointer(e, e.clientX - bounds.left < bounds.width / 2 ? 0 : 1);
  }, { signal });
  window.addEventListener('pointerup', releasePointer, { signal });
  window.addEventListener('pointercancel', releasePointer, { signal });
  const keys = { ArrowLeft: 0, a: 0, A: 0, ArrowRight: 1, d: 1, D: 1, ' ': 'row', Enter: 'row' };
  window.addEventListener('keydown', e => {
    if (!Object.hasOwn(keys, e.key) || e.target.closest?.('input,textarea,select,a')) return;
    if (e.target.closest?.('button') && !view.root.contains(e.target)) return;
    e.preventDefault();
    if (!e.repeat) {
      input(keys[e.key]);
      if (state.leg === 2 && state.duckSince !== null && heldKey === null) heldKey = e.key;
    }
  }, { signal });
  window.addEventListener('keyup', e => {
    if (e.key === heldKey) { heldKey = null; rise(); }
  }, { signal });
  window.addEventListener('blur', () => { heldKey = null; heldPointer = null; rise(); }, { signal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && hiddenAt === null) hiddenAt = performance.now();
    if (!document.hidden && hiddenAt !== null) { hiddenDuration += performance.now() - hiddenAt; hiddenAt = null; }
  }, { signal });

  function frame() {
    const t = now(), dt = within(t - previous, 0, .12); previous = t;
    advance(t);
    if (done) return;
    const side = state.side === null ? Math.sin(t * 3) * .15 : (state.side ? 1 : -1);
    state.cameraSide += (side - state.cameraSide) * Math.min(1, dt * 5);
    if (!state.ending && state.until <= t) {
      const reach = reaches[state.leg];
      if (!state.locked) view.banner.textContent = state.side === null ? tr("「左だ！」「いや、右だ！」", "“Left!” “No, right!”", "“往左！”“不，往右！”") : tr("行き先はまだ変えられる", "You can still change course.", "还可以换航线");
      else if (state.next < 3) view.banner.textContent = (state.hard ? tr("急流", "Rapids", "急流") : tr("穏流", "Calm", "缓流")) + ' ・ ' + reach.cue + ' ' + gameNumbers(api.lang, (state.next + 1) + '/3');
      else view.banner.textContent = tr("次の景色へ…", "Downstream…", "驶向下一段……");
    }
    if (!state.ending && state.locked && state.next < 3) {
      const distance = Math.abs(t - state.leg * LEG_TIME - reaches[state.leg].times[state.next]);
      const ready = state.leg === 2 ? state.duckSince !== null : distance <= (state.hard ? .29 : .52);
      view.paddle.style.background = ready ? '#adedd3' : '#ffe49a';
    }
    view.fill.style.width = (Math.min(t / finish, 1) * 100).toFixed(1) + '%';
    render(view, ctx, state);
    raf = requestAnimationFrame(frame);
  }
  setRisk(state.drift); startLeg(0); frame();
  return () => { done = true; cancelAnimationFrame(raf); controller.abort(); view.root.remove(); };
}

function render(view, ctx, s) {
  const w = Math.max(176, Math.round(view.scene.clientWidth * .66)), h = Math.max(106, Math.round(view.scene.clientHeight * .66));
  if (view.canvas.width !== w || view.canvas.height !== h) { view.canvas.width = w; view.canvas.height = h; }
  const reach = reachData[s.leg], t = s.t, local = t - s.leg * LEG_TIME;
  const horizon = h * .33, waterHeight = h - horizon;
  const box = (x, y, width, height, color) => {
    ctx.fillStyle = color; ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(width), Math.ceil(height));
  };
  const poly = (points, color) => {
    ctx.fillStyle = color; ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(Math.round(x), Math.round(y)) : ctx.moveTo(Math.round(x), Math.round(y)));
    ctx.closePath(); ctx.fill();
  };
  const sky = ctx.createLinearGradient(0, 0, 0, horizon + 12);
  sky.addColorStop(0, reach.sky); sky.addColorStop(1, s.leg === 3 ? '#ffd9aa' : '#f6ddae');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  const sunX = w * (.76 - s.leg * .12), sunY = horizon * .47, sunR = Math.max(5, w * .036);
  for (let row = -sunR; row < sunR; row += 2) {
    const half = Math.sqrt(Math.max(0, sunR * sunR - row * row));
    box(sunX - half, sunY + row, half * 2, 2, '#ffeebb');
  }
  for (let i = 0; i < 5; i++) {
    const x = (32 + i * 86 - t * 1.5 + w) % (w + 32) - 14, y = (i % 3 * .16 + .12) * horizon;
    box(x, y, 18, 3, '#f6e7c7'); box(x + 4, y - 2, 8, 3, '#f6e7c7');
  }
  // Hazy ridges make the mistaken destination visible even from the first fork.
  const peak = w * (.82 - s.cameraSide * .025);
  for (let x = 0; x < w; x += 2) {
    const far = horizon * (.57 + .38 * Math.abs(Math.sin(x * .027 + s.leg)));
    box(x, far, 2, horizon - far + 5, '#aaadb1');
    const y = Math.min(horizon, horizon * .13 + Math.abs(x - peak) * .53);
    box(x, y, 2, horizon - y + 3, '#8c8e9b');
    if (y < horizon * .4 + 2 * Math.sin(x * .4)) box(x, y, 2, Math.min(4, horizon * .4 - y + 2), '#e7dec7');
    const near = horizon * (.71 + Math.abs(Math.sin(x * .021 + .6)) * .23);
    box(x, near, 2, horizon - near + 2, '#778f85');
  }

  function tree(x, y, size, autumn = false) {
    box(x - size * .10, y - size * .3, size * .19, size * .43, '#785b4f');
    const a = autumn ? '#a16e51' : '#4e7667', b = autumn ? '#dc9b65' : '#739677';
    for (const [dx, dy, k] of [[-.5, -.64, .85], [-.28, -.96, .64], [.14, -.72, .52]]) {
      box(x + dx * size, y + dy * size, k * size, k * size * .63, a);
      box(x + (dx + .06) * size, y + dy * size, k * size * .72, Math.max(1, size * .11), b);
    }
  }
  function houses(x, y, z, color) {
    box(x - 9 * z, y - 9 * z, 18 * z, 10 * z, '#ead0a1');
    poly([[x - 12 * z, y - 8 * z], [x - 7 * z, y - 15 * z], [x + 9 * z, y - 15 * z], [x + 13 * z, y - 8 * z]], color);
    box(x - 5 * z, y - 6 * z, 4 * z, 7 * z, '#816758');
    box(x + 2 * z, y - 6 * z, 5 * z, 4 * z, '#edb765');
  }
  function skiff(x, y, scale, angle, effort, onWater, duck = false) {
    ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.rotate(angle); ctx.scale(scale, scale);
    if (onWater) {
      for (let i = 0; i < 3; i++) {
        const a = (t * 9 + i * 4) % 13;
        box(-13 - a * .65, 7 + a * .45, 6, 2, '#a5d4c6');
        box(9 + a * .65, 7 + a * .45, 6, 2, '#a5d4c6');
      }
    }
    poly([[-2, -18], [3, -18], [14, -2], [12, 15], [8, 20], [-8, 20], [-12, 15], [-14, -2]], '#493d48');
    poly([[-1, -16], [2, -16], [11, 0], [9, 15], [-9, 15], [-11, 0]], '#c78460');
    poly([[0, -12], [8, 1], [7, 12], [-7, 12], [-8, 0]], '#99664e');
    for (let j = -2; j < 14; j += 4) box(-8, j, 16, 1, '#dda673');
    const people = [[0,-7,'#cc7457'],[-5,5,'#66a5a2'],[5,7,'#d3a24f']];
    for (const [px, seated, shirt] of people) {
      const py = seated + (duck ? 4 : 0);
      if (duck) {
        box(px-3,py-3,6,3,shirt); box(px-4,py-5,8,3,'#916c51'); box(px-3,py-6,6,2,'#efd08a');
        continue;
      }
      box(px - 3, py - 3 - effort, 6, 6, '#50404a');
      box(px - 2, py - 3 - effort, 4, 5, shirt);
      box(px - 2, py - 6 - effort, 4, 3, '#eab489');
      box(px - 4, py - 8 - effort, 8, 3, '#9b7155'); box(px - 2, py - 10 - effort, 4, 3, '#efd08a');
    }
    for (const side of [-1, 1]) {
      for (let j = 0; j < 12; j++) box(side * (7 + j) - (side < 0 ? 2 : 0), 2 + j * (.68 - effort * .16), j > 8 ? 3 : 1.6, j > 8 ? 2.5 : 1.5, '#f4ce8e');
    }
    ctx.restore();
  }

  if (s.ending) {
    const e = ramp((t - finish) / 2.4);
    if (s.mountain) {
      const slope = x => h * .94 - x / w * h * .56;
      for (let x = 0; x < w; x += 2) {
        const y = slope(x) + 2 * Math.sin(x * .1);
        box(x, y, 2, h - y, '#6c8d76'); box(x, y, 2, 3, '#ccd48d');
        if (x % 12 < 4) box(x, y + 10, 2, 3, '#547968');
      }
      for (let i = 1; i < 8; i++) { const x = i * w / 9; tree(x, slope(x) + h * .20 + i % 3 * 2, 13 + i % 2 * 5); }
      const summitX = w * .83, summitY = slope(summitX);
      box(summitX, summitY - 22, 2, 21, '#6d564f'); box(summitX + 2, summitY - 22, 12, 5, '#df7459'); box(summitX + 2, summitY - 17, 7, 2, '#df7459');
      const bx = w * (.18 + e * .58);
      skiff(bx, slope(bx) - 11, Math.min(1.45, w / 160), -.78, Math.sin(t * 7), false);
    } else {
      box(0, horizon, w, h - horizon, '#6a9fa3');
      for (let i = 0; i < 32; i++) box((i * 31 + t * 3) % w, horizon + i * 17 % waterHeight, 6 + i % 3 * 3, 1, '#9ac8ba');
      for (let i = 0; i < 6; i++) houses(w * (.08 + i * .165), horizon + 3 + (i % 2) * 3, w / 240, i % 2 ? '#94716a' : '#677984');
      box(w * .70, horizon + 10, w * .13, h * .45, '#976e54');
      for (let i = 0; i < 10; i++) box(w * .69, horizon + 10 + i * h * .047, w * .17, 2, '#d6ab78');
      for (const at of [.18,.72]) {
        const x = w * at, y = h * .49;
        box(x, y - 15, 2, 17, '#705c55'); box(x + 2, y - 15, 9, 3, '#c37753'); box(x + 6, y - 12, 2, 3, '#654e54');
        box(x + 3, y - 9, 8, 8, '#efa45f'); box(x + 5, y - 9, 3, 8, '#ffdb88');
      }
      skiff(w * (.42 + e * .2), h * (.82 - e * .24), Math.min(1.6, w / 155), .3 * (1 - e), 0, true);
    }
    return;
  }
  const side = s.cameraSide, fork = 1 - ramp((local - FORK_TIME) / 1.35);
  const center = d => w * (.5 + side * (.12 * (1 - d) + .07 * Math.sin(Math.PI * d)) + .035 * Math.sin(s.leg * 1.7 + d * 6) * (1 - d));
  const edge = d => w * (.09 + .53 * Math.pow(d, .83));
  for (let y = Math.floor(horizon); y < h; y += 2) {
    const d = within((y - horizon) / waterHeight, 0, 1), c = center(d), width = edge(d);
    box(0, y, w, 2, reach.bank);
    box(c - width - 3, y, 2 * width + 6, 2, '#d6c79a'); box(c - width, y, 2 * width, 2, reach.water);
    if (fork > .015 && d < .84) {
      const split = Math.sin(Math.PI * d / .84) * w * .117 * fork;
      box(c - split, y, split * 2, 2, '#d8cf9d');
      if (split > 4) box(c - split + 2, y, split * 2 - 4, 2, reach.bank);
    }
  }
  const speed = s.hard ? .19 : .135;
  for (let i = 0; i < 38; i++) {
    const d = ((i * .173 + t * speed) % 1), c = center(d), width = edge(d);
    const spread = Math.sin(i * 47.19) * .92;
    if (fork > .15 && d < .84 && Math.abs(spread * width) < Math.sin(Math.PI * d / .84) * w * .117 * fork) continue;
    const x = c + width * spread, y = horizon + waterHeight * d;
    box(x, y, 1 + d * (s.hard ? 8 : 5), 1 + d, i % 4 ? reach.foam : '#4d8083');
  }
  for (let i = 0; i < 15; i++) {
    const d = (i * .143 + t * speed * .58) % 1;
    const x = center(d) + (i % 2 ? -1 : 1) * (edge(d) + w * (.02 + i % 4 * .026));
    const y = horizon + d * waterHeight;
    if (x < -15 || x > w + 15) continue;
    if (s.leg === 0 && i % 4 === 0) houses(x, y, .3 + d * .8, '#95746a');
    else if (s.leg === 1 && i % 3) poly([[x - d * 6, y], [x - d * 3, y - 4 - d * 10], [x + 2, y - d * 5], [x + 4 + d * 5, y]], '#7f8b8c');
    else tree(x, y, 4 + d * 16, s.leg === 2);
  }
  if (fork > .27) {
    const d = .37, middle = center(d), width = w * .13;
    for (let i = 0; i < 2; i++) {
      const x = middle + (i ? width : -width), y = horizon + waterHeight * d;
      const rapid = i === reach.fastSide, chosen = s.side === i;
      box(x, y - 12, 2, 17, '#6b5d53');
      box(x - 7, y - 16, 16, 10, '#4b5357'); box(x - 6, y - 15, 14, 7, rapid ? '#e6a56d' : '#91c99c');
      const dir = i ? 1 : -1; poly([[x + dir * 4, y - 12], [x - dir, y - 15], [x - dir, y - 9]], '#344d52');
      if (chosen) box(x - 7, y - 19, 16, 2, '#fff0ad');
    }
  }
  const boatScale = Math.min(1.65, Math.max(.78, h / 143));
  const depth = Math.min(.66, (h - 41 * boatScale - 3 - horizon) / waterHeight);
  const targetY = horizon + waterHeight * depth;
  const road = d => center(d) + side * w * (.13 * d + fork * .07);
  const targetX = road(depth);
  if (s.locked && s.next < 3) {
    const delta = local - reach.times[s.next], window = s.hard ? .29 : .52;
    const bright = Math.abs(delta) <= window;
    const length = w * (s.hard ? .21 : .30);
    for (let x = targetX - length / 2; x < targetX + length / 2; x += 6) box(x, targetY, 4, bright ? 3 : 2, bright ? '#ffe8a1' : '#f8efc7');
    for (const dir of [-1,1]) {
      const x = targetX + dir * length * .5;
      poly([[x, targetY], [x + dir * 5, targetY - 3], [x + dir * 5, targetY + 4]], bright ? '#ffe8a1' : '#f8efc7');
    }
    // The distinctive obstacle and its golden float share the same arrival line.
    const prog = within(1 + delta / (s.hard ? 1.5 : 1.8), 0, 1.45);
    if (prog > .015) {
      const d = depth * Math.pow(prog, 1.5), x = road(d), y = horizon + d * waterHeight;
      const z = .33 + d * 1.13, wood = '#785b4d';
      if (s.leg === 0) {
        box(x - 9*z, y - 10*z, 18*z, 9*z, wood); box(x - 7*z, y - 8*z, 14*z, 6*z, s.hard ? '#e9ae61' : '#d6ac83');
        box(x - z, y - 10*z, 3*z, 8*z, '#f6cc80'); box(x - 10*z, y - 3*z, 20*z, 2*z, '#835c4d');
      } else if (s.leg === 1) {
        for (const dir of s.hard ? [-1,1] : [-1]) {
          const rx = x + dir * z * 12;
          poly([[rx - 7*z,y],[rx - 5*z,y - 7*z],[rx,y - 10*z],[rx + 7*z,y]], '#576e77');
          poly([[rx - 5*z,y - 7*z],[rx,y - 10*z],[rx + 2*z,y - 6*z]], '#b5baa7');
        }
      } else if (s.leg === 2) {
        const width = z * (s.hard ? 25 : 36);
        for (const dir of [-1,1]) box(x+dir*width-2*z,y-12*z,3*z,13*z,wood);
        box(x-width,y-12*z,width*2,3*z,'#ae7f5f');box(x-width,y-18*z,width*2,1*z,'#795f57');
        for(let j=-2;j<=2;j++)box(x+j*width/2,y-17*z,z,5*z,'#96745f');
      } else {
        for(let j=-3;j<=3;j++) {
          const crest=Math.abs(j)%2===0?6:3;
          box(x+j*5*z,y-crest*z,6*z,crest*z,'#81b4cb');box(x+j*5*z,y-crest*z,6*z,2*z,'#e1e4cd');
        }
      }
      poly([[x,y-4*z],[x+4*z,y],[x,y+4*z],[x-4*z,y]],'#674f51');
      poly([[x,y-3*z],[x+3*z,y],[x,y+3*z],[x-3*z,y]],'#ffe488');
    }
  }
  const fx = s.flash ? t - s.flash.time : 2, strength = Math.max(0, 1 - fx / .70);
  const kick = Math.sin(Math.PI * Math.min(1,fx/.65)) * strength;
  const miss = s.flash && !s.flash.hit ? strength : 0;
  const bx = road(depth) + (s.drift / 6) * w * .023 + miss * w * .065;
  const by = targetY + boatScale * 17 + Math.sin(t*3)*1.2 - (miss ? 0 : kick) * 11;
  const heel = side * .11 + (miss ? Math.sin(fx * 18) * .40 * miss : .035 * Math.sin(t*3));
  skiff(bx, by, boatScale, heel, strength ? 1 + kick * 1.7 : .4 * Math.sin(t*4), true, s.leg === 2 && s.duckSince !== null);
  if (strength > .01) {
    for (let i=0;i<8;i++) {
      const a=i/8*Math.PI*2, span=(1-strength)*21;
      box(bx+Math.cos(a)*span,targetY+Math.sin(a)*span*.43-fx*2,2,2,s.flash.hit?'#ffdf8d':'#d4ebe2');
    }
  }
}
