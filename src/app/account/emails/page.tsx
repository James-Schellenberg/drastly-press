import { currentUser } from "@clerk/nextjs/server";
import { AccountSection } from "@/components/account/AccountSection";
import { EmailPreferencesForm } from "@/components/account/EmailPreferencesForm";
import { ensureUserRecord } from "@/lib/db/ensure-user";
import { getAccountProfile } from "@/lib/db/get-account-profile";

export default async function AccountEmailsPage() {
  const clerkUser = await currentUser();
  const dbUser = clerkUser ? await ensureUserRecord(clerkUser) : null;
  const profile = dbUser ? await getAccountProfile(dbUser) : null;

  return (
    <AccountSection
      title="Email preferences"
      description="Choose what reaches you from the house. Saves will persist once the account API is wired."
    >
      <EmailPreferencesForm
        initial={{
          deskWriting: profile?.emailPreferences.desk_writing ?? true,
          dropAlerts: profile?.emailPreferences.drop_alerts ?? true,
        }}
      />
    </AccountSection>
  );
}
