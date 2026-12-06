// app/api/icons/route.ts
import { NextResponse } from "next/server";
import * as FreeIcons from "@hugeicons/core-free-icons";

// Cached once in server memory
const ALL_ICON_NAMES = Object.keys(FreeIcons).filter((key) =>
  key.endsWith("Icon"),
);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase().trim() || "";
  const limit = Math.min(Number(searchParams.get("limit")) || 48, 100);

  const matches = query
    ? ALL_ICON_NAMES.filter((name) => name.toLowerCase().includes(query))
    : ALL_ICON_NAMES;

  return NextResponse.json({
    icons: matches.slice(0, limit),
    total: matches.length,
  });
}
