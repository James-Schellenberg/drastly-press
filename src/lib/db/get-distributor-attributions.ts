import { getSql } from "@/lib/db/sql";
import type { DistributorAttributedAccount } from "@/types/database";

type AttributionRow = {
  retail_account_id: string;
  business_name: string;
  city: string | null;
  commission_rate: string;
  attributed_at: string;
  month_accrued_cents: string | number;
  total_accrued_cents: string | number;
  paid_cents: string | number;
};

function mapAttribution(row: AttributionRow): DistributorAttributedAccount {
  return {
    retail_account_id: row.retail_account_id,
    business_name: row.business_name,
    city: row.city,
    commission_rate: Number(row.commission_rate),
    attributed_at: row.attributed_at,
    month_accrued_cents: Number(row.month_accrued_cents),
    total_accrued_cents: Number(row.total_accrued_cents),
    paid_cents: Number(row.paid_cents),
  };
}

/**
 * Active retail accounts attributed to a distributor, with commission totals.
 *
 * Admin attribution pattern (run in Neon):
 * ```sql
 * insert into public.retail_account_attributions (
 *   retail_account_id,
 *   distributor_user_id,
 *   commission_rate,
 *   active
 * )
 * values (
 *   'retail-account-uuid',
 *   (select id from public.users where clerk_user_id = 'user_distributor'),
 *   0.10,
 *   true
 * );
 * ```
 *
 * Deactivate prior attribution before reassigning:
 * ```sql
 * update public.retail_account_attributions
 * set active = false
 * where retail_account_id = 'retail-account-uuid' and active = true;
 * ```
 */
export async function getDistributorAttributedAccounts(
  distributorUserId: string,
): Promise<DistributorAttributedAccount[] | null> {
  const sql = getSql();
  if (!sql) {
    return null;
  }

  const rows = await sql`
    select
      ra.id as retail_account_id,
      ra.business_name,
      ra.city,
      raa.commission_rate,
      raa.attributed_at,
      coalesce(
        sum(dc.amount_cents) filter (
          where dc.period_month = date_trunc('month', current_date)::date
            and dc.status = 'accrued'
        ),
        0
      ) as month_accrued_cents,
      coalesce(
        sum(dc.amount_cents) filter (where dc.status = 'accrued'),
        0
      ) as total_accrued_cents,
      coalesce(
        sum(dc.amount_cents) filter (where dc.status = 'paid'),
        0
      ) as paid_cents
    from public.retail_account_attributions raa
    inner join public.retail_accounts ra
      on ra.id = raa.retail_account_id
    left join public.distributor_commissions dc
      on dc.retail_account_id = ra.id
      and dc.distributor_user_id = raa.distributor_user_id
    where raa.distributor_user_id = ${distributorUserId}
      and raa.active = true
    group by
      ra.id,
      ra.business_name,
      ra.city,
      raa.commission_rate,
      raa.attributed_at
    order by raa.attributed_at desc
  `;

  return (rows as AttributionRow[]).map(mapAttribution);
}

/**
 * Placeholder commission accrual (admin / batch job):
 * ```sql
 * insert into public.distributor_commissions (
 *   distributor_user_id,
 *   retail_account_id,
 *   wholesale_order_id,
 *   period_month,
 *   amount_cents,
 *   status
 * )
 * values (
 *   (select id from public.users where clerk_user_id = 'user_distributor'),
 *   'retail-account-uuid',
 *   'wholesale-order-uuid',
 *   date_trunc('month', current_date)::date,
 *   2500,
 *   'accrued'
 * );
 * ```
 */
