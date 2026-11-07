import { NextResponse } from "next/server";
import { approveRetailInquiry } from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

type ApproveBody = {
  businessName?: string;
  city?: string;
  sourceIntroId?: string;
  distributorUserId?: string;
  commissionRate?: number;
};

export async function POST(
  request: Request,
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
  let body: ApproveBody;
  try {
    body = (await request.json()) as ApproveBody;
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

  const result = await approveRetailInquiry({
    inquiryId: id,
    businessName,
    city: body.city?.trim(),
    sourceIntroId: body.sourceIntroId,
    distributorUserId: body.distributorUserId,
    commissionRate: body.commissionRate,
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.reason }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    retailAccountId: result.retailAccountId,
  });
}
