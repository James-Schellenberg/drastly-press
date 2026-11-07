import { NextResponse } from "next/server";
import {
  getFulfillmentQueue,
} from "@/lib/db/fulfillment";
import { splitFulfillmentQueue } from "@/lib/fulfillment/utils";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireFulfillmentAccess } from "@/lib/vendor/require-fulfillment-access";

export async function GET() {
  const auth = await requireFulfillmentAccess();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  const items = await getFulfillmentQueue();
  if (!items) {
    return NextResponse.json(
      { error: "Could not load fulfillment queue." },
      { status: 500 },
    );
  }

  const { pending, completed } = splitFulfillmentQueue(items);

  return NextResponse.json({ pending, completed });
}
