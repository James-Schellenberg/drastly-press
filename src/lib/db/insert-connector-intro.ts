import { getSql } from "@/lib/db/sql";

export type ConnectorIntroInput = {
  userId: string;
  shopName: string;
  city: string;
  contactName?: string;
  contactEmail?: string;
  notes?: string;
};

export async function insertConnectorIntro(
  input: ConnectorIntroInput,
): Promise<{ ok: true; id: string } | { ok: false; reason: "no_database" }> {
  const sql = getSql();
  if (!sql) {
    return { ok: false, reason: "no_database" };
  }

  const rows = await sql`
    insert into public.connector_intros (
      user_id,
      shop_name,
      city,
      contact_name,
      contact_email,
      notes
    )
    values (
      ${input.userId},
      ${input.shopName},
      ${input.city},
      ${input.contactName ?? null},
      ${input.contactEmail ?? null},
      ${input.notes ?? null}
    )
    returning id
  `;

  const id = rows[0]?.id;
  if (!id) {
    throw new Error("Failed to insert connector intro");
  }

  return { ok: true, id: String(id) };
}
