import { NextResponse } from "next/server";
import { reportFulfillmentIssue } from "@/lib/db/fulfillment";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { requireFulfillmentAccess } from "@/lib/vendor/require-fulfillment-access";
import type { FulfillmentChannel } from "@/types/database";

type IssueBody = {
  orderId?: string;
  channel?: FulfillmentChannel;
  orderRef?: string;
  message?: string;
};

export async function POST(request: Request) {
  const auth = await requireFulfillmentAccess();
  if ("error" in auth) return auth.error;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not connected." },
      { status: 503 },
    );
  }

  let body: IssueBody;
  try {
    body = (await request.json()) as IssueBody;
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  const orderId = body.orderId?.trim();
  const orderRef = body.orderRef?.trim();
  const message = body.message?.trim() ?? "";

  if (!orderId || !orderRef) {
    return NextResponse.json({ error: "Invalid order reference." }, { status: 400 });
  }

  if (body.channel !== "retail" && body.channel !== "wholesale") {
    return NextResponse.json({ error: "Invalid channel." }, { status: 400 });
  }

  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: "Please describe the issue (at least 10 characters)." },
      { status: 400 },
    );
  }

  const reporterName =
    [auth.clerkUser.firstName, auth.clerkUser.lastName].filter(Boolean).join(" ") ||
    "Fulfillment partner";
  const reporterEmail =
    auth.clerkUser.primaryEmailAddress?.emailAddress ?? "fulfillment@drastly.com";

  const result = await reportFulfillmentIssue({
    orderId,
    channel: body.channel,
    orderRef,
    reporterName,
    reporterEmail,
    message,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: "Could not submit issue report." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, id: result.id });
}
