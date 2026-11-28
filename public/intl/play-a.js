import { rounds, actionText } from './rounds.js';
import { gameNumbers } from './game-numbers.js';
import { playPhrases } from './play-a-extra.js';

export { gameNumbers };

const addedLanguages = ['hi', 'es', 'ar'];

export function gameText(language) {
  const fixed = rounds[language]?.fixed;
  const active = fixed ? (_ja, en) => gameNumbers(language, fixed[en]) : originalText(language);
  active.withValues = (key, values, ...originals) => fixed
    ? actionText(language, key, ...values)
    : active(...originals);
  return active;
}

function originalText(language) {
  if (language === 'en') return (_ja, en) => en;
  if (language === 'zh') return (_ja, _en, zh) => zh;
  const index = addedLanguages.indexOf(language);
  if (index < 0) return ja => ja;
  return (_ja, en, _zh, ...forms) => {
    const text = (forms.length ? forms : playPhrases[en])?.[index] ?? en;
    return gameNumbers(language, text);
  };
}

export function counted(value, singular, plural = singular + 's') {
  return value + ' ' + (value === 1 ? singular : plural);
}

// Keep all result descriptions with the score so a finished game can switch languages.
export function gameResult(language, score, key, values, ja, en, zh, hi, es, ar) {
  const details = { ja, en, zh, hi: gameNumbers('hi', hi), es: gameNumbers('es', es), ar: gameNumbers('ar', ar) };
  for (const locale of Object.keys(rounds)) {
    const slots = typeof values === 'function' ? values(locale) : values;
    details[locale] = actionText(locale, key, ...slots);
  }
  return { score, detail: details[language] ?? ja, details };
}
