export function gameText(language) {
  if (language === 'en') return (_ja, en) => en;
  if (language === 'zh') return (_ja, _en, zh) => zh;
  return ja => ja;
}

export function counted(value, singular, plural = singular + 's') {
  return value + ' ' + (value === 1 ? singular : plural);
}

// Keep all result descriptions with the score so a finished game can switch languages.
export function gameResult(language, score, ja, en, zh) {
  return { score, detail: gameText(language)(ja, en, zh), details: { ja, en, zh } };
}
