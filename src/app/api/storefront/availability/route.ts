import { NextResponse } from "next/server";
import {
  aggregateComponentDemand,
  getStorefrontOffer,
  INVENTORY_SKU_LABELS,
} from "@/data/storefront";
import { assertCanFulfill } from "@/lib/db/storefront-inventory";

type LineInput = { offerSlug: string; qty: number };

export async function POST(request: Request) {
  let lines: LineInput[];
  try {
    const body = (await request.json()) as { lines?: LineInput[] };
    lines = body.lines ?? [];
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const normalized = lines.filter(
    (l) => l.qty > 0 && getStorefrontOffer(l.offerSlug),
  );
  const demand = aggregateComponentDemand(normalized);
  const check = await assertCanFulfill(demand);

  if (!check.ok) {
    return NextResponse.json({
      ok: false,
      sku: check.sku,
      label: INVENTORY_SKU_LABELS[check.sku],
      available: check.available,
      needed: check.needed,
    });
  }

  return NextResponse.json({ ok: true });
}
