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

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatRate(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

export function AttributedAccountsList({ accounts, dbConnected }: Props) {
  if (!dbConnected) {
    return (
      <p className="ds-paragraph-muted max-w-xl italic">
        Database not connected — add DATABASE_URL to see attributed accounts and
        commission totals.
      </p>
    );
  }

  if (accounts.length === 0) {
    return (
      <p className="ds-paragraph-muted max-w-xl">
        No attributed accounts yet. When the studio connects a shop you
        introduced, it will appear here with commission accrued for the month.
      </p>
    );
  }

  return (
    <ul className="max-w-xl divide-y divide-ink/10 border-y border-ink/10">
      {accounts.map((account) => (
        <li key={account.retail_account_id} className="py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="ds-paragraph">{account.business_name}</p>
            <p className="ds-mini ds-chrome-accent">
              {formatRate(account.commission_rate)} rate
            </p>
          </div>
          {account.city ? (
            <p className="ds-paragraph-muted mt-2">{account.city}</p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <p className="ds-mini">
              This month:{" "}
              <span className="text-ink">
                {formatCents(account.month_accrued_cents)}
              </span>
            </p>
            <p className="ds-mini">
              Accrued:{" "}
              <span className="text-ink">
                {formatCents(account.total_accrued_cents)}
              </span>
            </p>
            <p className="ds-mini">
              Paid:{" "}
              <span className="text-ink">
                {formatCents(account.paid_cents)}
              </span>
            </p>
          </div>
          <p className="ds-mini mt-3 opacity-70">
            Connected {formatDate(account.attributed_at)}
          </p>
        </li>
      ))}
    </ul>
  );
}
