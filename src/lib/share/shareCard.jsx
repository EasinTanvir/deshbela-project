import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { isStoredImage } from "@/lib/imageStorage";

export const SHARE_SIZE = { width: 1200, height: 630 };
export const SHARE_TYPE = "image/png";

const COLORS = { brand: "#b3122a", ink: "#1c1c1c", muted: "#666666", line: "#dddddd", paper: "#ffffff" };

const PHOTO_TYPES = ["image/jpeg", "image/png"];

async function loadFonts() {
  const fontsDir = path.join(process.cwd(), "src", "assets", "fonts");
  const [normal, bold] = await Promise.all([
    readFile(path.join(fontsDir, "SolaimanLipi-normal.ttf")),
    readFile(path.join(fontsDir, "SolaimanLipi-bold.ttf")),
  ]);
  return [
    { name: "Solaiman", data: normal, weight: 400, style: "normal" },
    { name: "Solaiman", data: bold, weight: 700, style: "normal" },
  ];
}

async function loadPhoto(image) {
  if (!isStoredImage(image)) return null;

  try {
    const response = await fetch(image);
    const type = response.headers.get("content-type");
    if (!response.ok || !PHOTO_TYPES.includes(type)) return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    return `data:${type};base64,${bytes.toString("base64")}`;
  } catch {
    return null;
  }
}

function clip(text, limit) {
  return text.length > limit ? `${text.slice(0, limit - 1).trim()}…` : text;
}

export async function renderShareCard({ siteName, tagline, headline, kicker, image }) {
  const [fonts, photo] = await Promise.all([loadFonts(), loadPhoto(image)]);

  const card = photo ? (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: COLORS.paper, fontFamily: "Solaiman" }}>
      <div style={{ display: "flex", width: 1200, height: 400, backgroundImage: `url(${photo})`, backgroundSize: "1200px 400px", backgroundPosition: "center" }} />
      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "24px 56px", borderTop: `8px solid ${COLORS.brand}`, justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, lineHeight: 1.25, color: COLORS.ink }}>{clip(headline, 90)}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: COLORS.brand, fontWeight: 700 }}>
          <span>{siteName}</span>
          {kicker ? <span>{kicker}</span> : null}
        </div>
      </div>
    </div>
  ) : (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: COLORS.paper, fontFamily: "Solaiman", padding: "56px 64px", borderTop: `16px solid ${COLORS.brand}`, justifyContent: "space-between" }}>
      <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: COLORS.brand, letterSpacing: 4 }}>{kicker || tagline}</div>
      <div style={{ display: "flex", fontSize: headline === siteName ? 150 : 64, fontWeight: 700, lineHeight: 1.2, color: COLORS.ink }}>{clip(headline, 120)}</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: COLORS.muted, borderTop: `2px solid ${COLORS.line}`, paddingTop: 20 }}>
        <span style={{ fontWeight: 700, color: COLORS.ink }}>{siteName}</span>
        <span>{tagline}</span>
      </div>
    </div>
  );

  return new ImageResponse(card, { ...SHARE_SIZE, fonts });
}
