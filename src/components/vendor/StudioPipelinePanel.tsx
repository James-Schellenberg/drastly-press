"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminDeskSummary } from "@/components/vendor/AdminDeskSummary";
import { AdminInbox } from "@/components/vendor/AdminInbox";
import { AdminOpsPlaceholder } from "@/components/vendor/AdminOpsPlaceholder";
import { AdminRevenueSummary } from "@/components/vendor/AdminRevenueSummary";
import { ControlPanelSubNav } from "@/components/vendor/ControlPanelSubNav";
import { TradeDashboardInventory } from "@/components/vendor/TradeDashboardInventory";
import { TradeViewSwitcher } from "@/components/vendor/TradeViewSwitcher";
import { VendorSection } from "@/components/vendor/VendorSection";
import type { AdminControlSectionId } from "@/data/adminControlPanelSections";
import type { TradeViewId } from "@/lib/vendor/trade-views";
import type { AdminInboxItem, ConnectorIntroStatus, RetailContactInquiry } from "@/types/database";
import type { StudioPipelineData } from "@/lib/db/vendor-pipeline";

type PipelineData = StudioPipelineData;

type Props = {
  initialData?: PipelineData | null;
  dbConnected: boolean;
  availableViews?: TradeViewId[];
  activeView?: TradeViewId;
  adminSection?: AdminControlSectionId;
};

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

