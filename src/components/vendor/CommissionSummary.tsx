import type { DistributorAttributedAccount } from "@/types/database";

type Props = {
  accounts: DistributorAttributedAccount[];
  dbConnected: boolean;
};

function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function CommissionSummary({ accounts, dbConnected }: Props) {
  if (!dbConnected) {
    return (
      <p className="ds-paragraph-muted max-w-xl italic">
        Database not connected — add DATABASE_URL to load commission totals.
      </p>
    );
  }

  const monthTotal = accounts.reduce(
    (sum, account) => sum + account.month_accrued_cents,
    0,
  );
  const accruedTotal = accounts.reduce(
    (sum, account) => sum + account.total_accrued_cents,
    0,
  );
  const paidTotal = accounts.reduce(
    (sum, account) => sum + account.paid_cents,
    0,
  );
  const partnerCount = accounts.length;

  return (
    <dl className="max-w-xl space-y-4">
      <div className="grid gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
        <dt className="ds-chrome ds-chrome-on-paper">This month</dt>
        <dd className="ds-paragraph">{formatCents(monthTotal)}</dd>
      </div>
      <div className="grid gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
        <dt className="ds-chrome ds-chrome-on-paper">Accrued</dt>
        <dd className="ds-paragraph">{formatCents(accruedTotal)}</dd>
      </div>
      <div className="grid gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
        <dt className="ds-chrome ds-chrome-on-paper">Paid</dt>
        <dd className="ds-paragraph">{formatCents(paidTotal)}</dd>
      </div>
      <div className="grid gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
        <dt className="ds-chrome ds-chrome-on-paper">Partners</dt>
        <dd className="ds-paragraph">{partnerCount}</dd>
      </div>
    </dl>
  );
}
