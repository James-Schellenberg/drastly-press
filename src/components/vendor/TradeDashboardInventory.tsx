"use client";

import { useState } from "react";
import Link from "next/link";
import { ADMIN_CONTROL_SECTIONS } from "@/data/adminControlPanelSections";
import { TRADE_VIEW_LABELS } from "@/lib/vendor/trade-views";

type Status = "built" | "partial" | "gap";

type InventoryRow = {
  element: string;
  status: Status;
  notes: string;
};

type InventoryGroup = {
  title: string;
  href?: string;
  rows: InventoryRow[];
};

const STATUS_LABEL: Record<Status, string> = {
  built: "wired",
  partial: "partial",
  gap: "gap",
};

function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`ds-chrome ds-chrome-on-paper inline-block capitalize ${
        status === "built"
          ? "text-ink"
          : status === "partial"
            ? "text-[var(--ds-type-muted)]"
            : "italic text-[var(--ds-type-muted)]"
      }`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

const MAIN_TABS: InventoryGroup[] = [
  {
    title: TRADE_VIEW_LABELS.admin,
    href: "/vendor-dashboard?view=admin",
    rows: [
      {
        element: "Trade view switcher",
        status: "built",
        notes: "Role-based tabs; preview mode shows all views for studio admin.",
      },
      {
        element: "Control panel sub-nav",
        status: "built",
        notes: "Seven sections via ?view=admin&section=… routing.",
      },
      {
        element: "Admin inbox",
        status: "built",
        notes: "Aggregated pipeline items; jumps to the matching section.",
      },
      {
        element: "Revenue summary",
        status: "built",
        notes: "Commission accrual from wholesale_orders + retail_accounts.",
      },
      {
        element: "Desk summary",
        status: "partial",
        notes: "Tier counts from desk_memberships; no member list yet.",
      },
    ],
  },
  {
    title: TRADE_VIEW_LABELS.fulfillment,
    href: "/vendor-dashboard/fulfillment",
    rows: [
      {
        element: "Shipment queue",
        status: "built",
        notes: "Pending + completed orders from fulfillment_queue API.",
      },
      {
        element: "Channel badges",
        status: "built",
        notes: "Retail checkout vs wholesale in one queue.",
      },
      {
        element: "Mark shipped / report issue",
        status: "built",
        notes: "Issue reports flow to admin contact inbox.",
      },
      {
        element: "Shared inventory",
        status: "gap",
        notes: "Placeholder only — no stock levels or pick locations.",
      },
    ],
  },
  {
    title: TRADE_VIEW_LABELS.distributor,
    href: "/vendor-dashboard?view=distributor",
    rows: [
      {
        element: "Profile + commission",
        status: "built",
        notes: "Attributed retail partners and accrued commissions.",
      },
      {
        element: "Send intro form",
        status: "built",
        notes: "Creates connector_intros rows.",
      },
      {
        element: "Your intros list",
        status: "built",
        notes: "Status tracked in admin partners section.",
      },
      {
        element: "Resources + connector kit",
        status: "built",
        notes: "Static content for warm introductions.",
      },
    ],
  },
  {
    title: TRADE_VIEW_LABELS.retailer,
    href: "/vendor-dashboard?view=retailer",
    rows: [
      {
        element: "Trade account profile",
        status: "built",
        notes: "Linked retail_accounts after studio approval.",
      },
      {
        element: "Wholesale orders",
        status: "built",
        notes: "Orders recorded by studio or fulfillment sync.",
      },
      {
        element: "Trade assets",
        status: "partial",
        notes: "Media kit + signage copy; downloads not wired.",
      },
      {
        element: "Notifications",
        status: "gap",
        notes: "Placeholder — no preference or alert delivery.",
      },
    ],
  },
];

