const WIDTH = 1080;
const PHOTO_HEIGHT = 640;
const PANEL_HEIGHT = 520;
const PADDING = 64;

export function sameSiteImage(image) {
  if (!image) return null;
  if (typeof image === "object") return image.src;
  if (image.startsWith("data:") || image.startsWith("/")) return image;
  return `/_next/image?url=${encodeURIComponent(image)}&w=1080&q=85`;
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function themeValue(name) {
  return getComputedStyle(document.body).getPropertyValue(name).trim();
}

function drawCover(context, image, x, y, width, height) {
  const scale = Math.max(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function splitLines(context, text, maxWidth) {
  const lines = [];
  let line = "";
  text.split(/\s+/).forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function drawLogo(context, logo, siteName, colors) {
  const boxHeight = 72;
  context.font = `bold 34px ${colors.serif}`;
  const logoWidth = logo ? (logo.width / logo.height) * 44 : context.measureText(siteName).width;
  const boxWidth = logoWidth + 40;
  const x = WIDTH - boxWidth - 32;

  context.fillStyle = colors.paper;
  context.fillRect(x, 32, boxWidth, boxHeight);

  if (logo) {
    context.drawImage(logo, x + 20, 32 + 14, logoWidth, 44);
  } else {
    context.fillStyle = colors.brand;
    context.textBaseline = "middle";
    context.fillText(siteName, x + 20, 32 + boxHeight / 2);
  }
}

function drawTitle(context, title, colors) {
  let size = 64;
  context.font = `bold ${size}px ${colors.serif}`;
  let lines = splitLines(context, title, WIDTH - PADDING * 2);
  while (lines.length > 4 && size > 36) {
    size -= 4;
    context.font = `bold ${size}px ${colors.serif}`;
    lines = splitLines(context, title, WIDTH - PADDING * 2);
  }

  const lineHeight = size * 1.35;
  const shown = lines.slice(0, 4);
  const top = PHOTO_HEIGHT + (PANEL_HEIGHT - 80 - shown.length * lineHeight) / 2;

  context.fillStyle = colors.title;
  context.textAlign = "center";
  context.textBaseline = "top";
  shown.forEach((line, index) => context.fillText(line, WIDTH / 2, top + index * lineHeight));
}

export async function drawPhotoCard(canvas, { image, logoUrl, siteName, title, date }) {
  await document.fonts.ready;
  const [photo, logo] = await Promise.all([loadImage(sameSiteImage(image)), loadImage(sameSiteImage(logoUrl))]);

  const colors = {
    ink: themeValue("--color-ink"),
    paper: themeValue("--color-paper"),
    brand: themeValue("--color-brand"),
    surface: themeValue("--color-surface"),
    title: themeValue("--color-article-card-title"),
    serif: themeValue("--font-serif"),
    sans: themeValue("--font-sans"),
  };

  canvas.width = WIDTH;
  canvas.height = PHOTO_HEIGHT + PANEL_HEIGHT;
  const context = canvas.getContext("2d");

  context.fillStyle = colors.surface;
  context.fillRect(0, 0, WIDTH, PHOTO_HEIGHT);
  if (photo) drawCover(context, photo, 0, 0, WIDTH, PHOTO_HEIGHT);

  context.fillStyle = colors.brand;
  context.fillRect(0, PHOTO_HEIGHT, WIDTH, 10);
  context.fillStyle = colors.ink;
  context.fillRect(0, PHOTO_HEIGHT + 10, WIDTH, PANEL_HEIGHT - 10);

  drawLogo(context, logo, siteName, colors);
  drawTitle(context, title, colors);

  context.font = `28px ${colors.sans}`;
  context.fillStyle = colors.paper;
  context.textAlign = "right";
  context.textBaseline = "alphabetic";
  context.fillText(date, WIDTH - PADDING, PHOTO_HEIGHT + PANEL_HEIGHT - 48);

  context.textAlign = "left";
  context.fillText(siteName, PADDING, PHOTO_HEIGHT + PANEL_HEIGHT - 48);
}
