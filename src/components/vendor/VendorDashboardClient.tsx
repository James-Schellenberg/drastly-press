"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { type ReactNode } from "react";
import { DistributorHub } from "@/components/vendor/DistributorHub";
import { RetailerHub } from "@/components/vendor/RetailerHub";
import { StudioPipelinePanel } from "@/components/vendor/StudioPipelinePanel";
import { VendorSignInPanel } from "@/components/vendor/VendorSignInPanel";
import { contactHref } from "@/data/contactInquiries";
import type { AdminControlSectionId } from "@/data/adminControlPanelSections";
import type { VendorRole } from "@/lib/vendor/roles";
import {
  PREVIEW_ALL_TRADE_VIEWS,
  TRADE_VIEW_LABELS,
  type TradeViewId,
} from "@/lib/vendor/trade-views";
import { PreviewModeNotice } from "@/components/vendor/PreviewModeNotice";
import type {
  ConnectorIntro,
  DistributorAttributedAccount,
  RetailAccount,
  WholesaleOrder,
} from "@/types/database";

type Props = {
  vendorRoles: VendorRole[];
  initialIntros: ConnectorIntro[];
  attributedAccounts: DistributorAttributedAccount[];
  retailAccount: RetailAccount | null;
  wholesaleOrders: WholesaleOrder[] | null;
  dbConnected: boolean;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  isStudioAdmin?: boolean;
  pipelineData?: import("@/lib/db/vendor-pipeline").StudioPipelineData | null;
  activeView?: TradeViewId;
  availableViews?: TradeViewId[];
  adminSection?: AdminControlSectionId;
};

function GatePanel({ children }: { children: ReactNode }) {
  return (
    <div className="mt-12 max-w-xl rounded-[var(--ds-tile-radius)] border border-ink/8 px-6 py-8 min-[850px]:px-10 min-[850px]:py-10">
      {children}
    </div>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <p className="ds-chrome ds-chrome-on-paper not-italic">{children}</p>
  );
}

function VendorGate() {
  return (
    <>
      <GatePanel>
        <SectionHeading>Trade partners</SectionHeading>
        <h2 className="ds-title-sm mt-4 normal-case">Sign in</h2>
        <p className="ds-paragraph mt-6">
          An invite-only portal for Drastly distributors and retail trade
          partners—not a public affiliate program. Distributors send Drastly to
          local bookstores and boutiques; retailers manage wholesale orders and
          trade assets after approval.
        </p>
        <p className="ds-paragraph-muted mt-4 italic">
          Own a shop? Begin at{" "}
          <Link
            href="/retail-inquiries"
            className="underline decoration-ink/25 underline-offset-2 transition-colors hover:decoration-ink/50"
          >
            Retail Inquiries
          </Link>
          .
        </p>
      </GatePanel>

      <div className="ds-auth-clerk ds-auth-account-gate mt-12 max-w-xl">
        <VendorSignInPanel />
      </div>
    </>
  );
}

function VendorWaitlist({ firstName }: { firstName?: string | null }) {
  const greeting = firstName ? `${firstName}, ` : "";

  return (
    <>
      <GatePanel>
        <SectionHeading>Trade partners</SectionHeading>
        <h2 className="ds-title-sm mt-4 normal-case">Request access</h2>
        <p className="ds-paragraph mt-6">
          {greeting}you&apos;re signed in, but this portal is opened by
          invitation. Tell us which hat you wear—we&apos;ll add you when there
          is a fit.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <Link
            href={contactHref("collaborations")}
            className="ds-button-filled inline-block border border-navy/25 bg-navy px-6 py-3 text-center transition-opacity hover:opacity-90"
          >
            Request distributor access
          </Link>
          <Link
            href="/retail-inquiries"
            className="ds-button-filled inline-block border border-ink/15 bg-parchment px-6 py-3 text-center transition-opacity hover:opacity-90"
          >
            Request retailer access
          </Link>
        </div>
      </GatePanel>

      <p className="ds-paragraph-muted mt-8 max-w-xl italic">
        Shops interested in carrying Drastly should use{" "}
        <Link
          href="/retail-inquiries"
          className="underline decoration-ink/25 underline-offset-2 transition-colors hover:decoration-ink/50"
        >
          Retail Inquiries
        </Link>
        . Friends who connect shops to the studio use distributor access above.
      </p>
    </>
  );
}

export function VendorDashboardClient({
  vendorRoles,
  initialIntros,
  attributedAccounts,
  retailAccount,
  wholesaleOrders,
  dbConnected,
  firstName,
  lastName,
  email,
  isStudioAdmin = false,
  pipelineData = null,
  activeView = "admin",
  availableViews = [],
  adminSection = "overview",
}: Props) {
  const { isSignedIn, isLoaded } = useAuth();
  const isDistributor = vendorRoles.includes("distributor");
  const isRetailer = vendorRoles.includes("retailer");
  const viewSwitcher = { availableViews, activeView };
  const showDistributorPreview =
    isStudioAdmin && PREVIEW_ALL_TRADE_VIEWS && !isDistributor;
  const showRetailerPreview =
    isStudioAdmin && PREVIEW_ALL_TRADE_VIEWS && !isRetailer;

  if (!isLoaded) {
    return (
      <div className="mt-12 max-w-md space-y-4">
        <div className="h-[2.75rem] animate-pulse rounded-sm bg-ink/5 min-[850px]:h-[3.25rem]" />
        <div className="h-11 animate-pulse rounded-sm bg-ink/5" />
      </div>
    );
  }

  if (!isSignedIn) {
    return <VendorGate />;
  }

  if (!isDistributor && !isRetailer && !isStudioAdmin) {
    return <VendorWaitlist firstName={firstName} />;
  }

  return (
    <div
      className={`mt-12 space-y-12 ${activeView === "admin" ? "max-w-4xl" : "max-w-2xl"}`}
    >
      {activeView === "admin" && isStudioAdmin ? (
        <StudioPipelinePanel
          initialData={pipelineData}
          dbConnected={dbConnected}
          adminSection={adminSection}
          {...viewSwitcher}
        />
      ) : null}

      {activeView === "distributor" && (isDistributor || showDistributorPreview) ? (
        <>
          {showDistributorPreview ? (
            <PreviewModeNotice label={TRADE_VIEW_LABELS.distributor} />
          ) : null}
          <DistributorHub
            initialIntros={initialIntros}
            attributedAccounts={attributedAccounts}
            dbConnected={dbConnected}
            firstName={firstName}
            lastName={lastName}
            email={email}
            {...viewSwitcher}
          />
        </>
      ) : null}

      {activeView === "retailer" && (isRetailer || showRetailerPreview) ? (
        <>
          {showRetailerPreview ? (
            <PreviewModeNotice label={TRADE_VIEW_LABELS.retailer} />
          ) : null}
          <RetailerHub
            retailAccount={retailAccount}
            orders={wholesaleOrders}
            dbConnected={dbConnected}
            firstName={firstName}
            lastName={lastName}
            email={email}
            {...viewSwitcher}
          />
        </>
      ) : null}
    </div>
  );
}
