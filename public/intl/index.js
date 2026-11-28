import { catalog as fr } from './fr.js';
import { catalog as bn } from './bn.js';
import { catalog as pt } from './pt.js';
import { catalog as id } from './id.js';
import { catalog as ur } from './ur.js';
import { catalog as ru } from './ru.js';
import { catalog as de } from './de.js';
import { games as originals } from '../library.js';
import { catalog } from './catalog.js';
import { entries as asia } from './games-asia.js';
import { entries as europe } from './games-europe.js';
import { entries as americas } from './games-americas.js';

import { catalog as hi } from './hi.js';
import { catalog as es } from './es.js';
import { catalog as ar } from './ar.js';

const extraCatalogs = { hi, es, ar, fr, bn, pt, id, ur, ru, de };
const additions = [...asia, ...europe, ...americas];
const originalLanguage = {
  jp: 'ja', en: 'en', fr: 'fr', zh: 'zh', es: 'es', sw: 'sw',
  kr: 'ko', in: 'hi', de: 'de', it: 'it', br: 'pt-BR', us: 'en-US',
};

export function gamesFor(lang) {
  const translation = extraCatalogs[lang] ?? catalog[lang];
  const existing = originals.map(game => ({
    ...game, ...translation?.[game.id], originalLang: originalLanguage[game.flag],
  }));
  const fresh = additions.map(({id, flag, accent, orig, source, ...text}) => ({
    id, flag, accent, orig, source, originalLang: originalLanguage[flag], ...(extraCatalogs[lang]?.[id] ?? text[lang]),
  }));
  return [...existing.slice(0, 3), ...fresh, ...existing.slice(3)];
}
