import { cleanSpaces } from "@/lib/banglaConverter/cleanText";

export function fixBijoy(text) {
  return cleanSpaces(text)
    .replace(/([\u2020\u2021\u2030\u02c6])\1+/g, "$1")
    .replace(/ +(?=[|,;:?!])/g, "");
}
