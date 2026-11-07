import { NextResponse } from "next/server";
import { declineContactInquiry } from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireStudioAdmin();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  const { id } = await context.params;
  const ok = await declineContactInquiry(id);

  if (!ok) {
    return NextResponse.json({ error: "Could not decline inquiry." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
