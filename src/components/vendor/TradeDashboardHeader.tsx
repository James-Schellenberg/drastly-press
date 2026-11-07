import { PageIntro } from "@/components/layout/PageIntro";
import {
  TRADE_CHROME_LABEL,
  TRADE_DASHBOARD_TITLE,
} from "@/lib/vendor/trade-views";

export function TradeDashboardHeader() {
  return (
    <PageIntro
      pageName={TRADE_CHROME_LABEL}
      title={TRADE_DASHBOARD_TITLE}
    />
  );
}
