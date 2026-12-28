import { AD_COUNTS, AD_GAPS, findAdPage } from "@/constants/adScriptOptions";

const MAX_CODE_LENGTH = 20000;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function readAdScriptForm(formData) {
  const position = readText(formData, "position");
  const inText = position === "in-text";

  return {
    name: readText(formData, "name"),
    code: readText(formData, "code").replace(/\r\n/g, "\n"),
    page: readText(formData, "page"),
    position,
    adCount: inText ? Number(readText(formData, "adCount")) : 1,
    everyParagraphs: inText ? Number(readText(formData, "everyParagraphs")) : 1,
    status: formData.get("isActive") === "on" ? "ACTIVE" : "PAUSED",
  };
}

export function checkAdScript(values) {
  const errors = {};
  const page = findAdPage(values.page);

  if (values.name.length < 3) errors.name = "Please give the script a name of at least 3 letters.";
  else if (values.name.length > 80) errors.name = "Please keep the name under 80 letters.";

  if (!page) errors.page = "Please choose a page.";
  else if (!page.positions.includes(values.position)) errors.position = "Please choose where on the page the ad shows.";

  if (!AD_COUNTS.includes(values.adCount)) errors.adCount = "Please choose from 1 to 5 ads.";
  if (!AD_GAPS.some((gap) => gap.value === values.everyParagraphs)) errors.everyParagraphs = "Please choose how often the ad shows.";

  if (values.code.length < 10) errors.code = "Please paste the ad code from the ad network.";
  else if (values.code.length > MAX_CODE_LENGTH) errors.code = `Please keep the code under ${MAX_CODE_LENGTH} letters.`;

  return errors;
}
