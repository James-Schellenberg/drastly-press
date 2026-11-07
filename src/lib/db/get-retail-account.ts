import { getSql } from "@/lib/db/sql";
import type { RetailAccount, RetailAccountStatus, WholesaleOrder } from "@/types/database";

type RetailAccountRow = {
  id: string;
  business_name: string;
  city: string | null;
  clerk_user_id: string | null;
  contact_email: string | null;
  status: RetailAccountStatus;
  contact_inquiry_id: string | null;
  source_intro_id: string | null;
  created_at: string;
};

function mapRetailAccount(row: RetailAccountRow): RetailAccount {
  return {
    id: row.id,
    business_name: row.business_name,
    city: row.city,
    clerk_user_id: row.clerk_user_id,
    contact_email: row.contact_email,
    status: row.status,
    contact_inquiry_id: row.contact_inquiry_id,
    source_intro_id: row.source_intro_id,
    created_at: row.created_at,
  };
}

/**
 * Resolve the retail account for a signed-in retailer.
 * Matches clerk_user_id first, then optional metadata retail_account_id.
 *
 * Admin link pattern (run in Neon after approval):
 * ```sql
 * update public.retail_accounts
 * set clerk_user_id = 'user_xxx', status = 'active'
 * where id = 'uuid-of-account';
 * ```
 */
export async function getRetailAccountForUser(options: {
  clerkUserId: string;
  retailAccountId?: string | null;
}): Promise<RetailAccount | null> {
  const sql = getSql();
  if (!sql) {
    return null;
  }

  const byClerkRows = await sql`
    select
      id,
      business_name,
      city,
      clerk_user_id,
      contact_email,
      status,
      contact_inquiry_id,
      source_intro_id,
      created_at
    from public.retail_accounts
    where clerk_user_id = ${options.clerkUserId}
    limit 1
  `;

  const byClerk = byClerkRows[0] as RetailAccountRow | undefined;
  if (byClerk) {
    return mapRetailAccount(byClerk);
  }

  if (!options.retailAccountId) {
    return null;
  }

  const byIdRows = await sql`
    select
      id,
      business_name,
      city,
      clerk_user_id,
      contact_email,
      status,
      contact_inquiry_id,
      source_intro_id,
      created_at
    from public.retail_accounts
    where id = ${options.retailAccountId}
    limit 1
  `;

  const byId = byIdRows[0] as RetailAccountRow | undefined;
  return byId ? mapRetailAccount(byId) : null;
}

/**
 * Create a retail account after wholesale approval (admin / studio):
 * ```sql
 * insert into public.retail_accounts (business_name, city, contact_email, status)
 * values ('Page & Leaf Books', 'Portland', 'buyer@example.com', 'approved')
 * returning id;
 * ```
 */
export async function getWholesaleOrdersForAccount(
  retailAccountId: string,
): Promise<WholesaleOrder[] | null> {
  const sql = getSql();
  if (!sql) {
    return null;
  }

  const rows = await sql`
    select
      id,
      retail_account_id,
      order_ref,
      total_cents,
      ordered_at,
      status,
      created_at
    from public.wholesale_orders
    where retail_account_id = ${retailAccountId}
    order by ordered_at desc
    limit 20
  `;

  return rows as WholesaleOrder[];
}
