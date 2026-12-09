import { NextResponse } from "next/server";
import { addView } from "@/lib/engagementData";

export async function POST(request, { params }) {
  const { id } = await params;
  await addView(id);
  return NextResponse.json({ ok: true });
}
