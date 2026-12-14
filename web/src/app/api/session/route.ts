import { NextResponse } from "next/server";
import { ApiError } from "@/lib/server/api";
import { getCurrentUser } from "@/lib/server/session";

export const dynamic = "force-dynamic";

/** Leichtgewichtiger Sitzungsstatus für die Kopfzeile statischer Seiten. */
export async function GET() {
  let name: string | null = null;
  try {
    name = (await getCurrentUser())?.name ?? null;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
  }
  return NextResponse.json(
    { user: name ? { name } : null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
