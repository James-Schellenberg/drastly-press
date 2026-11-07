import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

type SitePageChromeProps = {
  children: ReactNode;
  showHeader?: boolean;
};

export function SitePageChrome({
  children,
  showHeader = true,
}: SitePageChromeProps) {
  return (
    <>
      <a
        href="#main"
        className="ds-ui fixed left-4 top-4 z-[100] -translate-y-[120%] rounded-sm bg-ink px-4 py-2 text-cream opacity-0 transition-[transform,opacity] duration-300 focus:translate-y-0 focus:opacity-100 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-cream/40"
      >
        Skip to content
      </a>
      {showHeader ? <SiteHeader /> : null}
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
