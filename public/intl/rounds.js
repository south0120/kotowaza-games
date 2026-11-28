import { newGameNumbers } from './game-numbers.js';
import fr from './round-fr.js';
import bn from './round-bn.js';
import pt from './round-pt.js';
import id from './round-id.js';
import ur from './round-ur.js';
import ru from './round-ru.js';
import de from './round-de.js';

export const rounds = { fr, bn, pt, id, ur, ru, de };

export function fill(pattern, values, language) {
  const text = pattern.replace(/\{(\d+)\}/g, (_, index) => values[index]);
  return newGameNumbers(language, text);
}

export function actionText(language, key, ...values) {
  return fill(rounds[language].actions[key], values, language);
}

// These games expose a small dictionary with a result formatter alongside the labels.
export function roundCopy(game, resultKey, resultValues = (...values) => values) {
  return Object.fromEntries(Object.entries(rounds).map(([language, data]) => {
    const labels = data[game];
    const copy = {};
    for (const [key, text] of Object.entries(labels)) {
      if (key === resultKey) {
        copy[key] = (...values) => fill(text, resultValues(...values), language);
      } else if (Array.isArray(text)) {
        copy[key] = text.map(label => newGameNumbers(language, label));
      } else {
        copy[key] = newGameNumbers(language, text);
      }
    }
    return [language, copy];
  }));
}
