"use client";

import { useCallback, useEffect, useState } from "react";
import { TradeViewSwitcher } from "@/components/vendor/TradeViewSwitcher";
import { VendorSection } from "@/components/vendor/VendorSection";
import type { TradeViewId } from "@/lib/vendor/trade-views";
import {
  PACKING_INSTRUCTIONS_PLACEHOLDER,
} from "@/lib/fulfillment/utils";
import type {
  FulfillmentChannel,
  FulfillmentQueueItem,
  FulfillmentShippingAddress,
} from "@/types/database";

type QueueData = {
  pending: FulfillmentQueueItem[];
  completed: FulfillmentQueueItem[];
};

type Props = {
  initialData: QueueData | null;
  dbConnected: boolean;
  availableViews?: TradeViewId[];
  activeView?: TradeViewId;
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

function formatAddress(address: FulfillmentShippingAddress | null): string {
  if (!address) return "Address pending";
  const parts = [
    address.name,
    address.line1,
    address.line2,
    [address.city, address.state, address.postal_code].filter(Boolean).join(", "),
    address.country,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(" · ") : "Address pending";
}

function ChannelBadge({ channel }: { channel: FulfillmentChannel }) {
  const isRetail = channel === "retail";
  return (
    <span
      className={`ds-chrome ds-chrome-on-paper inline-block rounded-sm px-2 py-0.5 capitalize ${
        isRetail ? "bg-burgundy/15 text-ink" : "bg-ink/8 text-ink"
      }`}
    >
      {channel}
    </span>
  );
}

function FulfillmentOrderCard({
  order,
  onShipped,
  onIssueReported,
}: {
  order: FulfillmentQueueItem;
  onShipped: (order: FulfillmentQueueItem) => void;
  onIssueReported: (orderId: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [issueOpen, setIssueOpen] = useState(false);
  const [issueMessage, setIssueMessage] = useState("");
  const [issueError, setIssueError] = useState<string | null>(null);
  const [issueSent, setIssueSent] = useState(false);
  const isPending = order.fulfillment_status === "pending";

  async function markShipped() {
    setBusy(true);
    try {
      const res = await fetch(
        `/api/vendor/fulfillment/orders/${order.id}/ship`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ channel: order.channel }),
        },
      );
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Could not mark shipped.");
      }
      onShipped(order);
    } catch (error) {
      window.alert(
        error instanceof Error ? error.message : "Could not mark shipped.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitIssue(event: React.FormEvent) {
    event.preventDefault();
    setIssueError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/vendor/fulfillment/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.id,
          channel: order.channel,
          orderRef: order.order_ref,
          message: issueMessage,
        }),
      });
      const data = (await res.json()) as { error?: string; ok?: boolean };
      if (!res.ok) {
        throw new Error(data.error ?? "Could not send issue report.");
      }
      setIssueSent(true);
      setIssueOpen(false);
      setIssueMessage("");
      onIssueReported(order.id);
    } catch (error) {
      setIssueError(
        error instanceof Error ? error.message : "Could not send issue report.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <li
      id={order.id}
      className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5 min-[850px]:px-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="ds-paragraph">{order.order_ref}</p>
            <ChannelBadge channel={order.channel} />
          </div>
          <p className="ds-paragraph-muted mt-2">
            {formatCents(order.total_cents)} · {formatDate(order.ordered_at)}
          </p>
        </div>
        {isPending ? (
          <button
            type="button"
            onClick={markShipped}
            disabled={busy}
            className="ds-button-filled border border-navy/25 bg-navy px-4 py-2 text-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Mark shipped
          </button>
        ) : (
          <p className="ds-chrome ds-chrome-on-paper capitalize">
            Shipped
            {order.shipped_at ? ` · ${formatDate(order.shipped_at)}` : ""}
          </p>
        )}
      </div>

      <div className="mt-5 grid gap-5 min-[850px]:grid-cols-2">
        <div>
          <p className="ds-chrome ds-chrome-on-paper">Ship to</p>
          <p className="ds-paragraph mt-2">{formatAddress(order.shipping_address)}</p>
        </div>
        <div>
          <p className="ds-chrome ds-chrome-on-paper">Line items</p>
          {order.line_items.length > 0 ? (
            <ul className="ds-paragraph mt-2 space-y-1">
              {order.line_items.map((item, index) => (
                <li key={`${order.id}-item-${index}`}>
                  {item.quantity != null ? `${item.quantity}× ` : ""}
                  {item.title ?? item.sku ?? "Item"}
                </li>
              ))}
            </ul>
          ) : (
            <p className="ds-paragraph-muted mt-2 italic">Line items pending</p>
          )}
        </div>
      </div>

      <div className="mt-5 rounded-[var(--ds-tile-radius)] border border-ink/8 bg-cream/40 px-4 py-4">
        <p className="ds-chrome ds-chrome-on-paper">
          Packing · {order.packing_profile}
        </p>
        <p className="ds-paragraph-muted mt-2 italic">
          {PACKING_INSTRUCTIONS_PLACEHOLDER[order.packing_profile]}
        </p>
        {order.packing_instructions_id ? (
          <p className="ds-paragraph-muted mt-2 text-sm">
            Instructions id: {order.packing_instructions_id}
          </p>
        ) : null}
      </div>

      {isPending ? (
        <div className="mt-5">
          {issueSent ? (
            <p className="ds-paragraph-muted italic">
              Issue reported — studio admin will follow up in the inbox.
            </p>
          ) : issueOpen ? (
            <form onSubmit={submitIssue} className="max-w-xl space-y-3">
              <label className="block">
                <span className="ds-chrome ds-chrome-on-paper">
                  Report issue to admin
                </span>
                <textarea
                  value={issueMessage}
                  onChange={(event) => setIssueMessage(event.target.value)}
                  rows={3}
                  className="ds-paragraph mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2"
                  placeholder="Missing item, address problem, packing question…"
                  required
                  minLength={10}
                />
              </label>
              {issueError ? (
                <p className="ds-paragraph text-sm text-burgundy">{issueError}</p>
              ) : null}
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={busy}
                  className="ds-button-filled border border-ink/15 bg-parchment px-4 py-2 text-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Send to admin
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIssueOpen(false);
                    setIssueError(null);
                  }}
                  className="ds-link text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIssueOpen(true)}
              className="ds-link text-sm"
            >
              Report issue to admin
            </button>
          )}
        </div>
      ) : null}
    </li>
  );
}