export function StudioPipelinePanel({
  initialData,
  dbConnected,
  availableViews = [],
  activeView = "admin",
  adminSection = "overview",
}: Props) {
  const router = useRouter();
  const [data, setData] = useState<PipelineData | null>(initialData ?? null);
  const [loading, setLoading] = useState(!initialData && dbConnected);
  const [error, setError] = useState<string | null>(
    !dbConnected ? "Database not connected — add DATABASE_URL." : null,
  );
  const [busy, setBusy] = useState<string | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const pendingScrollRef = useRef<string | null>(null);

  function scrollToSection(key: string) {
    sectionRefs.current[key]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function navigateAndScroll(section: AdminControlSectionId, refKey: string) {
    if (adminSection !== section) {
      pendingScrollRef.current = refKey;
      router.push(`/vendor-dashboard?view=admin&section=${section}`);
      return;
    }
    scrollToSection(refKey);
  }

  function handleInboxSelect(item: AdminInboxItem) {
    switch (item.kind) {
      case "contact_general":
        navigateAndScroll("overview", "contact-general");
        break;
      case "contact_press":
        navigateAndScroll("overview", "contact-press");
        break;
      case "contact_collaborations":
        navigateAndScroll("overview", "contact-collaborations");
        break;
      case "contact_fulfillment_issue":
        navigateAndScroll("overview", "contact-fulfillment");
        break;
      case "retail_inquiry":
        navigateAndScroll("overview", "retail");
        break;
      case "distributor_application":
        navigateAndScroll("partners", "distributor-apps");
        break;
      case "link_account":
        navigateAndScroll("partners", "accounts");
        break;
      case "payout":
        navigateAndScroll("payouts", "payouts");
        break;
      case "intro":
        navigateAndScroll("partners", "intros");
        break;
    }
  }

  useEffect(() => {
    if (!pendingScrollRef.current) return;
    const key = pendingScrollRef.current;
    pendingScrollRef.current = null;
    requestAnimationFrame(() => scrollToSection(key));
  }, [adminSection]);

  const load = useCallback(async () => {
    if (!dbConnected) {
      setError("Database not connected — add DATABASE_URL.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);

      const res = await fetch("/api/vendor/admin/pipeline", {
        signal: controller.signal,
        credentials: "same-origin",
      });
      window.clearTimeout(timeout);

      const body = (await res.json()) as PipelineData & { error?: string };
      if (!res.ok) {
        throw new Error(body.error ?? "Could not load pipeline.");
      }
      setData(body);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setError("Pipeline timed out. Refresh the page to try again.");
      } else {
        setError(
          err instanceof Error ? err.message : "Could not load pipeline.",
        );
      }
    } finally {
      setLoading(false);
    }
  }, [dbConnected]);

  useEffect(() => {
    if (!initialData && dbConnected) {
      void load();
    }
  }, [initialData, dbConnected, load]);

  async function approveInquiry(
    inquiry: RetailContactInquiry,
    form: FormData,
  ) {
    setBusy(inquiry.id);
    try {
      const res = await fetch(
        `/api/vendor/admin/inquiries/${inquiry.id}/approve`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            businessName: form.get("businessName"),
            city: form.get("city"),
            sourceIntroId: form.get("sourceIntroId") || undefined,
            distributorUserId: form.get("distributorUserId") || undefined,
            commissionRate: form.get("commissionRate")
              ? Number(form.get("commissionRate"))
              : undefined,
          }),
        },
      );
      if (!res.ok) throw new Error("Approve failed.");
      await load();
    } finally {
      setBusy(null);
    }
  }

  async function declineInquiry(id: string) {
    setBusy(id);
    try {
      await fetch(`/api/vendor/admin/inquiries/${id}/decline`, { method: "POST" });
      await load();
    } finally {
      setBusy(null);
    }
  }

  async function updateIntroStatus(introId: string, status: ConnectorIntroStatus) {
    setBusy(introId);
    try {
      await fetch(`/api/vendor/admin/intros/${introId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      await load();
    } finally {
      setBusy(null);
    }
  }

  async function linkRetailer(accountId: string, form: FormData) {
    setBusy(accountId);
    try {
      const res = await fetch(`/api/vendor/admin/retail-accounts/${accountId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "link_retailer",
          retailerEmail: form.get("retailerEmail"),
        }),
      });
      if (!res.ok) throw new Error("Link failed.");
      await load();
    } finally {
      setBusy(null);
    }
  }

  async function createOrder(accountId: string, form: FormData) {
    setBusy(`order-${accountId}`);
    try {
      const totalDollars = Number(form.get("totalDollars"));
      const res = await fetch("/api/vendor/admin/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          retailAccountId: accountId,
          orderRef: form.get("orderRef"),
          totalCents: Math.round(totalDollars * 100),
        }),
      });
      if (!res.ok) throw new Error("Order failed.");
      await load();
    } finally {
      setBusy(null);
    }
  }

  async function approveDistributorApplication(id: string) {
    setBusy(id);
    try {
      const res = await fetch(`/api/vendor/admin/applications/${id}/approve`, {
        method: "POST",
      });
      if (!res.ok) throw new Error("Approve failed.");
      await load();
    } finally {
      setBusy(null);
    }
  }

  async function runPayout() {
    setBusy("payout");
    try {
      const res = await fetch("/api/vendor/admin/payouts", { method: "POST" });
      if (!res.ok) throw new Error("Payout failed.");
      await load();
    } finally {
      setBusy(null);
    }
  }

  if (loading) {
    return <p className="ds-paragraph-muted italic">Loading…</p>;
  }

  if (error || !data) {
    return (
      <p className="ds-paragraph-muted italic">{error ?? "Unavailable."}</p>
    );
  }

  const {
    inbox,
    revenue,
    desk,
    generalInquiries,
    pressInquiries,
    collaborationInquiries,
    fulfillmentIssues,
    retailInquiries,
    distributorApplications,
    intros,
    accounts,
    distributors,
    payouts,
  } = data;

  function renderContactCards(
    inquiries: RetailContactInquiry[],
    emptyLabel: string,
  ) {
    if (inquiries.length === 0) {
      return <p className="ds-paragraph-muted italic">{emptyLabel}</p>;
    }
    return (
      <ul className="max-w-2xl space-y-8">
        {inquiries.map((inquiry) => (
          <li
            key={inquiry.id}
            className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="ds-paragraph">
                {inquiry.organization ?? inquiry.name}
              </p>
              <p className="ds-chrome ds-chrome-on-paper capitalize">
                {inquiry.pipeline_status}
              </p>
            </div>
            <p className="ds-paragraph-muted mt-2">
              {inquiry.name} · {inquiry.email}
            </p>
            <p className="ds-paragraph mt-4">{inquiry.message}</p>
            {inquiry.pipeline_status === "open" ? (
              <button
                type="button"
                disabled={busy === inquiry.id}
                onClick={() => void declineInquiry(inquiry.id)}
                className="ds-button mt-6 border border-ink/15 px-5 py-2.5"
              >
                Mark resolved
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <TradeViewSwitcher
        availableViews={availableViews}
        activeView={activeView}
        placement="top"
      />

      <ControlPanelSubNav activeSection={adminSection} />

      {adminSection === "overview" ? (
        <>
          <div className="mt-8 grid gap-6 min-[850px]:grid-cols-[1.4fr_1fr] min-[850px]:gap-8">
            <AdminInbox items={inbox} onSelect={handleInboxSelect} />
            <div className="space-y-6">
              <AdminRevenueSummary revenue={revenue} />
              <AdminDeskSummary desk={desk} />
            </div>
          </div>

          <div ref={(el) => { sectionRefs.current["contact-general"] = el; }}>
            <VendorSection label="General inquiries">
              {renderContactCards(generalInquiries, "No general inquiries.")}
            </VendorSection>
          </div>

          <div ref={(el) => { sectionRefs.current["contact-collaborations"] = el; }}>
            <VendorSection label="Collaboration requests">
              {renderContactCards(collaborationInquiries, "No collaboration requests.")}
            </VendorSection>
          </div>

          <div ref={(el) => { sectionRefs.current["contact-press"] = el; }}>
            <VendorSection label="Press inquiries">
              {renderContactCards(pressInquiries, "No press inquiries.")}
            </VendorSection>
          </div>

          <div ref={(el) => { sectionRefs.current["contact-fulfillment"] = el; }}>
            <VendorSection label="Fulfillment issues">
              {renderContactCards(fulfillmentIssues, "No fulfillment issues reported.")}
            </VendorSection>
          </div>

          <div ref={(el) => { sectionRefs.current.retail = el; }}>
            <VendorSection
              label="Retail inquiries"
              description="Shops that wrote in through Retail Inquiries."
            >
              {retailInquiries.length === 0 ? (
                <p className="ds-paragraph-muted italic">No inquiries yet.</p>
              ) : (
                <ul className="max-w-2xl space-y-8">
                  {retailInquiries.map((inquiry) => (
                    <li
                      key={inquiry.id}
                      className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="ds-paragraph">
                          {inquiry.organization ?? inquiry.name}
                        </p>
                        <p className="ds-chrome ds-chrome-on-paper capitalize">
                          {inquiry.pipeline_status}
                        </p>
                      </div>
                      <p className="ds-paragraph-muted mt-2">
                        {inquiry.name} · {inquiry.email}
                      </p>
                      <p className="ds-paragraph mt-4">{inquiry.message}</p>
                      {inquiry.pipeline_status === "open" ? (
                        <form
                          className="mt-6 space-y-4"
                          onSubmit={(e) => {
                            e.preventDefault();
                            void approveInquiry(
                              inquiry,
                              new FormData(e.currentTarget),
                            );
                          }}
                        >
                          <input
                            name="businessName"
                            required
                            placeholder="Shop name"
                            defaultValue={inquiry.organization ?? inquiry.name}
                            className="ds-ui w-full border border-ink/12 bg-transparent px-4 py-2.5"
                          />
                          <input
                            name="city"
                            placeholder="City"
                            className="ds-ui w-full border border-ink/12 bg-transparent px-4 py-2.5"
                          />
                          <select
                            name="sourceIntroId"
                            className="ds-ui w-full border border-ink/12 bg-transparent px-4 py-2.5"
                          >
                            <option value="">No referring intro</option>
                            {intros.map((intro) => (
                              <option key={intro.id} value={intro.id}>
                                {intro.shop_name} — {intro.distributor_name ?? intro.distributor_email}
                              </option>
                            ))}
                          </select>
                          <select
                            name="distributorUserId"
                            className="ds-ui w-full border border-ink/12 bg-transparent px-4 py-2.5"
                          >
                            <option value="">No distributor (studio direct)</option>
                            {distributors.map((d) => (
                              <option key={d.id} value={d.id}>
                                {d.display_name ?? d.email}
                              </option>
                            ))}
                          </select>
                          <input
                            name="commissionRate"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            defaultValue="0.10"
                            placeholder="Commission rate (0.10 = 10%)"
                            className="ds-ui w-full border border-ink/12 bg-transparent px-4 py-2.5"
                          />
                          <div className="flex flex-wrap gap-3">
                            <button
                              type="submit"
                              disabled={busy === inquiry.id}
                              className="ds-button-filled border border-navy/25 bg-navy px-5 py-2.5"
                            >
                              Approve & create account
                            </button>
                            <button
                              type="button"
                              disabled={busy === inquiry.id}
                              onClick={() => void declineInquiry(inquiry.id)}
                              className="ds-button border border-ink/15 px-5 py-2.5"
                            >
                              Decline
                            </button>
                          </div>
                        </form>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </VendorSection>
          </div>

          <TradeDashboardInventory />
        </>
      ) : null}

      {adminSection === "partners" ? (
        <>
          <div className="mt-8">
            <AdminOpsPlaceholder
              title="Partner CRM"
              summary="Spreadsheet-style view of distributors, retailers, and relationship notes — separate from inbound inquiry cards on overview."
              planned={[
                "Sortable table of active partners with status and last touch",
                "Link to distributor intros and retail accounts",
                "Export for studio bookkeeping",
              ]}
              gaps={[
                "No partner_contacts or CRM table in schema",
                "No unified search across distributors and retailers",
              ]}
            />
          </div>

          <div ref={(el) => { sectionRefs.current["distributor-apps"] = el; }}>
            <VendorSection
              label="Distributor applications"
              description="Requests from Become a Distributor on the site."
            >
              {distributorApplications.length === 0 ? (
                <p className="ds-paragraph-muted italic">No applications yet.</p>
              ) : (
                <ul className="max-w-2xl space-y-8">
                  {distributorApplications.map((app) => (
                    <li
                      key={app.id}
                      className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="ds-paragraph">{app.name}</p>
                        <p className="ds-chrome ds-chrome-on-paper capitalize">
                          {app.pipeline_status}
                        </p>
                      </div>
                      <p className="ds-paragraph-muted mt-2">{app.email}</p>
                      {app.organization ? (
                        <p className="ds-paragraph-muted mt-1">{app.organization}</p>
                      ) : null}
                      <p className="ds-paragraph mt-4">{app.message}</p>
                      {app.pipeline_status === "open" ? (
                        <div className="mt-6 flex flex-wrap gap-3">
                          <button
                            type="button"
                            disabled={busy === app.id}
                            onClick={() => void approveDistributorApplication(app.id)}
                            className="ds-button-filled border border-navy/25 bg-navy px-5 py-2.5"
                          >
                            Approve & grant access
                          </button>
                          <button
                            type="button"
                            disabled={busy === app.id}
                            onClick={() => void declineInquiry(app.id)}
                            className="ds-button border border-ink/15 px-5 py-2.5"
                          >
                            Decline
                          </button>
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </VendorSection>
          </div>

          <div ref={(el) => { sectionRefs.current.intros = el; }}>
            <VendorSection label="Distributor intros">
              {intros.length === 0 ? (
                <p className="ds-paragraph-muted italic">No intros yet.</p>
              ) : (
                <ul className="max-w-2xl divide-y divide-ink/10 border-y border-ink/10">
                  {intros.map((intro) => (
                    <li key={intro.id} className="py-5">
                      <p className="ds-paragraph">{intro.shop_name}</p>
                      <p className="ds-paragraph-muted mt-1">
                        {intro.city} · {intro.distributor_name ?? intro.distributor_email}
                      </p>
                      <select
                        value={intro.status}
                        disabled={busy === intro.id}
                        onChange={(e) =>
                          void updateIntroStatus(
                            intro.id,
                            e.target.value as ConnectorIntroStatus,
                          )
                        }
                        className="ds-ui mt-4 border border-ink/12 bg-transparent px-3 py-2"
                      >
                        <option value="submitted">Submitted</option>
                        <option value="in_conversation">In conversation</option>
                        <option value="activated">Activated</option>
                      </select>
                    </li>
                  ))}
                </ul>
              )}
            </VendorSection>
          </div>

          <div ref={(el) => { sectionRefs.current.accounts = el; }}>
            <VendorSection label="Retail accounts">
              {accounts.length === 0 ? (
                <p className="ds-paragraph-muted italic">No accounts yet.</p>
              ) : (
                <ul className="max-w-2xl space-y-8">
                  {accounts.map((account) => (
                    <li
                      key={account.id}
                      className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5"
                    >
                      <p className="ds-paragraph">{account.business_name}</p>
                      <p className="ds-paragraph-muted mt-2 capitalize">
                        {account.status}
                        {account.city ? ` · ${account.city}` : ""}
                        {account.distributor_name
                          ? ` · via ${account.distributor_name}`
                          : ""}
                      </p>
                      <p className="ds-mini mt-2">
                        Accrued {formatCents(account.total_accrued_cents)} this month{" "}
                        {formatCents(account.month_accrued_cents)}
                      </p>

                      {!account.clerk_user_id ? (
                        <form
                          className="mt-4 flex flex-wrap gap-2"
                          onSubmit={(e) => {
                            e.preventDefault();
                            void linkRetailer(account.id, new FormData(e.currentTarget));
                          }}
                        >
                          <input
                            name="retailerEmail"
                            type="email"
                            required
                            placeholder="Retailer email (Clerk)"
                            className="ds-ui min-w-[14rem] flex-1 border border-ink/12 bg-transparent px-4 py-2.5"
                          />
                          <button
                            type="submit"
                            disabled={busy === account.id}
                            className="ds-button-filled border border-navy/25 bg-navy px-4 py-2.5"
                          >
                            Link & grant access
                          </button>
                        </form>
                      ) : null}

                      <form
                        className="mt-4 flex flex-wrap gap-2"
                        onSubmit={(e) => {
                          e.preventDefault();
                          void createOrder(account.id, new FormData(e.currentTarget));
                        }}
                      >
                        <input
                          name="orderRef"
                          required
                          placeholder="Order ref (PO-001)"
                          className="ds-ui min-w-[8rem] border border-ink/12 bg-transparent px-4 py-2.5"
                        />
                        <input
                          name="totalDollars"
                          type="number"
                          step="0.01"
                          min="0"
                          required
                          placeholder="Total USD"
                          className="ds-ui w-28 border border-ink/12 bg-transparent px-4 py-2.5"
                        />
                        <button
                          type="submit"
                          disabled={busy === `order-${account.id}`}
                          className="ds-button border border-ink/15 px-4 py-2.5"
                        >
                          Record wholesale order
                        </button>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </VendorSection>
          </div>
        </>
      ) : null}

      {adminSection === "contacts" ? (
        <div className="mt-8">
          <AdminOpsPlaceholder
            title="Internal contacts"
            summary="Press, collaborators, and studio staff — people you reach out to, not inbound form submissions (those live on overview)."
            planned={[
              "Directory with role tags: press, collaborator, studio",
              "Last contact date and notes per person",
              "Quick link to send from studio email",
            ]}
            gaps={[
              "No internal_contacts table",
              "Press/collaboration inquiry cards are read-only resolve — not a CRM",
              "No import from address book or Clerk org",
            ]}
          />
        </div>
      ) : null}

      {adminSection === "desk" ? (
        <>
          <div className="mt-8 max-w-2xl">
            <AdminDeskSummary desk={desk} />
          </div>
          <VendorSection
            label="Desk members"
            description="Reader and patron subscriptions to The Desk — literary membership, not trade partners or journal shoppers."
          >
            <AdminOpsPlaceholder
              title="Member list"
              summary="Searchable table of desk_memberships with tier, status, and renewal date."
              planned={[
                "Filter by reader vs patron tier",
                "Stripe subscription status sync",
                "Cancel / comp membership actions",
              ]}
              gaps={[
                "Summary counts only — no per-member rows in admin",
                "No link from a shopper order to desk membership",
              ]}
            />
          </VendorSection>
        </>
      ) : null}

      {adminSection === "shoppers" ? (
        <div className="mt-8">
          <AdminOpsPlaceholder
            title="Shoppers"
            summary="Consumer checkout users who buy journals and goods on the public shop. A shopper is not a desk member unless they also subscribe to reader or patron tiers."
            planned={[
              "Order history table from orders table",
              "Filter by product, date, fulfillment status",
              "Customer email and shipping summary per order",
            ]}
            gaps={[
              "orders table exists but no admin browse UI",
              "No distinction UI between one-time buyer and repeat shopper",
              "Consumer orders appear in fulfillment queue only — not here",
            ]}
          />
        </div>
      ) : null}

      {adminSection === "inventory" ? (
        <div className="mt-8">
          <AdminOpsPlaceholder
            title="Inventory management"
            summary="Studio-wide stock levels, SKUs, and sync with the fulfillment pipeline."
            planned={[
              "SKU catalog with on-hand counts",
              "Low-stock alerts for fulfillment partners",
              "Reserve stock when orders enter the queue",
            ]}
            gaps={[
              "No inventory schema or admin API",
              "Fulfillment shared inventory section is placeholder only",
              "Wholesale and retail channels do not decrement stock",
            ]}
          />
        </div>
      ) : null}

      {adminSection === "payouts" ? (
        <>
          <div className="mt-8 max-w-2xl">
            <AdminRevenueSummary revenue={revenue} />
          </div>

          <div ref={(el) => { sectionRefs.current.payouts = el; }}>
            <VendorSection
              label="Payouts"
              description="Mark all accrued commissions through this month as paid."
            >
              <button
                type="button"
                disabled={busy === "payout"}
                onClick={() => void runPayout()}
                className="ds-button-filled border border-navy/25 bg-navy px-5 py-2.5"
              >
                Run monthly payout
              </button>
              {payouts.length > 0 ? (
                <ul className="mt-6 max-w-xl divide-y divide-ink/10 border-y border-ink/10">
                  {payouts.map((batch) => (
                    <li key={batch.id} className="py-4">
                      <p className="ds-paragraph">
                        {formatCents(batch.total_cents)} · {batch.commission_count}{" "}
                        commissions
                      </p>
                      <p className="ds-paragraph-muted mt-1">
                        {formatDate(batch.period_month)} · {formatDate(batch.created_at)}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : null}
            </VendorSection>
          </div>
        </>
      ) : null}
    </>
  );
}
