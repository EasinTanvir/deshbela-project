import { NextResponse } from "next/server";
import { getBanglaText } from "@/lib/translationData";

const MAX_TEXTS = 60;
const MAX_LENGTH = 1500;

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const texts = Array.isArray(body?.texts) ? body.texts : [];
  const clean = [...new Set(texts.filter((text) => typeof text === "string").map((text) => text.trim()))].filter(
    (text) => text && text.length <= MAX_LENGTH,
  );

  if (!clean.length || clean.length > MAX_TEXTS) {
    return NextResponse.json({ message: "Please send between 1 and 60 pieces of text." }, { status: 400 });
  }

  try {
    return NextResponse.json({ translations: await getBanglaText(clean) });
  } catch {
    return NextResponse.json({ message: "Bangla could not be loaded. Please try again." }, { status: 502 });
  }
}
