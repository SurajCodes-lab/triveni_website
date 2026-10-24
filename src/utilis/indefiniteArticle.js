/**
 * "a" or "an" before a place name.
 *
 * WHY THIS IS A SHARED FILE (Week 54)
 * -----------------------------------
 * Written first inside uniqueIntroGenerator.js, where two of six hero openers
 * put an article in front of a city and the site was publishing "Planning a
 * Agra to Jaipur trip?" on twelve driving guides. The taxi-fare question
 * generator then needed the same thing — "Are there surcharges on a Agra taxi?"
 * — so it lives here rather than being written twice.
 *
 * English decides this by SOUND, not spelling, which is why this is a short list
 * rather than a vowel test. The first version used a general rule — "u followed
 * by a consonant then a vowel takes *a*", meant for *university* and *unicorn* —
 * and it turned **Udaipur** into "a Udaipur", along with Ujjain and Unnao. All
 * three open on a vowel sound. Only the spellings that genuinely carry an
 * initial "yoo" are listed, plus the three h-words that go the other way.
 */

/** Spellings that begin with a "yoo" sound and therefore take "a". */
const CONSONANT_SOUNDED_VOWEL = /^(?:eu|ewe|one|uni|use|usu|usa|uti|ubi|ukr|ure|uro|uto)/i;

/** Spellings that begin with a silent h and therefore take "an". */
const VOWEL_SOUNDED_CONSONANT = /^(?:hour|honest|heir)/i;

/**
 * @param {string} word  the word that will follow the article
 * @returns {'a'|'an'}
 */
/**
 * An initialism is read letter by letter, so the article follows the LETTER's
 * sound, not the word's spelling: "an SUV" (ess), "an MUV" (em), "an FIR" (ef).
 * Caught when the cab-service generator produced "a suv".
 *
 * F, H, L, M, N, R, S and X are the letters whose names open on a vowel.
 */
const INITIALISM = /^[A-Z]{2,5}$/;
const VOWEL_SOUNDED_LETTER = /^[FHLMNRSX]/;

export function articleFor(word) {
  const w = String(word || '').trim();
  if (!w) return 'a';
  if (INITIALISM.test(w)) return VOWEL_SOUNDED_LETTER.test(w) ? 'an' : 'a';
  if (VOWEL_SOUNDED_CONSONANT.test(w)) return 'an';
  if (CONSONANT_SOUNDED_VOWEL.test(w)) return 'a';
  return /^[aeiou]/i.test(w) ? 'an' : 'a';
}

/** The article and the word together: articled('Agra') -> "an Agra" */
export function articled(word) {
  return `${articleFor(word)} ${word}`;
}

export default articleFor;
