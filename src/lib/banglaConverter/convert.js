import { bijoyToUnicode, convertMixedToUnicode, isUnicode, unicodeToBijoy } from "@abdalgolabs/ansi-unicode-converter/dist/core.js";

export function toBijoy(text) {
  return unicodeToBijoy(text);
}

export function toUnicode(text) {
  return isUnicode(text) ? convertMixedToUnicode(text) : bijoyToUnicode(text);
}
