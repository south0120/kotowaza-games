const fruitTypes = [
  {
    name: '桃',
    seconds: 6,
    color: '#f799aa'
  }, {
    name: '栗',
    seconds: 6,
    color: '#a66841'
  },
  {
    name: '柿',
    seconds: 16,
    color: '#f39945'
  }
];

function seedOrder() {
  const seeds = [0, 0, 1, 1, 2, 2];
  let state = Number(new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10).replaceAll('-', ''));
  for (let i = seeds.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [seeds[i], seeds[j]] = [seeds[j], seeds[i]];
  }
  return seeds;
}

function fill(ctx, c, x, y, w, h) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function poly(ctx, c, pts) {
  ctx.fillStyle = c;
  ctx.beginPath();
  pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fill();
}

function puff(g, x, y, s, dark, light) {
  g.save();
  g.translate(Math.round(x), Math.round(y));
  g.scale(s, s);
  fill(g, dark, -13, -5, 26, 10);
  fill(g, dark, -10, -8, 19, 15);
  fill(g, dark, -6, -11, 12, 18);
  fill(g, light, -9, -5, 8, 3);
  fill(g, light, -5, -8, 9, 4);
  fill(g, light, 4, -4, 4, 2);
  g.restore();
}

function berry(g, x, y, species, age, t) {
  const ripe = age >= 1;
  const body = age < .86 ? '#9ec667' : age < .97 ? ['#f9ba9f', '#a49755', '#eac06c'][species] : fruitTypes[species].color;
  g.save();
  g.translate(Math.round(x), Math.round(y + (ripe ? Math.sin(t * 4 + x) : 0)));
  if (age < .76) g.scale(.65, .65);
  if (species === 0) {
    poly(g, '#ac5469', [[-5, -1], [-3, -4], [0, -3], [3, -4], [5, -1], [5, 2], [1, 6], [-1, 6], [-5, 2]]);
    poly(g, body, [[-5, 0], [-4, -3], [-2, -4], [0, -2], [3, -3], [4, -1], [3, 2], [0, 4], [-3, 3]]);
    fill(g, '#ffe5c5', -3, -2, 2, 2);
    fill(g, '#62964e', 0, -6, 4, 2);
  } else if (species === 1) {
    poly(g, '#839b49', [[0, -7], [2, -4], [5, -5], [5, -2], [8, -1], [5, 1], [6, 4], [3, 4], [2, 7], [-1, 5], [-4, 6], [-5, 3], [-7, 2], [-5, 0], [-7, -3], [-4, -3], [-3, -6]]);
    if (ripe) {
      poly(g, '#74503a', [[-4, 1], [0, -6], [4, 0], [4, 4], [-3, 4]]);
      poly(g, body, [[-3, 0], [0, -5], [3, 0], [3, 2], [-3, 2]]);
      fill(g, '#e4b979', -3, 2, 6, 2);
    } else fill(g, '#bcca60', -3, -2, 3, 2);
  } else {
    fill(g, '#b66731', -5, -2, 10, 7);
    fill(g, '#b66731', -3, 4, 6, 2);
    fill(g, body, -5, -2, 9, 4);
    fill(g, body, -3, 1, 6, 3);
    fill(g, '#ffe4a5', -3, 0, 2, 2);
    fill(g, '#557a44', -4, -4, 8, 2);
    fill(g, '#557a44', -1, -5, 2, 4);
  }
  g.restore();
}

