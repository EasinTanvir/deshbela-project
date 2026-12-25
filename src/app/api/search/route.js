import { NextResponse } from "next/server";
import { quickSearch } from "@/lib/searchData";

export async function GET(request) {
  const results = await quickSearch(request.nextUrl.searchParams.get("q") ?? "");
  return NextResponse.json({ results });
}