export function FulfillmentPanel({
  initialData,
  dbConnected,
  availableViews = [],
  activeView = "fulfillment",
}: Props) {
  const [data, setData] = useState<QueueData | null>(initialData);
  const [loading, setLoading] = useState(!initialData && dbConnected);
  const [error, setError] = useState<string | null>(
    !dbConnected ? "Database not connected — add DATABASE_URL." : null,
  );
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!dbConnected) {
      setError("Database not connected — add DATABASE_URL.");
      setLoading(false);
      return;
    }

    setRefreshing(true);
    setError(null);
    try {
      const res = await fetch("/api/vendor/fulfillment/orders");
      if (!res.ok) {
        const body = (await res.json()) as { error?: string };
        throw new Error(body.error ?? "Could not load queue.");
      }
      const body = (await res.json()) as QueueData;
      setData(body);
    } catch (loadError) {
      setError(
        loadError instanceof Error ? loadError.message : "Could not load queue.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [dbConnected]);

  useEffect(() => {
    if (!initialData && dbConnected) {
      void load();
    }
  }, [initialData, dbConnected, load]);

  function handleShipped(order: FulfillmentQueueItem) {
    setData((current) => {
      if (!current) return current;
      const nextPending = current.pending.filter((row) => row.id !== order.id);
      const shippedOrder = {
        ...order,
        fulfillment_status: "shipped" as const,
        shipped_at: new Date().toISOString(),
      };
      return {
        pending: nextPending,
        completed: [shippedOrder, ...current.completed],
      };
    });
  }

  const pending = data?.pending ?? [];
  const completed = data?.completed ?? [];

  return (
    <>
      <TradeViewSwitcher
        availableViews={availableViews}
        activeView={activeView}
        placement="top"
      />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={load}
          disabled={refreshing || !dbConnected}
          className="ds-link text-sm disabled:cursor-not-allowed disabled:opacity-50"
        >
          {refreshing ? "Refreshing…" : "Refresh queue"}
        </button>
      </div>

      {loading ? (
        <div className="mt-10 space-y-4">
          <div className="h-24 animate-pulse rounded-sm bg-ink/5" />
          <div className="h-24 animate-pulse rounded-sm bg-ink/5" />
        </div>
      ) : error ? (
        <p className="ds-paragraph-muted mt-10 italic">{error}</p>
      ) : (
        <>
          <VendorSection
            label="Needs shipment"
            description="Retail and wholesale orders in one queue — check the channel badge before packing."
          >
            {pending.length > 0 ? (
              <ul className="space-y-4">
                {pending.map((order) => (
                  <FulfillmentOrderCard
                    key={`${order.channel}-${order.id}`}
                    order={order}
                    onShipped={handleShipped}
                    onIssueReported={() => undefined}
                  />
                ))}
              </ul>
            ) : (
              <p className="ds-paragraph-muted max-w-xl italic">
                No orders waiting to ship. New retail checkout and wholesale
                orders will appear here automatically.
              </p>
            )}
          </VendorSection>

          <VendorSection label="Completed">
            {completed.length > 0 ? (
              <ul className="space-y-4">
                {completed.map((order) => (
                  <FulfillmentOrderCard
                    key={`${order.channel}-${order.id}`}
                    order={order}
                    onShipped={handleShipped}
                    onIssueReported={() => undefined}
                  />
                ))}
              </ul>
            ) : (
              <p className="ds-paragraph-muted max-w-xl italic">
                Shipped orders will move here for reference.
              </p>
            )}
          </VendorSection>
        </>
      )}

      <VendorSection
        label="Shared inventory"
        description="Placeholder — stock levels and pick locations will live here later."
      >
        <div className="max-w-xl rounded-[var(--ds-tile-radius)] border border-dashed border-ink/15 px-5 py-6">
          <p className="ds-paragraph-muted italic">
            Inventory management is not wired yet. Fulfillment partners will see
            on-hand counts and low-stock alerts in a future release.
          </p>
        </div>
      </VendorSection>
    </>
  );
}
