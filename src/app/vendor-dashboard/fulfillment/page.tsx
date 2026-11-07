import type { Metadata } from "next";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { TradeDashboardHeader } from "@/components/vendor/TradeDashboardHeader";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { FulfillmentPanel } from "@/components/vendor/FulfillmentPanel";
import { getFulfillmentQueue } from "@/lib/db/fulfillment";
import { splitFulfillmentQueue } from "@/lib/fulfillment/utils";
import { isDatabaseConfigured } from "@/lib/db/sql";
import { canAccessFulfillment } from "@/lib/vendor/is-fulfillment-partner";
import { isStudioAdmin } from "@/lib/vendor/is-studio-admin";
import { isDistributor, isRetailer } from "@/lib/vendor/roles";
import { isFulfillmentPartner } from "@/lib/vendor/is-fulfillment-partner";
import { getAvailableTradeViews } from "@/lib/vendor/trade-views";

export const metadata: Metadata = {
  title: "Trade dashboard",
  description: "Fulfillment queue for Drastly trade partners.",
};

export default async function FulfillmentPage() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    redirect("/vendor-dashboard");
  }

  const studioAdmin = isStudioAdmin(clerkUser.publicMetadata);
  if (!canAccessFulfillment(clerkUser.publicMetadata, { studioAdmin })) {
    redirect("/vendor-dashboard");
  }

  const availableViews = getAvailableTradeViews({
    studioAdmin,
    distributor: isDistributor(clerkUser.publicMetadata),
    retailer: isRetailer(clerkUser.publicMetadata),
    fulfillmentPartner: isFulfillmentPartner(clerkUser.publicMetadata),
  });

  const dbConnected = isDatabaseConfigured();
  let initialData: ReturnType<typeof splitFulfillmentQueue> | null = null;

  if (dbConnected) {
    const items = await getFulfillmentQueue();
    if (items) {
      initialData = splitFulfillmentQueue(items);
    }
  }

  return (
    <SitePageChrome>
      <div className="ds-site-box pt-12 min-[850px]:pt-14">
        <TradeDashboardHeader />
      </div>

      <article className="ds-site-box max-w-4xl pb-16 min-[850px]:pb-20">
        <div className="mt-12">
          <FulfillmentPanel
            initialData={initialData}
            dbConnected={dbConnected}
            availableViews={availableViews}
            activeView="fulfillment"
          />
        </div>
      </article>
    </SitePageChrome>
  );
}
