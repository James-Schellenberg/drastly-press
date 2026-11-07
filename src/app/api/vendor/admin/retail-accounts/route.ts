import { NextResponse } from "next/server";
import { createAttribution, createRetailAccount } from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

type Body = {
  businessName?: string;
  city?: string;
  contactEmail?: string;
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

  const businessName = body.businessName?.trim();
  if (!businessName) {
    return NextResponse.json(
      { error: "Business name is required." },
      { status: 400 },
    );
  }

  const created = await createRetailAccount({
    businessName,
    city: body.city?.trim(),
    contactEmail: body.contactEmail?.trim(),
    status: "approved",
    sourceIntroId: body.sourceIntroId,
  });

  if (!created.ok) {
    return NextResponse.json({ error: "Could not create account." }, { status: 400 });
  }

  if (body.distributorUserId) {
    await createAttribution({
      retailAccountId: created.account.id,
      distributorUserId: body.distributorUserId,
      commissionRate: body.commissionRate,
      sourceIntroId: body.sourceIntroId,
    });
  }

  return NextResponse.json({ ok: true, account: created.account });
}
