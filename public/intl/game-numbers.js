const bengaliDigits = '০১২৩৪৫৬৭৮৯';
const urduDigits = '۰۱۲۳۴۵۶۷۸۹';
const commaDecimal = new Set(['de', 'fr', 'id', 'pt', 'ru']);
const numberPart = '[+−-]?[0-9۰-۹]+(?:[.٫][0-9۰-۹]+)?';
const urduExpression = new RegExp(numberPart + '(?:[ \\t]*/[ \\t]*' + numberPart + ')*(?:[%٪])?', 'g');
const isolatedUrduNumber = new RegExp('[\u2066\u2068](' + urduExpression.source + ')\u2069', 'g');

function replaceDigits(text, digits) {
  return text.replace(/\d/g, digit => digits[digit]);
}

// Format the displayed string, preserving decimal places chosen by the game.
export function newGameNumbers(language, text) {
  if (commaDecimal.has(language)) return String(text).replace(/(\d)\.(?=\d)/g, '$1,');
  if (language === 'bn') return replaceDigits(String(text), bengaliDigits);
  if (language !== 'ur') return text;

  // A finished message may contain formatted amounts from an earlier prompt.
  // Rejoin those amounts before isolating complete signed values and ratios.
  return String(text).replace(isolatedUrduNumber, '$1').replace(urduExpression, amount =>
    '\u2066' + replaceDigits(amount, urduDigits).replaceAll('.', '٫') + '\u2069');
}

// The original games already have their own Hindi, Spanish, and Arabic number styles.
const originalDigits = { hi: '०१२३४५६७८९', ar: '٠١٢٣٤٥٦٧٨٩' };
export function gameNumbers(language, text) {
  if (language === 'es') return String(text).replace(/(\d)\.(?=\d)/g, '$1,');
  const digits = originalDigits[language];
  if (!digits) return newGameNumbers(language, text);
  return String(text).replace(/[+−-]?\d+(?:\.\d+)?(?:\s*\/\s*[+−-]?\d+(?:\.\d+)?)*/g, amount => {
    const value = replaceDigits(amount, digits);
    return language === 'ar' ? '\u2066' + value.replace('.', '٫') + '\u2069' : value;
  });
}
