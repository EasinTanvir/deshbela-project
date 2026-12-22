import { confirmImage } from "@/lib/imageStorage";

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function checkUploadedPhoto(formData) {
  const values = {
    file: readText(formData, "url"),
    altText: readText(formData, "altText"),
    caption: readText(formData, "caption"),
    sizeBytes: Number(readText(formData, "sizeBytes")) || 0,
  };

  if (values.altText.length < 5) return { error: "Please describe what the photo shows." };
  if (values.altText.length > 150) return { error: "Please keep the photo description under 150 letters." };
  if (values.caption.length > 200) return { error: "Please keep the caption under 200 letters." };
  if (values.sizeBytes > MAX_IMAGE_BYTES) return { error: "The photo is too big. Please choose one under 2 MB." };
  if (!(await confirmImage(values.file))) return { error: "The photo upload could not be found. Please upload it again." };

  return { values };
}
