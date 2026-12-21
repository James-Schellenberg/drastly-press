import { SitePrimaryNav } from "@/components/layout/SitePrimaryNav";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

export function SiteHeader() {
  return (
    <header className="w-full">
      <div className="ds-band relative w-full">
        <div className="ds-site-box ds-band-header-row pb-[var(--ds-band-py)] pt-[calc(var(--ds-band-py)+0.375rem)] min-[850px]:pt-[calc(var(--ds-band-py)+0.5rem)]">
          <AnchorOrLink
            href="/"
            className="inline-flex shrink-0 flex-col items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream/40"
            aria-label="Drastly Press — home"
          >
            <span className="ds-band-mark" aria-hidden />
            <span className="ds-chrome ds-chrome-on-dark">drastly.press</span>
          </AnchorOrLink>
        </div>
      </div>

      <SitePrimaryNav />
    </header>
  );
}
