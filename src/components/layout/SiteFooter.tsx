import {
  footerConnectLinks,
  footerExploreLinks,
  footerPartnerLinks,
} from "@/data/homeContent";
import { FooterPersonalColumn } from "@/components/layout/FooterPersonalColumn";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

type FooterLink = { href: string; label: string };

function FooterLinkList({ links }: { links: readonly FooterLink[] }) {
  return (
    <ul className="mt-3 space-y-1">
      {links.map((link) => (
        <li key={link.href + link.label}>
          <AnchorOrLink
            href={link.href}
            {...(link.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="ds-mini-on-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/25"
          >
            {link.label}
          </AnchorOrLink>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-8" role="contentinfo">
      <div className="ds-site-box grid gap-12 border-t border-ink/8 py-14 min-[850px]:grid-cols-[minmax(0,1fr)_repeat(4,minmax(0,1.15fr))] min-[850px]:gap-x-6 min-[850px]:gap-y-12">
        <div className="min-[850px]:pr-4">
          <AnchorOrLink
            href="/"
            className="inline-flex transition-opacity hover:opacity-[var(--ds-type-link-hover-opacity)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/25"
            aria-label="Drastly Studio — home"
          >
            <span className="ds-footer-insignia" aria-hidden />
          </AnchorOrLink>
        </div>
        <div>
          <p className="ds-chrome ds-chrome-on-paper">Explore</p>
          <FooterLinkList links={footerExploreLinks} />
        </div>
        <div>
          <p className="ds-chrome ds-chrome-on-paper">Partner</p>
          <FooterLinkList links={footerPartnerLinks} />
        </div>
        <div>
          <p className="ds-chrome ds-chrome-on-paper">Connect</p>
          <FooterLinkList links={footerConnectLinks} />
        </div>
        <FooterPersonalColumn />
      </div>
      <div className="ds-band w-full">
        <div className="ds-site-box py-4 text-center min-[850px]:py-[1.125rem]">
          <p className="ds-mini-on-dark">
            © 2026 Drastly Studio / James A. Schellenberg
          </p>
        </div>
      </div>
    </footer>
  );
}
