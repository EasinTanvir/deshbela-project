export function isUploadedImage(image) {
  return typeof image === "string";
}

export function publicImagePath(image) {
  return image && !isUploadedImage(image) ? image.src : null;
}
