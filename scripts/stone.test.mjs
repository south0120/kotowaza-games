import assert from 'node:assert/strict';
import { getEventListeners } from 'node:events';
import test from 'node:test';
import { mount } from '../public/games/stone.js';

class ElementStub extends EventTarget {
  constructor(tag) {
    super();
    this.tag = tag;
    this.children = [];
    this.attributes = {};
    this.style = {};
    this.textContent = '';
    this.hidden = false;
    this.disabled = false;
  }
  append(child) { this.children.push(child); child.parent = this; }
  remove() { this.parent.children = this.parent.children.filter(child => child !== this); }
  setAttribute(key, value) { this.attributes[key] = value; }
  find(test) { return test(this) ? this : this.children.map(child => child.find(test)).find(Boolean); }
  contains(element) { return Boolean(this.find(node => node === element)); }
  getBoundingClientRect() { return { width: 360, height: 400 }; }
}

// The full-canvas fill identifies the sky. The single-pixel rectangles are the
// monk sprite, so its bounds let us check its position and pose independently of the palette.
class Scene {
  constructor(canvas) { this.canvas = canvas; }
  fillRect(x, y, width, height) {
    if (x === 0 && y === 0 && width === this.canvas.width && height === this.canvas.height) {
      this.sky = this.fillStyle;
      this.sprite = [];
    } else if (width === 1 && height === 1) {
      this.sprite.push([x, y]);
    }
  }
  bounds() {
    assert.ok(this.sprite.length);
    const xs = this.sprite.map(([x]) => x), ys = this.sprite.map(([, y]) => y);
    return { left: Math.min(...xs), bottom: Math.max(...ys), height: Math.max(...ys) - Math.min(...ys) };
  }
  beginPath() {} closePath() {} fill() {} lineTo() {} moveTo() {}
  save() {} restore() {} translate() {} scale() {}
}

function fixture(t, { lang = 'en', reducedMotion = false } = {}) {
  const stage = new ElementStub('section');
  const window = new EventTarget();
  window.matchMedia = query => ({ matches: query === '(prefers-reduced-motion: reduce)' && reducedMotion });
  const frames = new Map();
  const observed = new Set();
  const results = [];
  let now = 0, nextId = 0, scene;
  const globals = {
    Element: ElementStub, window,
    document: { createElement(tag) {
      const el = new ElementStub(tag);
      if (tag === 'canvas') {
        scene = new Scene(el);
        el.getContext = () => scene;
      }
      return el;
    } },
    performance: { now: () => now },
    requestAnimationFrame(fn) { frames.set(++nextId, fn); return nextId; },
    cancelAnimationFrame(id) { frames.delete(id); },
    ResizeObserver: class {
      observe(el) { this.target = el; observed.add(el); }
      disconnect() { observed.delete(this.target); }
    },
  };
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => previous ? Object.defineProperty(globalThis, key, previous) : delete globalThis[key]);
  }

  const cleanup = mount(stage, { lang, end: result => results.push(result) });
  const button = stage.find(el => el.tag === 'button');
  const timer = stage.find(el => el.attributes.role === 'timer');
  const canvas = stage.find(el => el.tag === 'canvas');
  function at(ms) {
    assert.ok(ms >= now, 'the clock must advance monotonically');
    now = ms;
    const queued = [...frames.values()];
    frames.clear();
    for (const frame of queued) frame(now);
  }
  function key(code, repeat = false) {
    const event = Object.assign(new Event('keydown', { cancelable: true }), { code, repeat });
    // The browser bubbles the focused button’s key event to the window.
    Object.defineProperty(event, 'target', { value: button });
    window.dispatchEvent(event);
  }
  function click() { if (!button.disabled) button.dispatchEvent(new Event('click')); }
  function touch() { canvas.dispatchEvent(new Event('pointerdown')); }
  return { at, key, click, touch, canvas, timer, button, stage, window, results, observed, frames, scene, cleanup };
}

