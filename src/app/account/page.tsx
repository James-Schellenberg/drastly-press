import { currentUser } from "@clerk/nextjs/server";
import { AccountSection } from "@/components/account/AccountSection";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";
import { ensureUserRecord } from "@/lib/db/ensure-user";
import { getAccountProfile } from "@/lib/db/get-account-profile";
import { isDatabaseConfigured } from "@/lib/env";

export default async function AccountOverviewPage() {
  const clerkUser = await currentUser();
  const dbUser = clerkUser ? await ensureUserRecord(clerkUser) : null;
  const profile = dbUser ? await getAccountProfile(dbUser) : null;

  return (
    <div className="space-y-10">
      <AccountSection
        title="Overview"
        description="Orders, membership, and your Desk library live here. Checkout and subscriptions will connect through Stripe when you're ready to turn them on."
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="border border-ink/10 bg-cream/30 px-5 py-4">
            <dt className="ds-chrome">Membership</dt>
            <dd className="ds-paragraph mt-2 capitalize">
              {profile?.subscription?.tier ?? profile?.user.desk_tier ?? "Free"}
            </dd>
          </div>
          <div className="border border-ink/10 bg-cream/30 px-5 py-4">
            <dt className="ds-chrome">Orders</dt>
            <dd className="ds-paragraph mt-2">
              {profile?.orders.length ?? 0} on record
            </dd>
          </div>
        </dl>
      </AccountSection>

      <AccountSection
        title="Quick links"
        description="Manage the parts of your account that matter most."
      >
        <ul className="space-y-3">
          <li>
            <AnchorOrLink href="/account/library" className="ds-link">
              Your Desk — essays and letters
            </AnchorOrLink>
          </li>
          <li>
            <AnchorOrLink href="/account/subscription" className="ds-link">
              Membership & billing
            </AnchorOrLink>
          </li>
          <li>
            <AnchorOrLink href="/account/emails" className="ds-link">
              Email preferences
            </AnchorOrLink>
          </li>
        </ul>
      </AccountSection>

      {!isDatabaseConfigured() ? (
        <AccountSection
          title="Database setup"
          description="Clerk handles sign-in. Neon (Postgres) stores orders, preferences, and Desk entitlements. Create a free project at neon.tech, run neon/migrations/001_initial.sql in the SQL editor, then add DATABASE_URL to .env.local."
        />
      ) : null}
    </div>
  );
}
