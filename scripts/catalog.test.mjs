import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { gamesFor } from '../public/intl/index.js';
import { initialLanguage, languageTags, ui } from '../public/intl/ui.js';
import { entries as asia } from '../public/intl/games-asia.js';
import { entries as europe } from '../public/intl/games-europe.js';
import { entries as americas } from '../public/intl/games-americas.js';
import { isRtl } from '../public/intl/direction.js';
import { gameResult, gameText } from '../public/intl/play-a.js';
import { playPhrases } from '../public/intl/play-a-extra.js';
import { playText } from '../public/intl/play-b.js';
import { hi as existingGameCopy } from '../public/intl/play-b-hi.js';
import { rounds } from '../public/intl/rounds.js';
import worker from '../worker.js';

const languageOrder = ['en', 'zh', 'hi', 'es', 'ar', 'fr', 'bn', 'pt', 'id', 'ur', 'ru', 'de', 'ja'];
const newLanguages = ['fr', 'bn', 'pt', 'id', 'ur', 'ru', 'de'];
const catalogFields = ['title', 'country', 'genre', 'time', 'hero', 'how', 'key', 'score', 'reading', 'meaning', 'example'];

function checkTemplate(actual, reference, path) {
  if (typeof reference === 'string') {
    assert.equal(typeof actual, 'string', path);
    assert.ok(actual.trim(), path);
    const slots = text => (text.match(/\{\d+\}/g) ?? []).sort();
    assert.deepEqual(slots(actual), slots(reference), path + ' placeholders');
    return;
  }
  assert.ok(actual && typeof actual === 'object', path);
  assert.equal(Array.isArray(actual), Array.isArray(reference), path);
  assert.deepEqual(Object.keys(actual).sort(), Object.keys(reference).sort(), path + ' keys');
  for (const key of Object.keys(reference)) checkTemplate(actual[key], reference[key], path + '.' + key);
}

