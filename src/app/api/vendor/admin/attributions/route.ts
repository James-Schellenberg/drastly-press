import { NextResponse } from "next/server";
import { createAttribution } from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

type Body = {
  retailAccountId?: string;
  distributorUserId?: string;
  commissionRate?: number;
  sourceIntroId?: string;
};

export async function POST(request: Request) {
  const auth = await requireStudioAdmin();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  if (!body.retailAccountId || !body.distributorUserId) {
    return NextResponse.json(
      { error: "Retail account and distributor are required." },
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
    return NextResponse.json({ error: "Could not create attribution." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
