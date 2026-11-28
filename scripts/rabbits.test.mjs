import assert from 'node:assert/strict';
import test from 'node:test';
import { mount } from '../public/games/rabbits.js';

function fixture(t) {
  const noop = () => {};
  const bounds = () => ({ left: 0, top: 0, width: 320, height: 320 });
  const drawing = Object.fromEntries(
    'arc beginPath closePath ellipse fill fillRect fillText lineTo moveTo restore save scale setTransform stroke translate'
      .split(' ').map(method => [method, noop])
  );
  const dashPatterns = [];
  drawing.setLineDash = pattern => dashPatterns.push(pattern);
  const canvas = Object.assign(new EventTarget(), {
    style: {}, getContext: () => drawing, getBoundingClientRect: bounds,
    setAttribute: noop, setPointerCapture: noop, focus: noop, remove: noop,
  });
  let nextFrame, now = 0;
  const globals = {
    document: Object.assign(new EventTarget(), { hidden: false, createElement: () => canvas }),
    window: new EventTarget(),
    ResizeObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame(callback) { nextFrame = callback; return 1; },
    cancelAnimationFrame() { nextFrame = null; },
  };
  const originals = Object.getOwnPropertyDescriptors(globalThis);
  for (const [key, value] of Object.entries(globals)) {
    Object.defineProperty(globalThis, key, { configurable: true, value });
  }
  const results = [];
  const cleanup = mount({ append: noop, getBoundingClientRect: bounds }, {
    lang: 'en', end: result => results.push(result),
  });
  t.after(() => {
    cleanup();
    for (const key of Object.keys(globals)) {
      if (originals[key]) Object.defineProperty(globalThis, key, originals[key]);
      else delete globalThis[key];
    }
  });

  function advance(ms) {
    const target = now + ms;
    while (nextFrame && now < target) {
      now = Math.min(now + 250, target);
      const callback = nextFrame;
      nextFrame = null;
      callback(now);
    }
  }
  function pointer(type, [clientX, clientY], pointerId = 1) {
    canvas.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), {
      pointerType: 'touch', button: 0, pointerId, clientX, clientY,
    }));
  }
  function draw(points) {
    pointer('pointerdown', points[0]);
    for (const pt of points.slice(1)) pointer('pointermove', pt);
    pointer('pointerup', points.at(-1));
  }
  function checkResult(score, fences, doubleCatches) {
    assert.equal(results.length, 1);
    assert.equal(results[0].score, score);
    assert.equal(results[0].detail, `Fences drawn: ${fences}. Double catches: ${doubleCatches}.`);
  }
  nextFrame(0);
  return { advance, pointer, draw, results, checkResult, dashPatterns };
}

// At the opening frame the white rabbit is near (160, 193), the brown one near (200, 180).
const nearLoop = [[130,150], [225,150], [225,215], [130,215], [130,180]];
const budgetLoop = [[130,150], [235,150], [235,225], [130,225]];

test('the live fence shows its dashed closing guide at 30 units but stays open at 65', t => {
  const game = fixture(t);
  game.pointer('pointerdown', nearLoop[0]);
  for (const pt of nearLoop.slice(1, -1)) game.pointer('pointermove', pt);
  game.advance(16);
  assert.deepEqual(game.dashPatterns, []);
  game.pointer('pointermove', nearLoop.at(-1));
  game.advance(16);
  assert.ok(game.dashPatterns.some(pattern => pattern.length > 0));
  game.pointer('pointerup', nearLoop.at(-1));
  game.advance(36_000);
  game.checkResult(300, 1, 1);
});

for (const [name, points, score] of [
  ['a 30-unit gap snaps closed around two rabbits', nearLoop, 300],
  ['a 65-unit gap leaves the fence open', nearLoop.slice(0, -1), 0],
  ['330 drawn units leave room for the automatic 30-unit join', [...budgetLoop, [130,180]], 300],
  ['a 336-unit stroke can seal where the rope runs out at 330', [...budgetLoop, [130,174]], 300],
  ['a fence containing the white rabbit’s visible body but not its feet catches it', [[141,180], [178,180], [178,196], [141,196], [141,180]], 100],
  ['a fence enclosing the white rabbit at its feet still catches it', [[141,197], [178,197], [178,212], [141,212], [141,197]], 100],
]) {
  test(name, t => {
    const game = fixture(t);
    game.draw(points);
    game.pointer('pointerup', points.at(-1));
    game.advance(36_000);
    game.checkResult(score, 1, score === 300 ? 1 : 0);
  });
}

test('cancelling a second touch leaves the first touch drawing its fence', t => {
  const game = fixture(t);
  game.pointer('pointerdown', nearLoop[0]);
  game.pointer('pointermove', nearLoop[1]);
  game.pointer('pointerdown', [30, 70], 2);
  game.pointer('pointercancel', [30, 70], 2);
  for (const pt of nearLoop.slice(2, -1)) game.pointer('pointermove', pt);
  game.pointer('pointerup', nearLoop.at(-1));
  game.advance(36_000);
  game.checkResult(300, 1, 1);
});

test('a tap or straight out-and-back swipe spends no attempt, and five fences end the round', t => {
  const game = fixture(t);
  game.draw([[160,190]]);
  game.advance(1250);
  game.draw([[160,190], [225,190], [160,190]]);
  game.advance(1250);
  const emptyFence = [[15,70], [50,70], [50,105], [15,105], [15,70]];
  for (let attempt = 1; attempt <= 5; attempt++) {
    game.draw(emptyFence);
    game.advance(1250);
    if (attempt < 5) assert.equal(game.results.length, 0);
  }
  game.checkResult(0, 5, 0);
});
