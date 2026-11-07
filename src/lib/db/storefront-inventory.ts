import type { InventorySku } from "@/data/storefront";
import { getSql } from "@/lib/db/sql";

export type InventoryRow = {
  sku: InventorySku;
  quantity_available: number;
  quantity_reserved: number;
};

export async function getInventoryRows(): Promise<InventoryRow[] | null> {
  const sql = getSql();
  if (!sql) return null;

  const rows = await sql`
    select sku, quantity_available, quantity_reserved
    from storefront_inventory
    order by sku
  `;
  return rows as InventoryRow[];
}

export async function getAvailableCounts(): Promise<Map<InventorySku, number> | null> {
  const rows = await getInventoryRows();
  if (!rows) return null;

  const map = new Map<InventorySku, number>();
  for (const row of rows) {
    map.set(
      row.sku as InventorySku,
      row.quantity_available - row.quantity_reserved,
    );
  }
  return map;
}

export async function assertCanFulfill(
  demand: Map<InventorySku, number>,
): Promise<{ ok: true } | { ok: false; sku: InventorySku; available: number; needed: number }> {
  const available = await getAvailableCounts();
  if (!available) {
    return { ok: true };
  }

  for (const [sku, needed] of demand) {
    const avail = available.get(sku) ?? 0;
    if (needed > avail) {
      return { ok: false, sku, available: avail, needed };
    }
  }
  return { ok: true };
}

export async function reserveInventory(
  sessionId: string,
  demand: Map<InventorySku, number>,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const sql = getSql();
  if (!sql) return { ok: true };

  const check = await assertCanFulfill(demand);
  if (!check.ok) {
    return {
      ok: false,
      message: `Insufficient stock for ${check.sku} (need ${check.needed}, available ${check.available}).`,
    };
  }

  for (const [sku, quantity] of demand) {
    await sql`
      update storefront_inventory
      set quantity_reserved = quantity_reserved + ${quantity}
      where sku = ${sku}
    `;
    await sql`
      insert into storefront_inventory_reservations (stripe_checkout_session_id, sku, quantity)
      values (${sessionId}, ${sku}, ${quantity})
    `;
  }

  return { ok: true };
}

export async function releaseReservation(sessionId: string): Promise<void> {
  const sql = getSql();
  if (!sql) return;

  const rows = await sql`
    select sku, quantity from storefront_inventory_reservations
    where stripe_checkout_session_id = ${sessionId} and status = 'held'
  `;

  for (const row of rows as { sku: string; quantity: number }[]) {
    await sql`
      update storefront_inventory
      set quantity_reserved = greatest(0, quantity_reserved - ${row.quantity})
      where sku = ${row.sku}
    `;
  }

  await sql`
    update storefront_inventory_reservations
    set status = 'released'
    where stripe_checkout_session_id = ${sessionId} and status = 'held'
  `;
}

export async function commitReservation(sessionId: string): Promise<void> {
  const sql = getSql();
  if (!sql) return;

  const rows = await sql`
    select sku, quantity from storefront_inventory_reservations
    where stripe_checkout_session_id = ${sessionId} and status = 'held'
  `;

  for (const row of rows as { sku: string; quantity: number }[]) {
    await sql`
      update storefront_inventory
      set
        quantity_available = greatest(0, quantity_available - ${row.quantity}),
        quantity_reserved = greatest(0, quantity_reserved - ${row.quantity})
      where sku = ${row.sku}
    `;
  }

  await sql`
    update storefront_inventory_reservations
    set status = 'committed'
    where stripe_checkout_session_id = ${sessionId} and status = 'held'
  `;
}
