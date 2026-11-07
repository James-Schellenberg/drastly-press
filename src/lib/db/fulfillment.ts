import { getSql } from "@/lib/db/sql";
import type {
  FulfillmentChannel,
  FulfillmentOrder,
  FulfillmentPackingProfile,
  FulfillmentQueueItem,
} from "@/types/database";

type ShippingAddress = {
  name?: string;
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
};

type LineItem = {
  sku?: string;
  title?: string;
  quantity?: number;
};

function parseShippingAddress(value: unknown): ShippingAddress | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  return {
    name: row.name ? String(row.name) : undefined,
    line1: row.line1 ? String(row.line1) : undefined,
    line2: row.line2 ? String(row.line2) : undefined,
    city: row.city ? String(row.city) : undefined,
    state: row.state ? String(row.state) : undefined,
    postal_code: row.postal_code ? String(row.postal_code) : undefined,
    country: row.country ? String(row.country) : undefined,
  };
}

function parseLineItems(value: unknown): LineItem[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => {
    if (!item || typeof item !== "object") return {};
    const row = item as Record<string, unknown>;
    return {
      sku: row.sku ? String(row.sku) : undefined,
      title: row.title ? String(row.title) : undefined,
      quantity:
        row.quantity != null && !Number.isNaN(Number(row.quantity))
          ? Number(row.quantity)
          : undefined,
    };
  });
}

function mapQueueRow(row: Record<string, unknown>): FulfillmentQueueItem {
  return {
    id: String(row.id),
    channel: row.channel as FulfillmentChannel,
    order_ref: String(row.order_ref),
    total_cents: Number(row.total_cents ?? 0),
    line_items: parseLineItems(row.line_items),
    shipping_address: parseShippingAddress(row.shipping_address),
    packing_profile: (row.packing_profile as FulfillmentPackingProfile) ?? "retail",
    packing_instructions_id: row.packing_instructions_id
      ? String(row.packing_instructions_id)
      : null,
    fulfillment_status: row.fulfillment_status as FulfillmentOrder["fulfillment_status"],
    shipped_at: row.shipped_at ? String(row.shipped_at) : null,
    ordered_at: String(row.ordered_at),
  };
}

export async function getFulfillmentQueue(): Promise<FulfillmentQueueItem[] | null> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select
      id,
      channel,
      order_ref,
      total_cents,
      line_items,
      shipping_address,
      packing_profile,
      packing_instructions_id,
      fulfillment_status,
      shipped_at,
      ordered_at
    from public.fulfillment_queue
    order by
      case when fulfillment_status = 'pending' then 0 else 1 end,
      ordered_at desc
    limit 200
  `;

  return (rows as Array<Record<string, unknown>>).map(mapQueueRow);
}

export async function markFulfillmentOrderShipped(options: {
  orderId: string;
  channel: FulfillmentChannel;
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  if (options.channel === "retail") {
    const rows = await sql`
      update public.orders
      set
        fulfillment_status = 'shipped',
        shipped_at = now(),
        status = case when status = 'pending' then 'shipped' else status end
      where id = ${options.orderId}
        and fulfillment_status = 'pending'
      returning id
    `;
    return rows.length > 0;
  }

  const rows = await sql`
    update public.wholesale_orders
    set
      fulfillment_status = 'shipped',
      shipped_at = now(),
      status = 'fulfilled'
    where id = ${options.orderId}
      and fulfillment_status = 'pending'
    returning id
  `;

  return rows.length > 0;
}

export async function reportFulfillmentIssue(input: {
  orderId: string;
  channel: FulfillmentChannel;
  orderRef: string;
  reporterName: string;
  reporterEmail: string;
  message: string;
}): Promise<{ ok: true; id: string } | { ok: false }> {
  const sql = getSql();
  if (!sql) return { ok: false };

  const rows = await sql`
    insert into public.contact_inquiries (
      topic,
      name,
      email,
      organization,
      message,
      source_path
    )
    values (
      'fulfillment_issue',
      ${input.reporterName},
      ${input.reporterEmail},
      ${`${input.channel}:${input.orderRef}`},
      ${input.message},
      ${`/vendor-dashboard/fulfillment#${input.orderId}`}
    )
    returning id
  `;

  const id = rows[0]?.id;
  if (!id) return { ok: false };

  return { ok: true, id: String(id) };
}