test('the monk starts beside the stone and the clock starts on the frame they finish sitting', t => {
  const game = fixture(t);
  const standing = game.scene.bounds();
  game.at(3000);
  game.touch();
  assert.equal(game.button.textContent, 'Start');
  assert.deepEqual(game.scene.bounds(), standing);
  assert.equal(game.timer.textContent, '0y 0d');
  game.click();
  game.at(3400);
  assert.ok(game.button.disabled);
  assert.ok(game.scene.bounds().left > standing.left);
  game.touch();
  game.key('Enter');
  assert.deepEqual(game.results, []);
  game.at(4600); // A delayed frame finishes the animation; this frame is day zero.
  const seated = game.scene.bounds();
  assert.ok(seated.left > standing.left && seated.bottom < standing.bottom && seated.height < standing.height);
  assert.equal(game.button.textContent, 'Stand up');
  assert.equal(game.timer.textContent, '0y 0d');
  game.at(4700);
  assert.equal(game.timer.textContent, '0y 5d');
  game.key('Space', true);
  assert.deepEqual(game.results, []);
  game.touch();
  assert.equal(game.results[0].score, 1990);
});

test('time fades continuously from day 515 through 730, then remains invisible across years', t => {
  const game = fixture(t);
  game.click();
  game.at(800);
  const day = days => game.at(800 + days * 20_000 / 1095);
  day(515);
  assert.equal(Number(game.timer.style.opacity), 1);
  day(516);
  const firstOpacity = Number(game.timer.style.opacity);
  assert.ok(firstOpacity < 1 && firstOpacity > 0.99);
  day(622.5);
  assert.ok(Math.abs(Number(game.timer.style.opacity) - 0.5) < 0.001);
  assert.equal(game.timer.hidden, false);
  day(729);
  assert.ok(Number(game.timer.style.opacity) > 0 && Number(game.timer.style.opacity) < 0.01);
  for (const days of [730, 1095, 1460]) {
    day(days);
    assert.equal(game.timer.hidden, true);
    assert.equal(game.timer.style.opacity, '0');
    assert.equal(game.timer.textContent, '');
    assert.equal(game.timer.attributes['aria-hidden'], 'true');
  }
});

test('the third winter gives way to spring exactly 20 seconds after seating', t => {
  const game = fixture(t);
  game.key('Space');
  game.at(850);
  const spring = game.scene.sky;
  game.at(850 + 5500);
  const winter = game.scene.sky;
  assert.notEqual(winter, spring);
  game.at(850 + 19_999);
  assert.equal(game.scene.sky, winter);
  game.at(850 + 20_000);
  assert.equal(game.scene.sky, spring);
});

for (const [language, elapsed, expected, phrase] of [
  ['ja', 20_000, 0, /20\.00秒/],
  ['en', 18_750, 125, /1\.25s.*early/],
  ['fr', 21_250, 125, /1[,.]25\s*s de retard/],
]) {
  test(`stopping at ${elapsed} ms scores ${expected} centiseconds and returns the active language (${language})`, t => {
    const game = fixture(t, { lang: language });
    game.key('Enter');
    game.at(900);
    game.at(900 + elapsed);
    game.key('Enter');
    game.touch();
    assert.equal(game.results.length, 1);
    const { score, detail, details } = game.results[0];
    assert.equal(score, expected);
    assert.equal(detail, details[language]);
    assert.match(detail, phrase);
    if (expected === 0) assert.match(details.en, /Exactly on time/);
    assert.equal(game.frames.size, 0);
  });
}

test('reduced motion seats on the first frame; cleanup removes input, DOM, observation and animation', t => {
  const game = fixture(t, { reducedMotion: true });
  const standing = game.scene.bounds();
  game.key('Enter');
  game.at(16);
  assert.equal(game.button.textContent, 'Stand up');
  assert.equal(game.timer.textContent, '0y 0d');
  assert.ok(game.scene.bounds().left > standing.left);
  game.at(116);
  assert.equal(game.timer.textContent, '0y 5d');
  assert.equal(game.observed.size, 1);
  assert.equal(game.frames.size, 1);
  game.cleanup();
  assert.equal(game.stage.children.length, 0);
  assert.equal(game.observed.size, 0);
  assert.equal(game.frames.size, 0);
  for (const [target, type] of [[game.window, 'keydown'], [game.canvas, 'pointerdown'], [game.button, 'click']]) {
    assert.equal(getEventListeners(target, type).length, 0);
  }
  game.key('Space');
  game.click();
  game.touch();
  game.at(21_000);
  assert.deepEqual(game.results, []);
  assert.equal(game.frames.size, 0);
});
