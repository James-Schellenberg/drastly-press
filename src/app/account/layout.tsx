import type { Metadata } from "next";
import { currentUser } from "@clerk/nextjs/server";
import { AccountLayoutClient } from "@/components/account/AccountLayoutClient";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { ensureUserRecord } from "@/lib/db/ensure-user";

export const metadata: Metadata = {
  title: "Account",
  description: "Your Drastly Studio account — orders, membership, and Desk library.",
};

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();
  let dbUser = null;
  if (user) {
    try {
      dbUser = await ensureUserRecord(user);
    } catch (error) {
      console.error("Failed to sync account user to database:", error);
    }
  }

  return (
    <SitePageChrome>
      <AccountLayoutClient dbUser={dbUser}>{children}</AccountLayoutClient>
    </SitePageChrome>
  );
}
