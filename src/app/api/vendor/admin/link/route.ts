import { NextResponse } from "next/server";
import { createAttribution } from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

/** @deprecated Use POST /api/vendor/admin/attributions */
export async function POST(request: Request) {
  const auth = await requireStudioAdmin();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  let body: {
    retailAccountId?: string;
    distributorUserId?: string;
    commissionRate?: number;
    sourceIntroId?: string;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  if (!body.retailAccountId || !body.distributorUserId) {
    return NextResponse.json(
      { error: "retailAccountId and distributorUserId required." },
      { status: 400 },
    );
  }

  const ok = await createAttribution({
    retailAccountId: body.retailAccountId,
    distributorUserId: body.distributorUserId,
    commissionRate: body.commissionRate,
    sourceIntroId: body.sourceIntroId,
  });

  if (!ok) {
    return NextResponse.json({ error: "Link failed." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
