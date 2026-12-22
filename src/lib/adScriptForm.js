import { AD_SCRIPT_PAGES, AD_SCRIPT_SIZES } from "@/constants/adScriptOptions";

const MAX_CODE_LENGTH = 20000;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function readAdScriptForm(formData) {
  const pages = formData.getAll("pages").filter((page) => AD_SCRIPT_PAGES.some((option) => option.value === page));

  return {
    name: readText(formData, "name"),
    code: readText(formData, "code").replace(/\r\n/g, "\n"),
    size: readText(formData, "size"),
    pages: pages.includes("all") ? ["all"] : pages,
    status: formData.get("isActive") === "on" ? "ACTIVE" : "PAUSED",
  };
}

export function checkAdScript(values) {
  const errors = {};

  if (values.name.length < 3) errors.name = "Please give the script a name of at least 3 letters.";
  else if (values.name.length > 80) errors.name = "Please keep the name under 80 letters.";

  if (!AD_SCRIPT_SIZES.some((size) => size.value === values.size)) errors.size = "Please choose an ad space size.";
  if (values.pages.length === 0) errors.pages = "Please choose at least one page.";

  if (values.code.length < 10) errors.code = "Please paste the ad code from the ad network.";
  else if (values.code.length > MAX_CODE_LENGTH) errors.code = `Please keep the code under ${MAX_CODE_LENGTH} letters.`;

  return errors;
}
