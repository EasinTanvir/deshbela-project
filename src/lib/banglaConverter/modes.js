import { toBijoy, toUnicode } from "@/lib/banglaConverter/convert";
import { fixBijoy } from "@/lib/banglaConverter/fixBijoy";
import { fixUnicode } from "@/lib/banglaConverter/fixUnicode";

export const CONVERTER_MODES = [
  {
    id: "unicode-to-bijoy",
    label: "Unicode to Bijoy",
    inputLabel: "Unicode text",
    outputLabel: "Bijoy text",
    inputPlaceholder: "বাংলা লেখা এখানে লিখুন বা পেস্ট করুন",
    note: "English words, numbers and punctuation stay as they are. Use a Bijoy font such as SutonnyMJ to read the result.",
    run: toBijoy,
  },
  {
    id: "bijoy-to-unicode",
    label: "Bijoy to Unicode",
    inputLabel: "Bijoy text",
    outputLabel: "Unicode text",
    inputPlaceholder: "Paste Bijoy text here, for example evsjv‡`k",
    note: "Bijoy and English both use English letters, so an English word inside Bijoy text is read as Bijoy. Bangla already in Unicode is kept.",
    run: toUnicode,
  },
  {
    id: "fix-unicode",
    label: "Fix Unicode",
    inputLabel: "Broken Unicode text",
    outputLabel: "Fixed Unicode text",
    inputPlaceholder: "Paste Unicode text with broken vowel signs or spaces",
    note: "Fixes vowel signs in the wrong order, split ো and ৌ, split ড়, ঢ়, য়, ৎ, extra joiners, doubled signs and odd spaces.",
    run: fixUnicode,
  },
  {
    id: "fix-bijoy",
    label: "Fix Bijoy",
    inputLabel: "Messy Bijoy text",
    outputLabel: "Fixed Bijoy text",
    inputPlaceholder: "Paste Bijoy text with extra spaces or doubled signs",
    note: "Removes hidden characters, odd spaces, doubled vowel signs and spaces before punctuation.",
    run: fixBijoy,
  },
];

export function findMode(id) {
  return CONVERTER_MODES.find((mode) => mode.id === id) || CONVERTER_MODES[0];
}
