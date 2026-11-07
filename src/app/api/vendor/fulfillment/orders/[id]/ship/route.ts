import { NextResponse } from "next/server";
import { markFulfillmentOrderShipped } from "@/lib/db/fulfillment";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireFulfillmentAccess } from "@/lib/vendor/require-fulfillment-access";
import type { FulfillmentChannel } from "@/types/database";

type ShipBody = {
  channel?: FulfillmentChannel;
};

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireFulfillmentAccess();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  const { id } = await context.params;
  const orderId = id?.trim();
  if (!orderId) {
    return NextResponse.json({ error: "Invalid order id." }, { status: 400 });
  }

  let body: ShipBody = {};
  try {
    body = (await request.json()) as ShipBody;
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  if (body.channel !== "retail" && body.channel !== "wholesale") {
    return NextResponse.json({ error: "Invalid channel." }, { status: 400 });
  }

  const ok = await markFulfillmentOrderShipped({
    orderId,
    channel: body.channel,
  });

  if (!ok) {
    return NextResponse.json(
      { error: "Order not found or already shipped." },
      { status: 404 },
    );
  }

  return NextResponse.json({ ok: true });
}
