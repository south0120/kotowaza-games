import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import test from 'node:test';
import { gamesFor } from '../public/intl/index.js';
import { initialLanguage, languageTags, ui } from '../public/intl/ui.js';
import { entries as asia } from '../public/intl/games-asia.js';
import { entries as europe } from '../public/intl/games-europe.js';
import { entries as americas } from '../public/intl/games-americas.js';
import worker from '../worker.js';

test('all languages share game IDs, original proverbs, and playable assets', async () => {
  const base = gamesFor('ja');
  const ids = base.map(game => game.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const lang of Object.keys(ui)) {
    const games = gamesFor(lang);
    assert.deepEqual(games.map(game => game.id), ids);
    for (const [index, game] of games.entries()) {
      assert.equal(game.orig, base[index].orig);
      for (const key of ['country','title','genre','time','how','key','score','meaning','example','reading','source']) {
        assert.ok(game[key]?.trim(), lang+' / '+game.id+' / '+key);
      }
    }
  }
  for (const id of ids) {
    await access(new URL('../public/art/'+id+'.png', import.meta.url));
    assert.equal(typeof (await import('../public/games/'+id+'.js')).mount, 'function');
  }
});

test('a valid link language takes priority, then a saved language, then browser languages', () => {
  assert.equal(initialLanguage('zh-Hans', 'en', ['ja']), 'zh');
  assert.equal(initialLanguage(null, 'ja', ['en']), 'ja');
  assert.equal(initialLanguage('unsupported', null, ['it','en-GB']), 'en');
  assert.equal(initialLanguage(null, null, []), 'ja');
});

test('language choices resolve regional tags and expose all interface strings', () => {
  const baseKeys = Object.keys(ui.en).sort();
  assert.deepEqual(Object.keys(languageTags).sort(), Object.keys(ui).sort());
  for (const [tag, expected] of [['hi-IN','hi'], ['es-MX','es'], ['ar-EG','ar']]) {
    assert.equal(initialLanguage(null, null, [tag]), expected);
    assert.equal(initialLanguage(tag, 'ja', ['en']), expected);
    assert.deepEqual(Object.keys(ui[expected]).sort(), baseKeys);
    for (const key of baseKeys) {
      assert.equal(typeof ui[expected][key], typeof ui.en[key], expected + ' / ' + key);
    }
    for (const game of gamesFor(expected)) {
      const english = gamesFor('en').find(item => item.id === game.id);
      assert.notEqual(game.how, english.how, expected + ' / ' + game.id + ' instructions');
      assert.notEqual(game.meaning, english.meaning, expected + ' / ' + game.id + ' proverb');
    }
  }
});

test('the leaderboard accepts the maximum attainable score of each new game', async () => {
  const db = { prepare() { return {bind() { return {}; }}; }, async batch() { return [{},{},{results:[]}]; } };
  for (const {id, ceiling} of [...asia, ...europe, ...americas]) {
    const post = score => worker.fetch(new Request('https://example.test/api/scores', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({game:id, score, name:'Test', player:'792de469-0983-4b39-acca-e53383be96ef'}),
    }), {DB:db});
    assert.equal((await post(ceiling)).status, 200, id);
    assert.equal((await post(ceiling + 1)).status, 400, id);
  }
});
