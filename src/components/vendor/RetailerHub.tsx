import Link from "next/link";
import { TradeViewSwitcher } from "@/components/vendor/TradeViewSwitcher";
import { VendorProfileFields } from "@/components/vendor/VendorProfileFields";
import { VendorSection } from "@/components/vendor/VendorSection";
import { retailTradeKit } from "@/data/retailTradeKit";
import type { TradeViewId } from "@/lib/vendor/trade-views";
import type { RetailAccount, WholesaleOrder } from "@/types/database";

type Props = {
  retailAccount: RetailAccount | null;
  orders: WholesaleOrder[] | null;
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

function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatStatus(status: string): string {
  return status.replace(/_/g, " ");
}

export function RetailerHub({
  retailAccount,
  orders,
  dbConnected,
  firstName,
  lastName,
  email,
  availableViews = [],
  activeView = "retailer",
}: Props) {
  const profileFields = [
    { label: "Name", value: displayName(firstName, lastName) },
    { label: "Email", value: email ?? "—" },
    { label: "Role", value: "Retailer" },
    {
      label: "Shop",
      value: retailAccount?.business_name ?? "Pending link",
    },
    {
      label: "City",
      value: retailAccount?.city ?? "—",
    },
    {
      label: "Status",
      value: retailAccount?.status ?? "—",
    },
  ];

  return (
    <>
      <VendorProfileFields fields={profileFields} />
      <TradeViewSwitcher
        availableViews={availableViews}
        activeView={activeView}
      />

      {!retailAccount ? (
        <p className="ds-paragraph-muted mt-8 max-w-xl italic">
          Your trade account will appear here once the studio links your shop
          after wholesale approval.
        </p>
      ) : null}

      <VendorSection label="Orders">
        {!dbConnected ? (
          <p className="ds-paragraph-muted max-w-xl italic">
            Database not connected — add DATABASE_URL to load wholesale orders.
          </p>
        ) : orders && orders.length > 0 ? (
          <ul className="max-w-xl divide-y divide-ink/10 border-y border-ink/10">
            {orders.map((order) => (
              <li key={order.id} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="ds-paragraph">{order.order_ref}</p>
                  <p className="ds-chrome ds-chrome-on-paper capitalize">
                    {formatStatus(order.status)}
                  </p>
                </div>
                <p className="ds-paragraph-muted mt-2">
                  {formatCents(order.total_cents)} · {formatDate(order.ordered_at)}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="ds-paragraph-muted max-w-xl">
            Orders appear here after your first wholesale order.
          </p>
        )}
        <p className="ds-paragraph-muted mt-6 max-w-xl italic">
          {retailTradeKit.wholesaleNote}
        </p>
      </VendorSection>

      <VendorSection
        label="Trade assets"
        description="Media kit and signage for approved trade partners."
      >
        <div className="max-w-xl space-y-6">
          <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5 min-[850px]:px-6">
            <p className="ds-chrome ds-chrome-on-paper">
              {retailTradeKit.mediaKit.label}
            </p>
            <p className="ds-paragraph-muted mt-3 italic">
              {retailTradeKit.mediaKit.note}
            </p>
            <ul className="ds-paragraph mt-4 list-inside list-disc space-y-2">
              {retailTradeKit.mediaKit.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5 min-[850px]:px-6">
            <p className="ds-chrome ds-chrome-on-paper">
              {retailTradeKit.signage.label}
            </p>
            <p className="ds-paragraph-muted mt-3 italic">
              {retailTradeKit.signage.note}
            </p>
            <ul className="ds-paragraph mt-4 list-inside list-disc space-y-2">
              {retailTradeKit.signage.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </VendorSection>

      <VendorSection label="Notifications">
        <p className="ds-paragraph-muted max-w-xl italic">
          Drop alerts and wholesale updates will appear here when notification
          preferences are wired for trade partners.
        </p>
      </VendorSection>

      <VendorSection label="Retail inquiries">
        <p className="ds-paragraph max-w-xl">
          Need to update shop details or ask about wholesale? Write through
          Retail Inquiries.
        </p>
        <Link href="/retail-inquiries" className="ds-link mt-4 inline-block">
          Retail Inquiries
        </Link>
      </VendorSection>
    </>
  );
}
