/** Search results cut descriptions at about 160 characters: end at a sentence, or at a word with an ellipsis. */
export function metaDescription(text: string, max = 165): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '));
  if (sentence >= 90) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]+$/, '').trim()}…`;
}
