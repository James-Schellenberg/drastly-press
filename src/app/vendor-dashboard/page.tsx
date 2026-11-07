import type { Metadata } from "next";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { TradeDashboardHeader } from "@/components/vendor/TradeDashboardHeader";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { VendorDashboardClient } from "@/components/vendor/VendorDashboardClient";
import { getDistributorAttributedAccounts } from "@/lib/db/get-distributor-attributions";
import { getConnectorIntros } from "@/lib/db/get-connector-intros";
import {
  getRetailAccountForUser,
  getWholesaleOrdersForAccount,
} from "@/lib/db/get-retail-account";
import { ensureUserRecord } from "@/lib/db/ensure-user";
import { isDatabaseConfigured } from "@/lib/db/sql";
import {
  getRetailAccountIdFromMetadata,
  isDistributor,
  isRetailer,
  parseVendorRoles,
} from "@/lib/vendor/roles";
import { isFulfillmentPartner } from "@/lib/vendor/is-fulfillment-partner";
import { isStudioAdmin } from "@/lib/vendor/is-studio-admin";
import { loadStudioPipelineData } from "@/lib/db/vendor-pipeline";
import {
  getAvailableTradeViews,
  parseTradeView,
  type TradeViewId,
} from "@/lib/vendor/trade-views";
import {
  parseAdminControlSection,
  type AdminControlSectionId,
} from "@/data/adminControlPanelSections";

export const metadata: Metadata = {
  title: "Trade dashboard",
  description: "Invite-only trade portal for Drastly partners.",
};

type PageProps = {
  searchParams: Promise<{ view?: string; section?: string }>;
};

export default async function VendorDashboardPage({ searchParams }: PageProps) {
  const { view: rawView, section: rawSection } = await searchParams;
  const clerkUser = await currentUser();
  const vendorRoles = clerkUser ? parseVendorRoles(clerkUser.publicMetadata) : [];
  const distributor = clerkUser ? isDistributor(clerkUser.publicMetadata) : false;
  const retailer = clerkUser ? isRetailer(clerkUser.publicMetadata) : false;
  const studioAdmin = clerkUser
    ? isStudioAdmin(clerkUser.publicMetadata)
    : false;
  const fulfillmentPartner = clerkUser
    ? isFulfillmentPartner(clerkUser.publicMetadata)
    : false;

  const availableViews = clerkUser
    ? getAvailableTradeViews({
        studioAdmin,
        distributor,
        retailer,
        fulfillmentPartner,
      })
    : [];

  if (
    clerkUser &&
    availableViews.length === 1 &&
    availableViews[0] === "fulfillment"
  ) {
    redirect("/vendor-dashboard/fulfillment");
  }

  const mainPageViews = availableViews.filter(
    (v): v is Exclude<TradeViewId, "fulfillment"> => v !== "fulfillment",
  );

  const activeView =
    clerkUser && mainPageViews.length > 0
      ? parseTradeView(rawView, mainPageViews)
      : ("admin" as const);

  const adminSection: AdminControlSectionId =
    activeView === "admin" && studioAdmin
      ? parseAdminControlSection(rawSection)
      : "overview";

  const dbConnected = isDatabaseConfigured();

  let initialIntros: Awaited<ReturnType<typeof getConnectorIntros>> = [];
  let attributedAccounts: Awaited<
    ReturnType<typeof getDistributorAttributedAccounts>
  > = [];
  let retailAccount: Awaited<ReturnType<typeof getRetailAccountForUser>> = null;
  let wholesaleOrders: Awaited<ReturnType<typeof getWholesaleOrdersForAccount>> =
    null;
  let pipelineData: Awaited<ReturnType<typeof loadStudioPipelineData>> = null;

  if (clerkUser && dbConnected && studioAdmin && activeView === "admin") {
    pipelineData = await loadStudioPipelineData();
  }

  if (clerkUser && dbConnected && (distributor || retailer)) {
    const dbUser = await ensureUserRecord(clerkUser);

    if (dbUser && distributor && activeView === "distributor") {
      initialIntros = (await getConnectorIntros(dbUser.id)) ?? [];
      attributedAccounts =
        (await getDistributorAttributedAccounts(dbUser.id)) ?? [];
    }

    if (retailer && activeView === "retailer") {
      retailAccount = await getRetailAccountForUser({
        clerkUserId: clerkUser.id,
        retailAccountId: getRetailAccountIdFromMetadata(
          clerkUser.publicMetadata,
        ),
      });

      if (retailAccount) {
        wholesaleOrders = await getWholesaleOrdersForAccount(retailAccount.id);
      }
    }
  }

  return (
    <SitePageChrome>
      {clerkUser &&
      (studioAdmin || distributor || retailer || fulfillmentPartner) ? (
        <div className="ds-site-box pt-12 min-[850px]:pt-14">
          <TradeDashboardHeader />
        </div>
      ) : null}

      <article
        className={`ds-site-box pb-16 min-[850px]:pb-20 ${
          activeView === "admin" ? "max-w-4xl" : "max-w-2xl"
        }`}
      >
        <VendorDashboardClient
          vendorRoles={vendorRoles}
          initialIntros={initialIntros ?? []}
          attributedAccounts={attributedAccounts ?? []}
          retailAccount={retailAccount}
          wholesaleOrders={wholesaleOrders}
          dbConnected={dbConnected}
          firstName={clerkUser?.firstName}
          lastName={clerkUser?.lastName}
          email={clerkUser?.primaryEmailAddress?.emailAddress ?? null}
          isStudioAdmin={studioAdmin}
          pipelineData={pipelineData}
          activeView={activeView}
          availableViews={availableViews}
          adminSection={adminSection}
        />
      </article>
    </SitePageChrome>
  );
}
