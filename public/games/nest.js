import {playText} from '../intl/play-b.js';

export function mount(stage, api) {
  const t = playText('nest', api.lang);
  const root = document.createElement('div');
  root.style.cssText = 'height:100%;width:100%;display:flex;flex-direction:column;background:#275553;overflow:hidden;touch-action:none;user-select:none;color:#fff5d5';
  root.innerHTML = `<div style="position:relative;flex:1;min-height:0"><canvas tabindex="0" aria-label="${t('help')}" style="display:block;width:100%;height:100%;image-rendering:pixelated;touch-action:none"></canvas><div style="position:absolute;inset:8px 9px auto;display:flex;align-items:start;justify-content:space-between;pointer-events:none;font:800 12px system-ui"><span></span><span></span></div></div><div style="display:flex;gap:7px;padding:7px;min-height:50px;box-sizing:border-box"><button type="button">${t('undo')}</button><button type="button">${t('drop')}</button></div>`;
  stage.append(root);
  const canvas = root.querySelector('canvas'),
    ctx = canvas.getContext('2d'),
    scene = canvas.parentElement;
  const [lead, clock] = root.querySelectorAll('span'), [undo, test] = root.querySelectorAll('button');
  for (const item of [canvas, lead, clock, undo, test]) item.dir = t.direction;
  for (const item of [lead, clock]) item.style.cssText = 'background:#284f50;border:2px solid #53796b;padding:4px 7px;white-space:nowrap';
  for (const item of [undo, test]) item.style.cssText = 'font:800 14px system-ui;min-width:0;min-height:40px;flex:1;border:2px solid #1a4042;border-bottom-width:4px;border-radius:5px;cursor:pointer;touch-action:manipulation;color:#244346;background:' + (item === undo ? '#b8ddbc' : '#f8cd82');
  const width = 240,
    height = 200,
    limit = 5,
    radius = 4.4;
  const clamps = (n, min, max) => Math.min(max, Math.max(min, n));
  const built = [],
    eggs = [],
    listeners = new AbortController();
  const fixed = [{
    x1: -5,
    y1: 113,
    x2: 69,
    y2: 143
  }, {
    x1: 245,
    y1: 107,
    x2: 171,
    y2: 139
  }];
  const dropSites = [83, 149, 108, 158, 124];
  let mode = 'build',
    ended = false,
    frame = 0,
    last = performance.now(),
    buildTime = 0,
    testTime = 0,
    lastText = '';
  let drag = null,
    pointer = null,
    cursor = {
      x: 117,
      y: 138,
      angle: 0
    },
    keyboard = false;

  function setState() {
    lead.textContent = mode === 'build' ? t('build', built.length, limit) : t('watch');
    undo.disabled = mode !== 'build' || !built.length;
    test.disabled = mode !== 'build';
    undo.style.opacity = undo.disabled ? '0.56' : '1';
    test.style.opacity = test.disabled ? '0.56' : '1';
  }

  function startTest() {
    if (mode !== 'build' || ended) return;
    drag = null;
    pointer = null;
    mode = 'test';
    testTime = 0;
    last = performance.now();
    setState();
    api.tone?.(494, .08);
  }

  function place(branch) {
    if (mode !== 'build' || ended) return;
    built.push(branch);
    api.tone?.(360 + built.length * 65, .055);
    if (built.length === limit) startTest();
    else setState();
  }

  function undoBranch() {
    if (mode === 'build' && built.length) {
      built.pop();
      setState()
    }
  }
  undo.addEventListener('click', undoBranch, {
    signal: listeners.signal
  });
  test.addEventListener('click', startTest, {
    signal: listeners.signal
  });

  function clampPos(p) {
    return {
      x: clamps(p.x, 5, width - 5),
      y: clamps(p.y, 76, height - 19)
    }
  }

  function point(e) {
    const b = canvas.getBoundingClientRect();
    return clampPos({
      x: (e.clientX - b.left) * width / b.width,
      y: (e.clientY - b.top) * height / b.height
    })
  }

  function segment(a, b) {
    const dx = b.x - a.x,
      dy = b.y - a.y,
      length = Math.hypot(dx, dy);
    if (length < 5) return {
      x1: clamps(a.x - 32, 0, width),
      y1: a.y,
      x2: clamps(a.x + 32, 0, width),
      y2: a.y
    };
    const scale = Math.min(1, 78 / length);
    return {
      x1: a.x,
      y1: a.y,
      x2: a.x + dx * scale,
      y2: a.y + dy * scale
    };
  }

  function keyBranch() {
    const dx = 34 * Math.cos(cursor.angle),
      dy = 34 * Math.sin(cursor.angle);
    return segment(clampPos({
      x: cursor.x - dx,
      y: cursor.y - dy
    }), clampPos({
      x: cursor.x + dx,
      y: cursor.y + dy
    }));
  }
  canvas.addEventListener('pointerdown', e => {
    if (e.button !== 0 || mode !== 'build' || pointer !== null) return;
    e.preventDefault();
    canvas.focus({
      preventScroll: true
    });
    keyboard = false;
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    const a = point(e);
    drag = {
      a,
      b: a
    };
  }, {
    signal: listeners.signal
  });
  canvas.addEventListener('pointermove', e => {
    if (drag && e.pointerId === pointer) drag.b = point(e)
  }, {
    signal: listeners.signal
  });
  canvas.addEventListener('pointerup', e => {
    if (!drag || e.pointerId !== pointer) return;
    const branch = segment(drag.a, point(e));
    pointer = null;
    drag = null;
    place(branch);
  }, {
    signal: listeners.signal
  });
  canvas.addEventListener('pointercancel', () => {
    pointer = null;
    drag = null
  }, {
    signal: listeners.signal
  });
  window.addEventListener('keydown', e => {
    if (mode !== 'build' || ended || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target?.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'q', 'e', 'Q', 'E', ' ', 'Enter', 'Backspace'].includes(e.key)) return;
    e.preventDefault();
    keyboard = true;
    if (e.key === 'ArrowLeft') cursor.x = clamps(cursor.x - 6, 8, 232);
    if (e.key === 'ArrowRight') cursor.x = clamps(cursor.x + 6, 8, 232);
    if (e.key === 'ArrowUp') cursor.y = clamps(cursor.y - 5, 80, 179);
    if (e.key === 'ArrowDown') cursor.y = clamps(cursor.y + 5, 80, 179);
    if (e.key.toLowerCase() === 'q') cursor.angle -= Math.PI / 18;
    if (e.key.toLowerCase() === 'e') cursor.angle += Math.PI / 18;
    if (e.repeat) return;
    if (e.key === ' ') place(keyBranch());
    if (e.key === 'Enter') startTest();
    if (e.key === 'Backspace') undoBranch();
  }, {
    signal: listeners.signal
  });

  function spawn(i) {
    eggs.push({
      id: i,
      x: dropSites[i],
      y: 39,
      vx: (i % 2 ? 1 : -1) * 2,
      vy: 3,
      touch: false,
      held: 0
    });
    api.tone?.(670 - i * 30, .045);
  }

  function physics(dt) {
    const branches = fixed.concat(built);
    for (const egg of eggs) {
      if (egg.y > height + 15) continue;
      egg.vy += 94 * dt;
      egg.x += egg.vx * dt;
      egg.y += egg.vy * dt;
      for (const branch of branches) {
        const dx = branch.x2 - branch.x1,
          dy = branch.y2 - branch.y1,
          len = dx * dx + dy * dy;
        if (!len) continue;
        const f = clamps(((egg.x - branch.x1) * dx + (egg.y - branch.y1) * dy) / len, 0, 1);
        const rx = egg.x - branch.x1 - f * dx,
          ry = egg.y - branch.y1 - f * dy;
        const distance = Math.hypot(rx, ry),
          reach = radius + 1.1;
        if (!distance || distance >= reach) continue;
        const nx = rx / distance,
          ny = ry / distance;
        egg.x += (reach - distance) * nx;
        egg.y += (reach - distance) * ny;
        const towards = egg.vx * nx + egg.vy * ny;
        if (towards < 0) {
          egg.vx -= 1.22 * towards * nx;
          egg.vy -= 1.22 * towards * ny;
          egg.vx *= .99
        }
        if (ny < -.3) egg.touch = true;
      }
      if (egg.touch && Math.abs(egg.vy) < 12 && Math.abs(egg.vx) < 17) egg.held += dt;
      else egg.held = 0;
    }
    for (let i = 0; i < eggs.length; i++)
      for (let j = 0; j < i; j++) {
        const a = eggs[i],
          b = eggs[j];
        if (a.y > height || b.y > height) continue;
        const dx = a.x - b.x,
          dy = a.y - b.y,
          dist = Math.hypot(dx, dy);
        if (!dist || dist >= radius * 2) continue;
        const nx = dx / dist,
          ny = dy / dist,
          shift = (radius * 2 - dist) * .5;
        a.x += nx * shift;
        a.y += ny * shift;
        b.x -= nx * shift;
        b.y -= ny * shift;
        const closing = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (closing < 0) {
          a.vx -= .54 * closing * nx;
          a.vy -= .54 * closing * ny;
          b.vx += .54 * closing * nx;
          b.vy += .54 * closing * ny
        }
        if (ny < -.5 && b.touch) a.touch = true;
        if (ny > .5 && a.touch) b.touch = true;
      }
  }

  function paint() {
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height
    }

    function box(x, y, w, h, c) {
      ctx.fillStyle = c;
      ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h))
    }

    function line(x1, y1, x2, y2, weight, color) {
      const length = Math.max(1, Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))));
      for (let i = 0; i <= length; i++) {
        const f = i / length;
        box(x1 + (x2 - x1) * f - weight / 2, y1 + (y2 - y1) * f - weight / 2, weight, weight, color)
      }
    }

    function cloud(x, y, w, c) {
      box(x, y + 4, w, 4, c);
      box(x + 4, y + 1, w - 10, 6, c);
      box(x + 9, y, w - 19, 6, c)
    }
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#88cabc');
    sky.addColorStop(.57, '#f2d9a2');
    sky.addColorStop(1, '#88b28e');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);
    box(169, 32, 17, 25, '#fff0ae');
    box(165, 36, 25, 17, '#fff0ae');
    cloud(20, 37, 44, '#d6e7c7');
    cloud(182, 59, 39, '#f5eac1');
    for (let x = 0; x < width; x += 3) {
      const y = 134 + Math.cos(x * .05) * 10 + Math.sin(x * .092) * 7;
      box(x, y, 3, height - y, '#9fc49d');
      const y2 = 164 + Math.cos(x * .045 + 4) * 12 + Math.sin(x * .12) * 5;
      box(x, y2, 3, height - y2, '#78a991')
    }

    function limb(s, fixedBranch) {
      line(s.x1, s.y1, s.x2, s.y2, fixedBranch ? 8 : 4, '#614c45');
      line(s.x1, s.y1 - 1, s.x2, s.y2 - 1, fixedBranch ? 5 : 2, fixedBranch ? '#9a7856' : '#d59964');
      const x = s.x1 + (s.x2 - s.x1) * .38,
        y = s.y1 + (s.y2 - s.y1) * .38;
      line(x, y, x + 4, y - 5, 2, '#866749');
      box(x + 3, y - 7, 5, 3, '#6f9d60');
      box(x + 6, y - 8, 3, 2, '#93b971');
    }
    fixed.forEach(s => limb(s, true));
    for (const x of [-9, 213])
      for (let i = 0; i < 7; i++) {
        const dx = x + i * 4,
          y = 79 + i * 9 % 28;
        box(dx, y, 13, 10, '#578b70');
        box(dx + 2, y - 3, 13, 7, '#85aa77');
        box(dx + 4, y - 4, 5, 3, '#b6ca8b')
      }
    const birdX = mode === 'build' ? 62 : dropSites[Math.min(eggs.length, 4)],
      birdY = mode === 'build' ? 72 + Math.round(Math.sin(buildTime * 3)) : 29;
    box(birdX - 10, birdY, 9, 4, '#365f69');
    box(birdX - 6, birdY - 1, 11, 8, '#397c80');
    box(birdX - 5, birdY + 2, 6, 4, '#65a99b');
    box(birdX + 1, birdY - 5, 6, 8, '#5daba3');
    box(birdX + 2, birdY - 3, 4, 4, '#f9e1a8');
    box(birdX + 4, birdY - 4, 2, 2, '#2e5155');
    box(birdX + 7, birdY - 2, 3, 2, '#d68758');
    built.forEach(s => limb(s, false));
    if (mode === 'build') {
      const preview = drag ? segment(drag.a, drag.b) : keyboard ? keyBranch() : null;
      if (preview) {
        ctx.globalAlpha = .68;
        line(preview.x1, preview.y1, preview.x2, preview.y2, 4, '#fff1bb');
        ctx.globalAlpha = 1
      }
      if (!built.length && !drag && !keyboard) {
        ctx.textAlign = 'center';
        ctx.font = 'bold 8px sans-serif';
        ctx.fillStyle = '#375f58';
        ctx.fillText(t('hint'), 120, 130);
        for (let j = 0; j < 10; j++) box(87 + j * 7, 138, 4, 1, '#5f8471')
      }
    }
    for (const egg of eggs) {
      if (egg.y > height + 6) continue;
      const x = egg.x,
        y = egg.y;
      box(x - 3, y - 4, 6, 9, '#986e56');
      box(x - 4, y - 2, 8, 6, '#986e56');
      box(x - 2, y - 5, 4, 9, '#fae3ae');
      box(x - 3, y - 2, 6, 6, '#ffedc4');
      box(x - 2, y - 1, 1, 2, '#ce9d76');
      box(x + 1, y + 1, 1, 1, '#cc9c75');
    }
  }

  function update(now) {
    if (ended) return;
    const step = Math.min(.10, Math.max(0, (now - last) / 1000));
    last = now;
    if (mode === 'build') {
      buildTime += step;
      if (buildTime >= 18) startTest();
    } else {
      testTime += step;
      while (eggs.length < 5 && testTime >= .3 + eggs.length * .7) spawn(eggs.length);
      const slices = Math.max(1, Math.ceil(step * 120));
      for (let i = 0; i < slices; i++) physics(step / slices);
      if (testTime >= 10) {
        ended = true;
        const saved = eggs.filter(egg => egg.held >= 3 && egg.y < height && egg.x >= 0 && egg.x <= width).length;
        api.end({
          score: saved * 200,
          ...t.result('result', saved)
        });
        return;
      }
    }
    const text = t('time', Math.ceil(mode === 'build' ? 18 - buildTime : 10 - testTime));
    if (text !== lastText) {
      clock.textContent = text;
      lastText = text
    }
    paint();
    frame = requestAnimationFrame(update);
  }
  setState();
  frame = requestAnimationFrame(update);
  return () => {
    ended = true;
    cancelAnimationFrame(frame);
    listeners.abort();
    root.remove()
  };
}