function paint(g, w, h, plots, t) {
  const y = Math.round(h * .51),
    base = Math.round(h * .82);
  fill(g, '#a7dcc8', 0, 0, w, h);
  fill(g, '#c4e7c0', 0, y - 18, w, 24);
  for (let i = 0; i < 4; i++) {
    const cx = (i * 81 + t * 1.2) % (w + 55) - 27,
      cy = Math.round(h * .16) + i % 2 * 9;
    fill(g, '#fff2cf', cx, cy, 22, 4);
    fill(g, '#fff2cf', cx + 3, cy - 3, 13, 4);
    fill(g, '#fff2cf', cx + 8, cy - 5, 6, 2);
  }
  poly(g, '#93ba99', [[0, y], [0, y - 8], [28, y - 22], [53, y - 11], [83, y - 29], [113, y - 13], [145, y - 24], [164, y - 17], [194, y - 35], [227, y - 13], [256, y - 25], [w, y - 13], [w, y]]);
  fill(g, '#abc184', 0, y, w, h - y);
  for (let i = 0; i < 14; i++) {
    const x = i * 23 - 5,
      py = y + (i * 5) % 7;
    fill(g, '#85835d', x, py - 2, 2, 9);
    puff(g, x, py - 6, .65, '#7e9f70', '#9fb67c');
  }
  for (let j = 0; j < 2; j++) fill(g, '#ded29c', 0, y + 8 + j * 7, w, 2);
  for (let i = 0; i < 26; i++) fill(g, '#c6b585', i * 13 - 10, y + 5, 2, 13);
  fill(g, '#d5be85', 0, base - 8, w, h - base + 8);
  for (let i = 0; i < 35; i++) fill(g, i % 3 ? '#c2a67a' : '#eccd91', i * 41 % w, base + (i * 23 + 2) % Math.max(1, h - base), 3 + i % 3, 1);
  plots.forEach((p, i) => {
    const x = Math.round(w * (i + .5) / 3);
    if (p.plant) {
      const age = (t - p.plant.at) / fruitTypes[p.plant.species].seconds;
      const trunk = Math.round(Math.min(h * .31, 55) * Math.min(1, Math.max(0, age) * 2.2)),
        top = base - 16 - trunk;
      fill(g, '#765338', x - 2, top, 4, trunk + 4);
      if (age < .24) {
        poly(g, '#4f865b', [[x, top + 4], [x - 6, top - 2], [x - 9, top - 2], [x - 8, top + 2], [x, top + 6]]);
        poly(g, '#82a952', [[x, top + 2], [x + 3, top - 3], [x + 9, top - 5], [x + 7, top], [x, top + 4]]);
      } else {
        g.save();
        g.translate(x, top);
        const s = Math.min(1, .3 + age * 1.15);
        g.scale(s, s);
        puff(g, -10, 1, .94, '#477750', '#719b57');
        puff(g, 11, 0, .97, '#507c4d', '#82a859');
        puff(g, 0, -7, 1, '#5c8958', '#92b965');
        const spots = [[-13, 1], [1, -9], [12, 2]];
        if (age >= .62) spots.forEach(([a, b]) => berry(g, a, b, p.plant.species, age, t));
        else if (age > .45) spots.forEach(([a, b]) => {
          fill(g, '#ffcfc0', a - 2, b - 1, 5, 2);
          fill(g, '#fff3ce', a, b - 3, 2, 5);
        });
        if (age >= 1 && age < 1.25) {
          const d = Math.round(Math.sin(t * 9) * 2);
          fill(g, '#fffce2', -23, -15 + d, 5, 1);
          fill(g, '#fffce2', -21, -17 + d, 1, 5);
          fill(g, '#fffce2', 19, -9 - d, 5, 1);
          fill(g, '#fffce2', 21, -11 - d, 1, 5);
        }
        g.restore();
      }
    }
    fill(g, '#a38b68', x - 19, base + 6, 38, 3);
    poly(g, '#87503e', [[x - 16, base - 13], [x + 16, base - 13], [x + 12, base + 6], [x - 12, base + 6]]);
    poly(g, '#c77851', [[x - 14, base - 12], [x + 13, base - 12], [x + 10, base + 4], [x - 11, base + 4]]);
    fill(g, '#e59767', x - 17, base - 15, 34, 5);
    fill(g, '#865239', x - 14, base - 15, 28, 2);
    fill(g, '#eba574', x - 11, base - 7, 2, 7);
    if (p.feedback && t < p.feedback.until) {
      g.font = 'bold 10px monospace';
      g.textAlign = 'center';
      g.strokeStyle = '#fff4d4';
      g.lineWidth = 3;
      const fy = base - 34 - (1.2 - p.feedback.until + t) * 7;
      g.strokeText(p.feedback.text, x, fy);
      g.fillStyle = '#45442e';
      g.fillText(p.feedback.text, x, fy);
    }
  });
}

