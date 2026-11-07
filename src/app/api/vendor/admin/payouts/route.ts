import { NextResponse } from "next/server";
import { getPayoutBatches, runPayoutBatch } from "@/lib/db/vendor-pipeline";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireStudioAdmin } from "@/lib/vendor/require-studio-admin";

type Body = {
  periodMonth?: string;
  notes?: string;
};

export async function GET() {
  const auth = await requireStudioAdmin();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  const payouts = await getPayoutBatches();
  return NextResponse.json({ payouts });
}

export async function POST(request: Request) {
  const auth = await requireStudioAdmin();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  let body: Body = {};
  try {
    body = (await request.json()) as Body;
  } catch {
    /* empty body ok */
  }

  const result = await runPayoutBatch({
    periodMonth: body.periodMonth,
    notes: body.notes,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: "No accrued commissions to pay out." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true, batch: result.batch });
}