const CONTROL_PANEL_SECTIONS: InventoryGroup[] = [
  {
    title: "overview",
    href: "/vendor-dashboard?view=admin&section=overview",
    rows: [
      { element: "Inbox grid", status: "built", notes: "AdminInbox + revenue + desk cards." },
      {
        element: "Contact inquiries",
        status: "built",
        notes: "General, collaborations, press, fulfillment issues.",
      },
      {
        element: "Retail inquiries",
        status: "built",
        notes: "Approve → create retail_account with commission.",
      },
    ],
  },
  {
    title: "partners",
    href: "/vendor-dashboard?view=admin&section=partners",
    rows: [
      { element: "Partner CRM", status: "gap", notes: "Spreadsheet-style contacts not built." },
      { element: "Distributor applications", status: "built", notes: "Approve grants distributor role." },
      { element: "Distributor intros", status: "built", notes: "Status workflow in pipeline." },
      { element: "Retail accounts", status: "built", notes: "Link retailer, record wholesale orders." },
    ],
  },
  {
    title: "internal contacts",
    href: "/vendor-dashboard?view=admin&section=contacts",
    rows: [
      {
        element: "Press / collaborators / staff",
        status: "gap",
        notes: "Separate from inbound inquiry cards; CRM table needed.",
      },
    ],
  },
  {
    title: "desk members",
    href: "/vendor-dashboard?view=admin&section=desk",
    rows: [
      {
        element: "Membership summary",
        status: "partial",
        notes: "Reader + patron tier counts; not the same as shoppers.",
      },
      {
        element: "Member list",
        status: "gap",
        notes: "No searchable table of desk_memberships yet.",
      },
    ],
  },
  {
    title: "shoppers",
    href: "/vendor-dashboard?view=admin&section=shoppers",
    rows: [
      {
        element: "Consumer checkout users",
        status: "gap",
        notes: "orders table exists; no admin order-history UI.",
      },
      {
        element: "Desk vs shopper distinction",
        status: "partial",
        notes: "Buying a journal ≠ desk subscription unless subscribed.",
      },
    ],
  },
  {
    title: "inventory",
    href: "/vendor-dashboard?view=admin&section=inventory",
    rows: [
      { element: "SKU / stock dashboard", status: "gap", notes: "No inventory schema or admin UI." },
      { element: "Fulfillment sync", status: "gap", notes: "Queue reads orders; stock not decremented." },
    ],
  },
  {
    title: "payouts",
    href: "/vendor-dashboard?view=admin&section=payouts",
    rows: [
      { element: "Revenue summary", status: "built", notes: "Commission-focused view on payouts tab." },
      { element: "Run monthly payout", status: "built", notes: "Marks accrued commissions paid." },
      { element: "Payout history", status: "built", notes: "Batch list from payout_runs." },
    ],
  },
];

function InventoryTable({ rows }: { rows: InventoryRow[] }) {
  return (
    <ul className="mt-4 divide-y divide-ink/8 border-y border-ink/8">
      {rows.map((row) => (
        <li
          key={row.element}
          className="grid gap-2 py-4 min-[850px]:grid-cols-[1fr_auto] min-[850px]:gap-6"
        >
          <div>
            <p className="ds-paragraph">{row.element}</p>
            <p className="ds-paragraph-muted mt-1 text-sm">{row.notes}</p>
          </div>
          <StatusBadge status={row.status} />
        </li>
      ))}
    </ul>
  );
}

type Props = {
  defaultOpen?: boolean;
};

export function TradeDashboardInventory({ defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="mt-10 border-t border-ink/10 pt-10">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-baseline justify-between gap-4 text-left"
        aria-expanded={open}
      >
        <p className="ds-chrome ds-chrome-on-paper">System map</p>
        <span className="ds-paragraph-muted text-sm italic">
          {open ? "collapse" : "expand"}
        </span>
      </button>

      {open ? (
        <div className="mt-6 space-y-10">
          <p className="ds-paragraph-muted max-w-2xl italic">
            What exists on each trade tab, what talks to the database, and what
            still needs building. Desk members (reader/patron subscriptions) are
            separate from shoppers (consumer checkout on the journal shop).
          </p>

          <div>
            <p className="ds-chrome ds-chrome-on-paper">Main tabs</p>
            <div className="mt-6 space-y-8">
              {MAIN_TABS.map((group) => (
                <div key={group.title}>
                  {group.href ? (
                    <Link
                      href={group.href}
                      className="ds-paragraph underline decoration-ink/20 underline-offset-4 transition-opacity hover:opacity-80"
                    >
                      {group.title}
                    </Link>
                  ) : (
                    <p className="ds-paragraph">{group.title}</p>
                  )}
                  <InventoryTable rows={group.rows} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="ds-chrome ds-chrome-on-paper">Control panel sections</p>
            <div className="mt-6 space-y-8">
              {CONTROL_PANEL_SECTIONS.map((group) => (
                <div key={group.title}>
                  {group.href ? (
                    <Link
                      href={group.href}
                      className="ds-paragraph underline decoration-ink/20 underline-offset-4 transition-opacity hover:opacity-80"
                    >
                      {group.title}
                    </Link>
                  ) : (
                    <p className="ds-paragraph">{group.title}</p>
                  )}
                  <InventoryTable rows={group.rows} />
                </div>
              ))}
            </div>
          </div>

          <p className="ds-paragraph-muted text-sm italic">
            Sub-nav labels:{" "}
            {ADMIN_CONTROL_SECTIONS.map((s) => s.label).join(" · ")}.
          </p>
        </div>
      ) : null}
    </section>
  );
}