export function mount(stage, api) {
  function el(tag, css, parent) {
    const node = document.createElement(tag);
    node.style.cssText = css;
    parent.append(node);
    return node;
  }
  const root = el('div', 'position:relative;display:flex;flex-direction:column;width:100%;height:100%;min-height:220px;background:#d5be85;overflow:hidden;color:#3d422a;font-family:system-ui,sans-serif;user-select:none;touch-action:none', stage);
  const view = el('div', 'position:relative;flex:1;min-height:0', root);
  const canvas = el('canvas', 'width:100%;height:100%;display:block;image-rendering:pixelated', view);
  canvas.setAttribute('aria-hidden', 'true');
  const hud = el('div', 'position:absolute;inset:9px 10px auto;display:flex;justify-content:space-between;gap:8px;pointer-events:none;font:bold 13px/1.4 system-ui,sans-serif', view);
  const badge = 'background:#fff4d9ec;color:#45462e;padding:3px 8px;border:1px solid #8a9168;border-radius:3px';
  const stock = el('span', badge, hud),
    tally = el('span', badge, hud);
  const hint = el('p', 'margin:0 6px 5px;text-align:center;font:bold 12px/1.45 system-ui,sans-serif;min-height:1.45em;color:#423521', root);
  hint.setAttribute('aria-live', 'polite');
  const controls = el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding:0 7px 8px', root);
  const g = canvas.getContext('2d'),
    seeds = seedOrder();
  const plots = Array.from({
    length: 3
  }, () => ({
    plant: null,
    feedback: null
  }));
  let used = 0,
    done = 0,
    score = 0,
    perfect = 0,
    active = true,
    frame = 0;
  const clock = () => performance.now() / 1000;
  const buttons = plots.map((_, i) => {
    const b = el('button', 'min-height:44px;border:1px solid #6d6d4b;border-bottom:3px solid #766744;border-radius:5px;color:#3d422a;font:bold 13px/1.25 system-ui,sans-serif;padding:3px;cursor:pointer;touch-action:manipulation', controls);
    b.type = 'button';
    b.addEventListener('click', () => act(i));
    return b;
  });

  function resize() {
    const b = view.getBoundingClientRect();
    canvas.width = 276;
    canvas.height = b.width ? Math.max(82, Math.round(276 * b.height / b.width)) : 144;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(view);
  resize();

  function refresh() {
    stock.textContent = '種のこり ' + (6 - used) + ' 粒';
    tally.textContent = score + ' 点';
    buttons.forEach((b, i) => {
      const p = plots[i].plant;
      b.disabled = !p && used === 6;
      const label = p ? '収穫する' : b.disabled ? 'おやすみ' : '種を植える';
      b.textContent = label;
      b.setAttribute('aria-label', (i + 1) + '番の鉢、' + label);
      b.style.opacity = b.disabled ? '.55' : '1';
      b.style.background = p ? '#f9e3a5' : '#fff1cb';
    });
    if (done === 6 && active) {
      active = false;
      cancelAnimationFrame(frame);
      api.end({
        score,
        detail: '6粒の合計 ' + score + ' / 600点　ぴったり収穫 ' + perfect + '回'
      });
    }
  }

  function settle(i, points, message, t) {
    score += points;
    done++;
    if (points === 100) perfect++;
    plots[i].plant = null;
    plots[i].feedback = {
      text: '+' + points,
      until: t + 1.2
    };
    hint.textContent = message;
    refresh();
  }

  function act(i) {
    if (!active) return;
    const p = plots[i],
      t = clock();
    if (!p.plant) {
      if (used === 6) return;
      p.feedback = null;
      p.plant = {
        species: seeds[used++],
        at: t,
        announced: false
      };
      api.tone?.(260 + i * 50, .07);
      hint.textContent = '芽が出た！　ほかの鉢にも植えられるよ';
      refresh();
      return;
    }
    const info = fruitTypes[p.plant.species],
      diff = t - p.plant.at - info.seconds;
    const points = Math.max(0, 100 - Math.round(Math.max(0, Math.abs(diff) - .25) * 45));
    api.tone?.(points > 65 ? 650 : 310, .13);
    settle(i, points, info.name + '　' + (points === 100 ? '食べごろぴったり！' : diff < 0 ? 'ちょっと早い！' : '少し熟れすぎ！') + '　+' + points + '点', t);
  }

  function key(e) {
    if (e.altKey || e.metaKey || e.ctrlKey || !['1', '2', '3'].includes(e.key) || e.repeat) return;
    e.preventDefault();
    act(Number(e.key) - 1);
  }

  function tap(e) {
    const b = canvas.getBoundingClientRect();
    if (b.width) act(Math.max(0, Math.min(2, Math.floor(3 * (e.clientX - b.left) / b.width))));
  }

  function tick() {
    if (!active) return;
    const t = clock();
    for (let i = 0; i < plots.length; i++) {
      const plant = plots[i].plant;
      if (!plant) continue;
      const info = fruitTypes[plant.species],
        delta = t - plant.at - info.seconds;
      if (delta >= 2.5) {
        settle(i, 0, info.name + 'が落ちた！　次の鉢を見てみよう', t);
        if (!active) return;
      } else if (delta >= 0 && !plant.announced) {
        plant.announced = true;
        hint.textContent = (i + 1) + '番の' + info.name + '、いまが食べごろ！';
      }
    }
    paint(g, canvas.width, canvas.height, plots, t);
    frame = requestAnimationFrame(tick);
  }
  canvas.addEventListener('pointerdown', tap);
  window.addEventListener('keydown', key);
  hint.textContent = '空いている鉢をタップして種を植えよう';
  refresh();
  tick();
  return () => {
    active = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('keydown', key);
    canvas.removeEventListener('pointerdown', tap);
    root.remove();
  };
}
