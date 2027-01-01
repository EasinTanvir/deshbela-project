const WIDTH = 1080;
const PHOTO_HEIGHT = 700;
const LINE_HEIGHT = 12;
const PANEL_HEIGHT = 460;
const PADDING = 56;
const FOOTER_SPACE = 110;

export function sameSiteImage(image) {
  if (!image) return null;
  if (typeof image === "object") return image.src;
  if (image.startsWith("data:") || image.startsWith("/")) return image;
  return `/_next/image?url=${encodeURIComponent(image)}&w=1080&q=75`;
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

function drawBadge(context, x, y, width, height, colors) {
  context.fillStyle = colors.paper;
  context.beginPath();
  context.roundRect(x, y, width, height, 14);
  context.fill();
}

function withoutWhite(logo, width, height) {
  const layer = document.createElement("canvas");
  layer.width = width;
  layer.height = height;
  const layerContext = layer.getContext("2d");
  layerContext.drawImage(logo, 0, 0, width, height);
  const pixels = layerContext.getImageData(0, 0, width, height);
  const data = pixels.data;
  for (let index = 0; index < data.length; index += 4) {
    const lightest = Math.min(data[index], data[index + 1], data[index + 2]);
    if (lightest > 200) data[index + 3] = Math.round(data[index + 3] * Math.max(0, (245 - lightest) / 45));
  }
  layerContext.putImageData(pixels, 0, 0);
  return layer;
}

function drawLogo(context, logo) {
  const logoHeight = 130;
  const logoWidth = Math.round(Math.min((logo.width / logo.height) * logoHeight, 520));
  context.drawImage(withoutWhite(logo, logoWidth, logoHeight), WIDTH - logoWidth - 36, 32);
}

function drawSiteName(context, siteName, colors) {
  const name = siteName.toUpperCase();
  context.font = `italic 900 46px ${colors.sans}`;
  const textWidth = context.measureText(name).width;
  const boxWidth = textWidth + 56;
  const boxHeight = 96;
  const x = WIDTH - boxWidth - 32;
  const y = 32;

  drawBadge(context, x, y, boxWidth, boxHeight, colors);

  context.fillStyle = colors.panel;
  context.textAlign = "left";
  context.textBaseline = "alphabetic";
  context.fillText(name, x + 28, y + 58);

  context.strokeStyle = colors.line;
  context.lineWidth = 5;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(x + 40, y + 74);
  context.quadraticCurveTo(x + boxWidth / 2, y + 86, x + boxWidth - 28, y + 68);
  context.stroke();
}

function drawTitle(context, title, colors) {
  const top = PHOTO_HEIGHT + LINE_HEIGHT;
  const space = PANEL_HEIGHT - FOOTER_SPACE;
  let size = 66;
  context.font = `bold ${size}px ${colors.sans}`;
  let lines = splitLines(context, title, WIDTH - PADDING * 2);
  while (lines.length > 3 && size > 40) {
    size -= 4;
    context.font = `bold ${size}px ${colors.sans}`;
    lines = splitLines(context, title, WIDTH - PADDING * 2);
  }

  const lineHeight = size * 1.3;
  const shown = lines.slice(0, 4);
  const start = top + (space - shown.length * lineHeight) / 2;

  context.fillStyle = colors.paper;
  context.textAlign = "center";
  context.textBaseline = "top";
  shown.forEach((line, index) => context.fillText(line, WIDTH / 2, start + index * lineHeight));
}

function drawGlobe(context, x, y, size) {
  const radius = size / 2;
  context.beginPath();
  context.arc(x + radius, y + radius, radius, 0, Math.PI * 2);
  context.moveTo(x, y + radius);
  context.lineTo(x + size, y + radius);
  context.moveTo(x + radius, y);
  context.ellipse(x + radius, y + radius, radius * 0.45, radius, 0, -Math.PI / 2, Math.PI * 1.5);
  context.stroke();
}

function drawCalendar(context, x, y, size) {
  context.strokeRect(x, y + size * 0.15, size, size * 0.85);
  context.fillRect(x, y + size * 0.15, size, size * 0.25);
  context.beginPath();
  context.moveTo(x + size * 0.28, y);
  context.lineTo(x + size * 0.28, y + size * 0.25);
  context.moveTo(x + size * 0.72, y);
  context.lineTo(x + size * 0.72, y + size * 0.25);
  context.stroke();
}

function drawFooter(context, website, date, colors) {
  const iconSize = 32;
  const baseline = PHOTO_HEIGHT + LINE_HEIGHT + PANEL_HEIGHT - 52;
  const iconTop = baseline - iconSize + 4;

  context.font = `30px ${colors.sans}`;
  context.fillStyle = colors.paper;
  context.strokeStyle = colors.paper;
  context.lineWidth = 3;
  context.textBaseline = "alphabetic";

  drawGlobe(context, PADDING, iconTop, iconSize);
  context.textAlign = "left";
  context.fillText(website, PADDING + iconSize + 14, baseline);

  context.textAlign = "right";
  context.fillText(date, WIDTH - PADDING, baseline);
  const dateWidth = context.measureText(date).width;
  drawCalendar(context, WIDTH - PADDING - dateWidth - iconSize - 14, iconTop, iconSize);
}

function websiteOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

export async function drawPhotoCard(canvas, { image, logoUrl, siteName, title, date, url }) {
  await document.fonts.ready;
  const [photo, logo] = await Promise.all([loadImage(sameSiteImage(image)), loadImage(sameSiteImage(logoUrl))]);

  const colors = {
    paper: themeValue("--color-paper"),
    surface: themeValue("--color-surface"),
    panel: themeValue("--color-article-card-panel"),
    line: themeValue("--color-article-card-line"),
    sans: themeValue("--font-sans"),
  };

  canvas.width = WIDTH;
  canvas.height = PHOTO_HEIGHT + LINE_HEIGHT + PANEL_HEIGHT;
  const context = canvas.getContext("2d");

  context.fillStyle = colors.surface;
  context.fillRect(0, 0, WIDTH, PHOTO_HEIGHT);
  if (photo) drawCover(context, photo, 0, 0, WIDTH, PHOTO_HEIGHT);

  context.fillStyle = colors.line;
  context.fillRect(0, PHOTO_HEIGHT, WIDTH, LINE_HEIGHT);
  context.fillStyle = colors.panel;
  context.fillRect(0, PHOTO_HEIGHT + LINE_HEIGHT, WIDTH, PANEL_HEIGHT);

  if (logo) drawLogo(context, logo);
  else drawSiteName(context, siteName, colors);
  drawTitle(context, title, colors);
  drawFooter(context, websiteOf(url), date, colors);
}
