import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { isStoredImage } from "@/lib/imageStorage";

export const SHARE_SIZE = { width: 1200, height: 630 };
export const SHARE_TYPE = "image/png";

const COLORS = { brand: "#b3122a", ink: "#1c1c1c", muted: "#666666", line: "#dddddd", paper: "#ffffff", surface: "#f6f5f1" };

const HEADLINE_FONT = "Playfair, Solaiman";
const LABEL_FONT = "Inter, Solaiman";
const ITALIC_FONT = "SourceSerif, Solaiman";

const PHOTO_WIDTH = 520;
const PHOTO_HEIGHT = 456;

async function loadFonts() {
  const fontsDir = path.join(process.cwd(), "src", "assets", "fonts");
  const read = (file) => readFile(path.join(fontsDir, file));
  const [playfair, inter, sourceSerif, solaiman, solaimanBold] = await Promise.all([
    read("PlayfairDisplay-ExtraBold.ttf"),
    read("Inter-SemiBold.ttf"),
    read("SourceSerif4-Italic.ttf"),
    read("SolaimanLipi-normal.ttf"),
    read("SolaimanLipi-bold.ttf"),
  ]);
  return [
    { name: "Playfair", data: playfair, weight: 800, style: "normal" },
    { name: "Inter", data: inter, weight: 600, style: "normal" },
    { name: "SourceSerif", data: sourceSerif, weight: 400, style: "italic" },
    { name: "Solaiman", data: solaiman, weight: 400, style: "normal" },
    { name: "Solaiman", data: solaimanBold, weight: 700, style: "normal" },
  ];
}

async function loadPhoto(image, width, height) {
  if (!isStoredImage(image)) return null;

  try {
    const response = await fetch(image, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    const jpeg = await sharp(bytes).resize(width, height, { fit: "cover", position: "attention" }).jpeg({ quality: 82 }).toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}

function clip(text, limit) {
  if (!text) return "";
  return text.length > limit ? `${text.slice(0, limit - 1).trim()}…` : text;
}

function headlineSize(text, withPhoto) {
  if (text.length < 45) return withPhoto ? 50 : 72;
  if (text.length < 80) return withPhoto ? 42 : 60;
  return withPhoto ? 36 : 50;
}

function Masthead({ siteName, kicker }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", padding: "26px 48px 0" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", paddingBottom: 14, borderBottom: `3px solid ${COLORS.ink}` }}>
        <div style={{ display: "flex", fontFamily: HEADLINE_FONT, fontSize: 44, color: COLORS.ink, letterSpacing: 1 }}>{siteName}</div>
        {kicker ? (
          <div style={{ display: "flex", fontFamily: LABEL_FONT, fontSize: 20, color: COLORS.brand, letterSpacing: 3, paddingBottom: 6 }}>{kicker}</div>
        ) : null}
      </div>
      <div style={{ display: "flex", height: 4, borderBottom: `1px solid ${COLORS.ink}` }} />
    </div>
  );
}

function StoryCard({ siteName, headline, kicker, byline, summary, photo }) {
  const title = clip(headline, photo ? 110 : 130);
  const dek = clip(summary, photo ? 110 : 150);

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: COLORS.paper }}>
      <Masthead siteName={siteName} kicker={kicker} />
      <div style={{ display: "flex", flex: 1, padding: "28px 48px 34px", gap: 36 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: HEADLINE_FONT, fontSize: headlineSize(title, Boolean(photo)), lineHeight: 1.12, color: COLORS.ink }}>{title}</div>
            {dek ? (
              <div style={{ display: "flex", marginTop: 20, fontFamily: ITALIC_FONT, fontStyle: "italic", fontSize: photo ? 24 : 30, lineHeight: 1.35, color: COLORS.muted }}>
                {dek}
              </div>
            ) : null}
          </div>
          {byline ? (
            <div style={{ display: "flex", borderTop: `1px solid ${COLORS.ink}`, paddingTop: 14, fontFamily: LABEL_FONT, fontSize: 19, letterSpacing: 2, color: COLORS.muted }}>
              {byline.toUpperCase()}
            </div>
          ) : null}
        </div>
        {photo ? (
          <div style={{ display: "flex" }}>
            <div style={{ display: "flex", width: PHOTO_WIDTH, height: PHOTO_HEIGHT, backgroundImage: `url(${photo})`, backgroundSize: `${PHOTO_WIDTH}px ${PHOTO_HEIGHT}px` }} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function FrontPageCard({ siteName, tagline, stories }) {
  const columns = stories.slice(0, 3);

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: COLORS.paper, padding: "44px 56px 48px" }}>
      <div style={{ display: "flex", borderTop: `6px solid ${COLORS.ink}`, borderBottom: `1px solid ${COLORS.ink}`, height: 12 }} />
      <div style={{ display: "flex", justifyContent: "center", marginTop: 22, fontFamily: HEADLINE_FONT, fontSize: 156, lineHeight: 1, color: COLORS.ink, letterSpacing: -2 }}>
        {siteName}
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 14, fontFamily: ITALIC_FONT, fontStyle: "italic", fontSize: 30, color: COLORS.muted }}>
        {tagline}
      </div>
      <div style={{ display: "flex", marginTop: 22, borderTop: `1px solid ${COLORS.ink}`, borderBottom: `6px solid ${COLORS.ink}`, height: 12 }} />
      <div style={{ display: "flex", flex: 1, alignItems: "center", marginTop: 8 }}>
        {columns.map((story, index) => (
          <div
            key={story.headline}
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              paddingLeft: index === 0 ? 0 : 24,
              paddingRight: index === columns.length - 1 ? 0 : 24,
              borderLeft: index === 0 ? "none" : `1px solid ${COLORS.line}`,
            }}
          >
            <div style={{ display: "flex", fontFamily: LABEL_FONT, fontSize: 16, letterSpacing: 2, color: COLORS.brand }}>{story.kicker}</div>
            <div style={{ display: "flex", marginTop: 8, fontFamily: HEADLINE_FONT, fontSize: 30, lineHeight: 1.2, color: COLORS.ink }}>{clip(story.headline, 64)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function renderStoryCard({ siteName, headline, kicker, byline, summary, image }) {
  const [fonts, photo] = await Promise.all([loadFonts(), loadPhoto(image, PHOTO_WIDTH, PHOTO_HEIGHT)]);
  const card = <StoryCard siteName={siteName} headline={headline} kicker={kicker} byline={byline} summary={summary} photo={photo} />;
  return new ImageResponse(card, { ...SHARE_SIZE, fonts });
}

export async function renderFrontPageCard({ siteName, tagline, stories }) {
  const fonts = await loadFonts();
  return new ImageResponse(<FrontPageCard siteName={siteName} tagline={tagline} stories={stories} />, { ...SHARE_SIZE, fonts });
}
