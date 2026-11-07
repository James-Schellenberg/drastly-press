import { NextResponse } from "next/server";
import { createWholesaleOrder } from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

type OrderBody = {
  retailAccountId?: string;
  orderRef?: string;
  totalCents?: number;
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

  let body: OrderBody;
  try {
    body = (await request.json()) as OrderBody;
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  const retailAccountId = body.retailAccountId?.trim();
  const orderRef = body.orderRef?.trim();
  const totalCents = body.totalCents;

  if (!retailAccountId || !orderRef || totalCents == null || totalCents < 0) {
    return NextResponse.json({ error: "Invalid order fields." }, { status: 400 });
  }

  const result = await createWholesaleOrder({
    retailAccountId,
    orderRef,
    totalCents,
    status: "confirmed",
  });

  if (!result.ok) {
    return NextResponse.json({ error: "Could not create order." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    order: result.order,
    commissionCents: result.commissionCents,
  });
}
