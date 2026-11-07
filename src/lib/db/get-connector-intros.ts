import { getSql } from "@/lib/db/sql";
import type { ConnectorIntro, ConnectorIntroStatus } from "@/types/database";

type IntroRow = {
  id: string;
  shop_name: string;
  city: string;
  contact_name: string | null;
  contact_email: string | null;
  notes: string | null;
  status: ConnectorIntroStatus;
  retail_account_id: string | null;
  created_at: string;
};

function mapIntro(row: IntroRow): ConnectorIntro {
  return {
    id: row.id,
    shop_name: row.shop_name,
    city: row.city,
    contact_name: row.contact_name,
    contact_email: row.contact_email,
    notes: row.notes,
    status: row.status,
    retail_account_id: row.retail_account_id,
    created_at: row.created_at,
  };
}

export async function getConnectorIntros(
  userId: string,
): Promise<ConnectorIntro[] | null> {
  const sql = getSql();
  if (!sql) {
    return null;
  }

  const rows = await sql`
    select
      id,
      shop_name,
      city,
      contact_name,
      contact_email,
      notes,
      status,
      retail_account_id,
      created_at
    from public.connector_intros
    where user_id = ${userId}
    order by created_at desc
  `;

  return (rows as IntroRow[]).map(mapIntro);
}
