import { currentUser } from "@clerk/nextjs/server";
import { AccountSection } from "@/components/account/AccountSection";
import { ensureUserRecord } from "@/lib/db/ensure-user";
import { getAccountProfile } from "@/lib/db/get-account-profile";
import { isStripeConfigured } from "@/lib/env";

const tiers = [
  {
    id: "free",
    name: "Desk (free)",
    price: "$0",
    detail: "Email list, Searching for the Perfect Word, and selected writing.",
  },
  {
    id: "reader",
    name: "Reader",
    price: "$0.99 / mo",
    detail: "Full Desk access and member pricing on select works.",
  },
  {
    id: "patron",
    name: "Patron",
    price: "$9.99 / mo",
    detail: "Everything in Reader, plus free shipping and early access.",
  },
] as const;

export default async function AccountSubscriptionPage() {
  const clerkUser = await currentUser();
  const dbUser = clerkUser ? await ensureUserRecord(clerkUser) : null;
  const profile = dbUser ? await getAccountProfile(dbUser) : null;
  const currentTier = profile?.subscription?.tier ?? profile?.user.desk_tier ?? "free";

  return (
    <div className="space-y-10">
      <AccountSection
        title="Membership"
        description="Reader and Patron tiers will bill through Stripe. This page is the shell—upgrade buttons and the customer portal come next."
      >
        <ul className="space-y-4">
          {tiers.map((tier) => {
            const isCurrent = tier.id === currentTier;
            return (
              <li
                key={tier.id}
                className={`border px-5 py-4 ${
                  isCurrent
                    ? "border-[var(--color-burgundy)]/35 bg-cream/50"
                    : "border-ink/10 bg-cream/20"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="ds-paragraph">{tier.name}</h3>
                  <p className="ds-chrome">{tier.price}</p>
                </div>
                <p className="ds-paragraph-muted mt-2">{tier.detail}</p>
                {isCurrent ? (
                  <p className="ds-mini ds-chrome-accent mt-3">
                    Current plan
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="ds-button-filled mt-4 border border-navy/25 bg-navy px-5 py-2 text-sm opacity-50"
                  >
                    Coming soon
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </AccountSection>

      {!isStripeConfigured() ? (
        <AccountSection
          title="Stripe setup"
          description="Add STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET to .env.local when you're ready to accept payments."
        />
      ) : null}
    </div>
  );
}
