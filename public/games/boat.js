const beats = 32,
  first = 1600,
  period = 720,
  windowMs = 210;
const finish = first + (beats - 1) * period + 650;

export function mount(stage, api) {
  const root = document.createElement('div');
  root.style.cssText = 'position:relative;height:100%;width:100%;min-height:0;display:flex;flex-direction:column;background:#21364b;color:#fff;touch-action:none;user-select:none;overflow:hidden';
  root.innerHTML = '<div style="position:relative;flex:1;min-height:0"><canvas style="width:100%;height:100%;display:block;image-rendering:pixelated" aria-label="左と右の札が白い枠に重なったら漕ぐ"></canvas><div style="position:absolute;inset:8px 9px auto;display:flex;justify-content:space-between;pointer-events:none;font:800 13px system-ui;color:#fff5c9"></div><output style="position:absolute;bottom:24%;left:0;right:0;text-align:center;font:900 18px system-ui;color:#fff4c5;text-shadow:2px 2px #243147,-1px -1px #243147;pointer-events:none" aria-live="off">白い枠に合わせて漕ごう</output></div><div style="display:flex;gap:9px;padding:8px 9px 10px;flex:0 0 auto"><button type="button">◀ 左を漕ぐ</button><button type="button">右を漕ぐ ▶</button></div>';
  stage.append(root);
  const canvas = root.querySelector('canvas'),
    scene = canvas.parentNode,
    hud = scene.querySelector('div'),
    feed = scene.querySelector('output');
  const clock = document.createElement('span'),
    points = document.createElement('span');
  [clock, points].forEach(item => {
    item.style.cssText = 'background:#24384b;padding:3px 8px;border:2px solid #596977;font-variant-numeric:tabular-nums';
    hud.append(item)
  });
  points.textContent = '0 点';
  const pads = Array.from(root.querySelectorAll('button'));
  pads.forEach((button, i) => {
    button.style.cssText = 'flex:1;height:clamp(45px,8vh,59px);padding:0;border:2px solid #26394b;border-radius:6px;border-bottom-width:5px;color:#263442;font:900 16px system-ui;cursor:pointer;touch-action:none;background:' + (i ? '#ffb688;border-bottom-color:#a56a57' : '#84dfd1;border-bottom-color:#418b8b');
    button.setAttribute('aria-label', i ? '右を漕ぐ、右矢印またはD' : '左を漕ぐ、左矢印またはA');
  });
  const ctx = canvas.getContext('2d'),
    listeners = new AbortController();
  let next = 0,
    hits = 0,
    perfects = 0,
    score = 0,
    raf = 0,
    done = false,
    shown = 0,
    last = 0,
    strokeTime = -999,
    strokeSide = 0,
    lastFeedback = 0,
    lastSecond = -1;
  const start = performance.now();

  function settle(value, msg, t) {
    strokeSide = next % 2;
    next++;
    if (value) {
      hits++;
      score += value;
      perfects += Number(value === 100);
      points.textContent = score + ' 点';
      strokeTime = t;
      api.tone?.(strokeSide ? 587 : 440, .07)
    }
    feed.textContent = msg;
    lastFeedback = t;
  }

  function late(t) {
    while (next < beats && t > first + next * period + windowMs) settle(0, '次の拍へ', t)
  }

  function row(side) {
    if (done) return;
    const t = performance.now() - start;
    late(t);
    if (next >= beats) return;
    const delta = Math.abs(t - first - next * period);
    if (delta > windowMs) {
      feed.textContent = 'まだ、まだ…';
      lastFeedback = t;
      return
    }
    if (next % 2 !== side) settle(0, '左右が逆！', t);
    else if (delta <= 95) settle(100, 'ぴったり！ +100', t);
    else settle(60, 'よいしょ！ +60', t);
  }
  pads.forEach((pad, i) => {
    pad.addEventListener('pointerdown', e => {
      if (e.button === 0) {
        e.preventDefault();
        row(i)
      }
    }, {
      signal: listeners.signal
    });
    pad.addEventListener('click', e => {
      if (!e.detail) row(i)
    }, {
      signal: listeners.signal
    });
  });
  const keys = {
    ArrowLeft: 0,
    ArrowRight: 1,
    a: 0,
    A: 0,
    d: 1,
    D: 1
  };
  window.addEventListener('keydown', e => {
    if (Object.hasOwn(keys, e.key)) {
      e.preventDefault();
      if (!e.repeat) row(keys[e.key])
    }
  }, {
    signal: listeners.signal
  });

  function paint(t) {
    const w = Math.max(180, Math.round(scene.clientWidth / 2)),
      h = Math.max(112, Math.round(scene.clientHeight / 2));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h
    }
    const floor = h - 34;
    const box = (x, y, b, d, c) => {
      ctx.fillStyle = c;
      ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(b), Math.ceil(d))
    };
    const sky = ctx.createLinearGradient(0, 0, 0, floor);
    sky.addColorStop(0, '#8bc5cf');
    sky.addColorStop(.58, '#ffd1a3');
    sky.addColorStop(1, '#fac49c');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    const sx = .76 * w,
      sy = .22 * floor;
    for (const [x, y, a, b] of [
        [-9, -13, 18, 26],
        [-12, -10, 24, 20],
        [-14, -6, 28, 12]
      ]) box(sx + x, sy + y, a, b, '#fff0ad');
    for (let i = 0; i < 5; i++) {
      const x = (31 + i * 67 + t * .002) % (w + 30) - 15,
        y = floor * (.16 + i % 3 * .09);
      box(x, y, 18, 3, '#fff3d8');
      box(x + 4, y - 3, 9, 3, '#fff3d8')
    }
    const track = x => floor * (.88 - .49 * Math.min(1, x / (w * .88)) + .04 * Math.sin(x / w * 7));
    for (let x = 0; x < w; x += 2) {
      let y = floor * (.38 + Math.abs((x + shown * 12) % 75 - 37) / 130 + Math.sin(x * .038) * .04);
      box(x, y, 2, floor - y, '#b09ba8');
      y = floor * (.50 + Math.abs((x + 22 + shown * 25) % 93 - 46) / 170);
      box(x, y, 2, floor - y, '#77949c');
      y = track(x);
      box(x, y, 2, floor - y, '#557b70');
      box(x, y, 2, 3, '#c5ce99');
      box(x, y + 3, 2, 3, '#83a378');
      if (x * 7 % 38 < 4) box(x, y + 9 + x * 3 % 14, 2, 3, '#3e6865');
    }
    const gx = w * .92,
      gy = track(gx);
    box(gx, gy - 17, 2, 17, '#654a48');
    box(gx + 2, gy - 17, 7, 4, '#de5e4b');
    box(gx + 2, gy - 13, 4, 2, '#de5e4b');
    const phase = Math.max(0, 1 - (t - strokeTime) / 400),
      bx = (.11 + shown * .73) * w,
      by = track(bx) - 4 - Math.sin(phase * Math.PI) * 2;
    ctx.save();
    ctx.translate(Math.round(bx), Math.round(by));
    ctx.rotate(-.16);
    for (let j = 0; j < 3; j++) {
      const x = -10 + 8 * j;
      box(x, -13, 5, 6, '#513744');
      box(x + 1, -12, 4, 4, '#ffc68f');
      box(x, -13, 5, 2, '#f6df86');
      box(x, -8, 5, 6, j % 2 ? '#c9574b' : '#32657d');
      box(x + 1, -8, 1, 4, '#fff0b7')
    }
    box(-18, -3, 36, 3, '#463440');
    box(-16, 0, 30, 3, '#b06b53');
    box(-13, 3, 25, 2, '#4c3f46');
    box(-19, -5, 3, 3, '#533a40');
    box(15, -5, 4, 4, '#533a40');
    box(-15, -2, 31, 1, '#f4b765');
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 9; k++) box(-10 + j * 8 + k * (.58 + (strokeSide ? -1 : 1) * phase * .45), -6 + k, k > 6 ? 3 : 1, 1, '#f0c780');
    ctx.restore();
    box(0, floor, w, 34, '#20374b');
    for (let x = 0; x < w; x += 15) box(x, floor + 2, 1, 32, '#2d4a5b');
    box(0, floor, w, 2, '#82a1a8');
    box(0, floor + 17, w, 2, '#587485');
    const center = w * .22;
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fff1ba';
    ctx.strokeRect(Math.round(center - 12), floor + 5, 24, 24);
    for (let i = next; i < Math.min(beats, next + 5); i++) {
      const x = center + (first + i * period - t) / period * w * .30;
      if (x > w + 10 || x < 0) continue;
      box(x - 8, floor + 9, 17, 17, '#233547');
      box(x - 7, floor + 10, 15, 15, i % 2 ? '#ffb588' : '#80dbce');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillStyle = '#253d46';
      ctx.fillText(i % 2 ? '右' : '左', Math.round(x + 1), floor + 18);
    }
  }

  function tick(now) {
    if (done) return;
    const t = now - start;
    late(t);
    if (t >= finish) {
      done = true;
      api.end({
        score,
        detail: '成功 ' + hits + '／32拍・ぴったり ' + perfects + '回'
      });
      return
    }
    const seconds = Math.ceil((finish - t) / 1000);
    if (seconds !== lastSecond) {
      clock.textContent = '残り ' + seconds + ' 秒';
      lastSecond = seconds
    }
    shown += (hits / beats - shown) * Math.min(1, (t - last) / 110);
    last = t;
    paint(t);
    if (t > first && t - lastFeedback > 650) feed.textContent = '';
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    done = true;
    cancelAnimationFrame(raf);
    listeners.abort();
    root.remove()
  };
}
