import { NextResponse } from "next/server";
import {
  cartLinesForStorefront,
  type CartLineLike,
} from "@/lib/cart/storefront-lines";
import { createStorefrontCheckoutSession } from "@/lib/checkout/create-storefront-session";

type Body = {
  lines?: CartLineLike[];
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const lines = body.lines ?? [];
  const storefrontLines = cartLinesForStorefront(lines);

  if (storefrontLines.length === 0) {
    return NextResponse.json(
      {
        error:
          "Only preorder catalog items can be checked out. Remove correspondence variations or other non-preorder lines.",
      },
      { status: 400 },
    );
  }

  const result = await createStorefrontCheckoutSession(storefrontLines);

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status });
  }

  return NextResponse.json({ url: result.url });
}
