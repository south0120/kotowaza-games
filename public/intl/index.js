import { games as originals } from '../library.js';
import { catalog } from './catalog.js';
import { entries as asia } from './games-asia.js';
import { entries as europe } from './games-europe.js';
import { entries as americas } from './games-americas.js';

const additions = [...asia, ...europe, ...americas];
const originalLanguage = {
  jp: 'ja', en: 'en', fr: 'fr', zh: 'zh', es: 'es', sw: 'sw',
  kr: 'ko', in: 'hi', de: 'de', it: 'it', br: 'pt-BR', us: 'en-US',
};

export function gamesFor(lang) {
  const existing = originals.map(game => ({
    ...game, ...catalog[lang]?.[game.id], originalLang: originalLanguage[game.flag],
  }));
  const fresh = additions.map(({id, flag, accent, orig, source, ...text}) => ({
    id, flag, accent, orig, source, originalLang: originalLanguage[flag], ...text[lang],
  }));
  return [...existing.slice(0, 3), ...fresh, ...existing.slice(3)];
}
