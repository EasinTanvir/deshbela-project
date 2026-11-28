import { readImageUpload } from "@/lib/imageUpload";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function checkMediaForm(formData) {
  const values = { altText: readText(formData, "altText"), caption: readText(formData, "caption") };

  const errors = {};
  if (values.altText.length < 5) errors.altText = "Please describe what the photo shows.";
  else if (values.altText.length > 150) errors.altText = "Please keep this under 150 letters.";
  if (values.caption.length > 200) errors.caption = "Please keep the caption under 200 letters.";

  const upload = await readImageUpload(formData.get("file"));
  if (upload.error) errors.file = upload.error;

  return { values, errors, upload };
}
