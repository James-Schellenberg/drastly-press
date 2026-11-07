"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { AccountNav } from "@/components/account/AccountNav";
import { AccountSignOutButton } from "@/components/account/AccountSignOutButton";
import { AccountSignInPanel } from "@/components/auth/AccountSignInPanel";
import type { DbUser } from "@/types/database";

type Props = {
  children: React.ReactNode;
  dbUser: DbUser | null;
};

function AccountLayoutShell({
  mode,
  deskTitle,
  email,
  deskTierLabel,
  dbNotice,
  children,
}: {
  mode: "loading" | "signed-out" | "signed-in";
  deskTitle?: string;
  email?: string | null;
  deskTierLabel?: string | null;
  dbNotice?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="ds-site-box ds-type-tight-paragraph pb-16 pt-12 min-[850px]:pb-20 min-[850px]:pt-14">
      <header className="max-w-2xl">
        <p className="ds-chrome ds-chrome-on-paper">Your account</p>
        {mode === "signed-in" && deskTitle ? (
          <>
            <h1 className="ds-hero mt-4 normal-case">{deskTitle}</h1>
            {email ? (
              <p className="ds-paragraph mt-6 max-w-md">{email}</p>
            ) : null}
            {deskTierLabel ? (
              <p className="ds-mini mt-3 capitalize">{deskTierLabel}</p>
            ) : null}
            {dbNotice ? <p className="ds-mini mt-3">{dbNotice}</p> : null}
          </>
        ) : mode === "loading" ? (
          <div className="mt-4 h-[2.75rem] max-w-sm animate-pulse rounded-sm bg-ink/5 min-[850px]:h-[3.25rem]" />
        ) : null}
      </header>

      {mode === "signed-out" ? (
        <div className="ds-auth-clerk ds-auth-account-gate mt-4">
          <AccountSignInPanel />
        </div>
      ) : null}

      {mode === "signed-in" ? (
        <>
          <div className="mt-12 grid gap-12 min-[850px]:grid-cols-[11rem_minmax(0,1fr)] min-[850px]:gap-16">
            <aside>
              <AccountNav />
              <div className="mt-8 hidden min-[850px]:block">
                <AccountSignOutButton />
              </div>
            </aside>
            <div className="min-w-0">{children}</div>
          </div>
          <div className="mt-10 min-[850px]:hidden">
            <AccountSignOutButton />
          </div>
        </>
      ) : null}

      {mode === "loading" ? (
        <div className="mt-12 max-w-md space-y-4">
          <div className="h-11 animate-pulse rounded-sm bg-ink/5" />
          <div className="h-11 animate-pulse rounded-sm bg-ink/5" />
        </div>
      ) : null}
    </div>
  );
}

export function AccountLayoutClient({ children, dbUser }: Props) {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();

  if (!isLoaded) {
    return <AccountLayoutShell mode="loading">{children}</AccountLayoutShell>;
  }

  if (!isSignedIn) {
    return <AccountLayoutShell mode="signed-out">{children}</AccountLayoutShell>;
  }

  const deskTitle = user?.firstName
    ? `${user.firstName}'s desk`
    : "the member desk";
  const email = user?.primaryEmailAddress?.emailAddress ?? null;
  const deskTierLabel = dbUser ? `Desk tier · ${dbUser.desk_tier}` : null;
  const dbNotice = dbUser
    ? null
    : "Database not connected — add DATABASE_URL to sync membership data.";

  return (
    <AccountLayoutShell
      mode="signed-in"
      deskTitle={deskTitle}
      email={email}
      deskTierLabel={deskTierLabel}
      dbNotice={dbNotice}
    >
      {children}
    </AccountLayoutShell>
  );
}
