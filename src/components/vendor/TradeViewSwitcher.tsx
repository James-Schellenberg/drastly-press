import Link from "next/link";
import {
  PREVIEW_ALL_TRADE_VIEWS,
  TRADE_VIEW_LABELS,
  tradeViewHref,
  type TradeViewId,
} from "@/lib/vendor/trade-views";

type Props = {
  availableViews: TradeViewId[];
  activeView: TradeViewId;
  /** After profile fields — default. Use "top" when no profile block above. */
  placement?: "profile" | "top";
};

export function TradeViewSwitcher({
  availableViews,
  activeView,
  placement = "profile",
}: Props) {
  if (!PREVIEW_ALL_TRADE_VIEWS && availableViews.length <= 1) return null;

  return (
    <nav
      aria-label="Trade views"
      className={`ds-trade-view-tabs w-full ${placement === "top" ? "mt-0" : "mt-8 pt-2"}`}
    >
      <ul className="ds-trade-view-tab-list">
        {availableViews.map((view) => (
          <li key={view}>
            <Link
              href={tradeViewHref(view)}
              aria-current={view === activeView ? "page" : undefined}
              className="ds-file-tab normal-case"
            >
              {TRADE_VIEW_LABELS[view]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
