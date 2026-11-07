"use client";

import Link from "next/link";
import { useState } from "react";
import { AttributedAccountsList } from "@/components/vendor/AttributedAccountsList";
import { CommissionSummary } from "@/components/vendor/CommissionSummary";
import { ConnectorKitSection } from "@/components/vendor/ConnectorKitSection";
import { DistributorResourcesSection } from "@/components/vendor/DistributorResourcesSection";
import { SendIntroForm } from "@/components/vendor/SendIntroForm";
import { TradeViewSwitcher } from "@/components/vendor/TradeViewSwitcher";
import { VendorProfileFields } from "@/components/vendor/VendorProfileFields";
import { VendorSection } from "@/components/vendor/VendorSection";
import { YourIntrosList } from "@/components/vendor/YourIntrosList";
import type { TradeViewId } from "@/lib/vendor/trade-views";
import type {
  ConnectorIntro,
  DistributorAttributedAccount,
} from "@/types/database";

type Props = {
  initialIntros: ConnectorIntro[];
  attributedAccounts: DistributorAttributedAccount[];
  dbConnected: boolean;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  availableViews?: TradeViewId[];
  activeView?: TradeViewId;
};

function displayName(firstName?: string | null, lastName?: string | null) {
  const parts = [firstName, lastName].filter(Boolean);
  return parts.length > 0 ? parts.join(" ") : "—";
}

export function DistributorHub({
  initialIntros,
  attributedAccounts,
  dbConnected,
  firstName,
  lastName,
  email,
  availableViews = [],
  activeView = "distributor",
}: Props) {
  const [intros, setIntros] = useState(initialIntros);

  const profileFields = [
    { label: "Name", value: displayName(firstName, lastName) },
    { label: "Email", value: email ?? "—" },
    { label: "Role", value: "Distributor" },
    {
      label: "Partners",
      value: String(attributedAccounts.length),
    },
  ];

  return (
    <>
      <VendorProfileFields fields={profileFields} />
      <TradeViewSwitcher
        availableViews={availableViews}
        activeView={activeView}
      />

      <VendorSection
        label="Commission"
        description="Upcoming payout totals from wholesale on your attributed retail partners."
      >
        <CommissionSummary
          accounts={attributedAccounts}
          dbConnected={dbConnected}
        />
      </VendorSection>

      <VendorSection
        label="Retail partners"
        description="Shops the studio has connected to you."
      >
        <AttributedAccountsList
          accounts={attributedAccounts}
          dbConnected={dbConnected}
        />
      </VendorSection>

      <VendorSection
        label="Send Drastly"
        description="Introduce a bookstore or boutique. We will take the conversation from here."
      >
        <SendIntroForm
          onSubmitted={(intro) => setIntros((prev) => [intro, ...prev])}
        />
      </VendorSection>

      <VendorSection label="Your intros">
        <YourIntrosList intros={intros} dbConnected={dbConnected} />
      </VendorSection>

      <VendorSection
        label="Resources"
        description="Materials to share with shops when you make an introduction."
      >
        <DistributorResourcesSection />
      </VendorSection>

      <VendorSection
        label="Connector kit"
        description="Language for a warm, literary introduction."
      >
        <ConnectorKitSection />
      </VendorSection>

      <VendorSection label="The Desk">
        <p className="ds-paragraph max-w-xl">
          Writing from the house—essays, letters, and guests. Membership lives
          there, separate from trade business.
        </p>
        <Link href="/desk" className="ds-link mt-4 inline-block">
          Visit The Desk
        </Link>
      </VendorSection>
    </>
  );
}
