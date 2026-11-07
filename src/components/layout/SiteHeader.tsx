import { BrandLogo } from "@/components/brand/BrandLogo";
import { SitePrimaryNav } from "@/components/layout/SitePrimaryNav";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

export function SiteHeader() {
  return (
    <header className="w-full">
      <div className="ds-band relative w-full">
        <div className="ds-site-box ds-band-header-row pb-[var(--ds-band-py)] pt-[calc(var(--ds-band-py)+0.375rem)] min-[850px]:pt-[calc(var(--ds-band-py)+0.5rem)]">
          <AnchorOrLink
            href="/"
            className="ds-band-lockup inline-flex shrink-0 -translate-y-[5px] items-end focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream/40"
            aria-label="Drastly Studio — home"
          >
            <BrandLogo size="lockupBand" variant="light" linked={false} />
          </AnchorOrLink>
        </div>
      </div>

      <SitePrimaryNav />
    </header>
  );
}
