import type { RevenueSummary } from "@/types/database";

type Props = {
  revenue: RevenueSummary | null;
};

function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

function RevenueRow({
  label,
  month,
  total,
}: {
  label: string;
  month: number;
  total: number;
}) {
  return (
    <div className="border-t border-ink/10 pt-4 first:border-t-0 first:pt-0">
      <p className="ds-chrome ds-chrome-on-paper">{label}</p>
      <div className="mt-3 grid gap-2 min-[850px]:grid-cols-2 min-[850px]:gap-4">
        <div>
          <p className="ds-mini opacity-70">This month</p>
          <p className="ds-paragraph mt-1">{formatCents(month)}</p>
        </div>
        <div>
          <p className="ds-mini opacity-70">All time</p>
          <p className="ds-paragraph mt-1">{formatCents(total)}</p>
        </div>
      </div>
    </div>
  );
}

export function AdminRevenueSummary({ revenue }: Props) {
  if (!revenue) {
    return (
      <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-6 min-[850px]:px-7 min-[850px]:py-7">
        <p className="ds-chrome ds-chrome-on-paper">Revenue</p>
        <p className="ds-paragraph-muted mt-4 italic">Unavailable.</p>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-6 min-[850px]:px-7 min-[850px]:py-7">
      <p className="ds-chrome ds-chrome-on-paper">Revenue</p>
      <p className="ds-paragraph mt-4">Site totals from retail checkout and wholesale orders.</p>

      <div className="mt-6 space-y-4">
        <RevenueRow
          label="Retail"
          month={revenue.retail_month_cents}
          total={revenue.retail_total_cents}
        />
        <RevenueRow
          label="Wholesale"
          month={revenue.wholesale_month_cents}
          total={revenue.wholesale_total_cents}
        />
        <div className="border-t border-ink/10 pt-4">
          <p className="ds-chrome ds-chrome-on-paper">Commissions</p>
          <div className="mt-3 grid gap-2 min-[850px]:grid-cols-2 min-[850px]:gap-4">
            <div>
              <p className="ds-mini opacity-70">Due</p>
              <p className="ds-paragraph mt-1">
                {formatCents(revenue.commissions_due_cents)}
              </p>
            </div>
            <div>
              <p className="ds-mini opacity-70">Paid</p>
              <p className="ds-paragraph mt-1">
                {formatCents(revenue.commissions_paid_cents)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
