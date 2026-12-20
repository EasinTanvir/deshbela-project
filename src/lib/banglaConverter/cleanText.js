const INVISIBLE = /[\u200b\u200e\u200f\u2060\ufeff]/g;
const SPACE_LIKE = /[\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/g;

export function cleanSpaces(text) {
  return text
    .replace(INVISIBLE, "")
    .replace(SPACE_LIKE, " ")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/ +\n/g, "\n")
    .replace(/\n +/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
