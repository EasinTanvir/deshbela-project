import { cleanSpaces } from "@/lib/banglaConverter/cleanText";

const CONSONANT = "[\\u0995-\\u09B9\\u09CE\\u09DC\\u09DD\\u09DF]";
const CLUSTER = `(?:${CONSONANT}\\u09CD)*${CONSONANT}`;
const NOT_BENGALI_BEFORE = "(?<![\\u0980-\\u09FF])";

const prebaseO = new RegExp(`${NOT_BENGALI_BEFORE}\\u09C7(${CLUSTER})\\u09BE`, "g");
const prebaseAu = new RegExp(`${NOT_BENGALI_BEFORE}\\u09C7(${CLUSTER})\\u09D7`, "g");
const prebaseKar = new RegExp(`${NOT_BENGALI_BEFORE}([\\u09BF\\u09C7\\u09C8])(${CLUSTER})`, "g");

export function fixUnicode(text) {
  return cleanSpaces(text)
    .replace(/\u09A4\u09CD\u200d/g, "\u09CE")
    .replace(/(\u09B0)\u200d(?=\u09CD\u09AF)/g, "$1\u0001")
    .replace(/[\u200c\u200d]/g, "")
    .replace(/\u0001/g, "\u200d")
    .replace(/\u09A1\u09BC/g, "\u09DC")
    .replace(/\u09A2\u09BC/g, "\u09DD")
    .replace(/\u09AF\u09BC/g, "\u09DF")
    .replace(/\u0985\u09BE/g, "\u0986")
    .replace(prebaseO, "$1\u09CB")
    .replace(prebaseAu, "$1\u09CC")
    .replace(prebaseKar, "$2$1")
    .replace(/\u09C7\u09BE/g, "\u09CB")
    .replace(/\u09C7\u09D7/g, "\u09CC")
    .replace(/([\u09BE-\u09CC\u09D7\u09CD])\1+/g, "$1")
    .replace(/(\u09CD) +(?=[\u0995-\u09B9])/g, "$1")
    .replace(/ +(?=[\u0964,;:?!])/g, "")
    .replace(/([\u0964,;?!])(?=[\u0985-\u09DF])/g, "$1 ")
    .replace(/(?<=[\u0980-\u09FF]) *\|(?=\s|$)/g, "\u0964");
}
