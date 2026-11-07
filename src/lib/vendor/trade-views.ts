export type TradeViewId = "admin" | "distributor" | "retailer" | "fulfillment";

/** Temporary — set false before launch to restore role-based tabs. */
export const PREVIEW_ALL_TRADE_VIEWS = true;

export const ALL_TRADE_VIEWS: TradeViewId[] = [
  "admin",
  "fulfillment",
  "distributor",
  "retailer",
];

export const TRADE_DASHBOARD_TITLE = "trade dashboard";

/** Small-caps chrome label — same on every trade view. */
export const TRADE_CHROME_LABEL = "drastly admin";

export const TRADE_VIEW_LABELS: Record<TradeViewId, string> = {
  admin: "control panel",
  fulfillment: "fulfillment pipeline",
  distributor: "distributor profile",
  retailer: "retail procurement",
};

export const TRADE_VIEW_PATHS: Record<TradeViewId, string> = {
  admin: "/vendor-dashboard?view=admin",
  distributor: "/vendor-dashboard?view=distributor",
  retailer: "/vendor-dashboard?view=retailer",
  fulfillment: "/vendor-dashboard/fulfillment",
};

const VIEW_PRIORITY: TradeViewId[] = [
  "admin",
  "fulfillment",
  "distributor",
  "retailer",
];

export function getAvailableTradeViews(input: {
  studioAdmin: boolean;
  distributor: boolean;
  retailer: boolean;
  fulfillmentPartner: boolean;
}): TradeViewId[] {
  if (PREVIEW_ALL_TRADE_VIEWS) return ALL_TRADE_VIEWS;

  const views: TradeViewId[] = [];
  if (input.studioAdmin) views.push("admin");
  if (input.fulfillmentPartner || input.studioAdmin) views.push("fulfillment");
  if (input.distributor) views.push("distributor");
  if (input.retailer) views.push("retailer");
  return views;
}

export function defaultTradeView(available: TradeViewId[]): TradeViewId {
  for (const view of VIEW_PRIORITY) {
    if (available.includes(view)) return view;
  }
  return "admin";
}

export function parseTradeView(
  raw: string | undefined,
  available: TradeViewId[],
): TradeViewId {
  if (raw === "admin" || raw === "distributor" || raw === "retailer") {
    if (available.includes(raw)) return raw;
  }
  return defaultTradeView(available);
}

export function tradeViewHref(view: TradeViewId): string {
  return TRADE_VIEW_PATHS[view];
}