test('all languages share game IDs, original proverbs, and playable assets', async () => {
  const base = gamesFor('ja');
  const ids = base.map(game => game.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const lang of Object.keys(ui)) {
    const games = gamesFor(lang);
    assert.deepEqual(games.map(game => game.id), ids);
    for (const [index, game] of games.entries()) {
      assert.equal(game.orig, base[index].orig);
      assert.equal(game.originalLang, base[index].originalLang);
      assert.equal(game.source, base[index].source);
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

test('the language picker uses the requested order and language tags', async () => {
  const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
  const select = html.match(/<select\b[^>]*\bid="language"[^>]*>([\s\S]*?)<\/select>/);
  assert.ok(select, 'language selector');
  const options = [...select[1].matchAll(/<option\b([^>]*)>([^<]+)<\/option>/g)].map(([, attrs, label]) => {
    assert.ok(label.trim(), 'visible language name');
    return [attrs.match(/\bvalue="([^"]+)"/)?.[1], attrs.match(/\blang="([^"]+)"/)?.[1]];
  });
  assert.deepEqual(Object.keys(languageTags), languageOrder);
  assert.deepEqual(options, languageOrder.map(lang => [lang, languageTags[lang]]));
  assert.deepEqual(Object.keys(ui).sort(), [...languageOrder].sort());
  assert.deepEqual(languageOrder.filter(isRtl), ['ar', 'ur']);
});

test('regional and script tags work in links, preferences, and saved settings', () => {
  const tags = ['en-GB','zh-Hans-CN','hi-IN','es-MX','ar-EG','fr-CA','bn-BD','pt-BR','id-ID','ur-PK','ru-RU','de-CH','ja-JP'];
  for (const [i, tag] of tags.entries()) {
    const expected = languageOrder[i];
    assert.equal(initialLanguage(tag.toUpperCase(), 'ja', ['en']), expected, 'link ' + tag);
    assert.equal(initialLanguage(null, tag, ['en']), expected, 'saved ' + tag);
    assert.equal(initialLanguage('unknown', '', ['unavailable', tag]), expected, 'browser ' + tag);
  }
});

test('each locale has the complete UI, including its formatters', () => {
  for (const lang of languageOrder) {
    assert.deepEqual(Object.keys(ui[lang]).sort(), Object.keys(ui.en).sort(), lang);
    for (const [key, english] of Object.entries(ui.en)) {
      const entry = ui[lang][key];
      assert.equal(typeof entry, typeof english, lang + '.' + key);
      const text = typeof entry === 'function' ? entry(2, 20) : entry;
      assert.ok(typeof text === 'string' && text.trim(), lang + '.' + key);
    }
  }
});

test('standalone locale catalogs cover every game without falling back to Japanese', async () => {
  const english = new Map(gamesFor('en').map(game => [game.id, game]));
  const ids = [...english.keys()].sort();
  for (const lang of ['hi', 'es', 'ar', ...newLanguages]) {
    const { catalog } = await import('../public/intl/' + lang + '.js');
    assert.deepEqual(Object.keys(catalog).sort(), ids, lang);
    for (const game of gamesFor(lang)) {
      assert.notEqual(game.how, english.get(game.id).how, lang + '.' + game.id + '.how');
      assert.notEqual(game.meaning, english.get(game.id).meaning, lang + '.' + game.id + '.meaning');
      for (const key of catalogFields) {
        const text = catalog[game.id][key];
        const path = lang + '.' + game.id + '.' + key;
        assert.ok(typeof text === 'string' && text.trim(), path);
        assert.equal(game[key], text, path);
      }
    }
  }
});

test('round language packs share keys, array entries, and interpolation slots', () => {
  assert.deepEqual(Object.keys(rounds).sort(), [...newLanguages].sort());
  const fixedKeys = Object.keys(playPhrases).sort();
  // The legacy mini-games expose English templates through their normal text formatter.
  const markers = ['{0}', '{1}', '{2}', '{3}'];
  const englishGames = Object.fromEntries(Object.entries(existingGameCopy).map(([game, copy]) => {
    const english = playText(game, 'en');
    return [game, Object.fromEntries(Object.keys(copy).map(key => [key, english(key, ...markers)]))];
  }));
  const groups = ['fixed', 'actions', ...Object.keys(englishGames), ...[...asia, ...europe, ...americas].map(game => game.id)];
  assert.deepEqual(Object.keys(rounds.fr).sort(), groups.sort());
  for (const [lang, pack] of Object.entries(rounds)) {
    checkTemplate(pack, rounds.fr, lang);
    assert.deepEqual(Object.keys(pack.fixed).sort(), fixedKeys, lang + '.fixed');
    for (const [id, english] of Object.entries(englishGames)) {
      checkTemplate(pack[id], english, lang + '.' + id);
    }
  }
});

test('a completed score can show its original counts in every result language', () => {
  const formats = ['JA 67', 'EN 67', 'ZH 67', 'HI 67', 'ES 67', 'AR 67'];
  const eye = gameResult('ru', 67, 'eyeResult', [67], ...formats);
  const tails = playText('tails', 'ur').result('result', 3, 8);
  for (const [result, selected] of [[eye, 'ru'], [tails, 'ur']]) {
    assert.equal(result.detail, result.details[selected]);
    assert.deepEqual(Object.keys(result.details).sort(), [...languageOrder].sort());
  }
  assert.equal(eye.score, 67);
  const nativeCounts = { bn: ['৬৭', '৩', '৮'], ur: ['۶۷', '۳', '۸'] };
  for (const lang of newLanguages) {
    const [score, correct, total] = nativeCounts[lang] ?? ['67', '3', '8'];
    assert.equal(eye.details[lang], gameText(lang).withValues('eyeResult', [67]));
    assert.ok(eye.details[lang].includes(score), lang + ' eye score');
    assert.equal(tails.details[lang], playText('tails', lang)('result', 3, 8));
    assert.ok(tails.details[lang].includes(correct) && tails.details[lang].includes(total), lang + ' tails score');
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
