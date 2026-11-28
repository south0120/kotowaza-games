import { playPhrases } from './play-a-extra.js';

const addedLanguages = ['hi', 'es', 'ar'];
const digitSets = { hi: '०१२३४५६७८९', ar: '٠١٢٣٤٥٦٧٨٩' };

// Keep signed scores, fractions and decimal times in reading order inside Arabic text.
export function gameNumbers(language, text) {
  const digits = digitSets[language];
  if (!digits) return language === 'es' ? String(text).replace(/(\d)\.(?=\d)/g, '$1,') : text;
  return String(text).replace(/[+−-]?\d+(?:\.\d+)?(?:\s*\/\s*[+−-]?\d+(?:\.\d+)?)*/g, raw => {
    const value = raw.replace(/\d/g, c => digits[Number(c)]);
    return language === 'ar' ? '\u2066' + value.replace('.', '٫') + '\u2069' : value;
  });
}

export function gameText(language) {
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
export function gameResult(language, score, ja, en, zh, hi, es, ar) {
  const details = { ja, en, zh, hi: gameNumbers('hi', hi), es: gameNumbers('es', es), ar: gameNumbers('ar', ar) };
  return { score, detail: details[language] ?? ja, details };
}
