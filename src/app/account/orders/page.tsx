import { currentUser } from "@clerk/nextjs/server";
import { AccountSection } from "@/components/account/AccountSection";
import { ensureUserRecord } from "@/lib/db/ensure-user";
import { getAccountProfile } from "@/lib/db/get-account-profile";

function formatMoney(cents: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(cents / 100);
}

export default async function AccountOrdersPage() {
  const clerkUser = await currentUser();
  const dbUser = clerkUser ? await ensureUserRecord(clerkUser) : null;
  const profile = dbUser ? await getAccountProfile(dbUser) : null;
  const orders = profile?.orders ?? [];

  return (
    <AccountSection
      title="Orders"
      description="Order history will populate here once Stripe checkout is connected."
    >
      {orders.length === 0 ? (
        <p className="ds-paragraph-muted italic">
          No orders yet. When you purchase from the Collection or Library,
          receipts will appear here.
        </p>
      ) : (
        <ul className="divide-y divide-ink/10 border border-ink/10">
          {orders.map((order) => (
            <li
              key={order.id}
              className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4"
            >
              <div>
                <p className="ds-paragraph">
                  {new Date(order.created_at).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <p className="ds-mini mt-1 capitalize">{order.status}</p>
              </div>
              <p className="ds-paragraph">
                {formatMoney(order.total_cents, order.currency)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </AccountSection>
  );
}
