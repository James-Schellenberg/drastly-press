"use client";

import { usePathname } from "next/navigation";
import { navLinks } from "@/data/homeContent";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

function isNavActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SitePrimaryNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="border-b border-ink/8 bg-parchment/40"
    >
      <div className="ds-site-box py-4 min-[850px]:py-[1.125rem]">
        <div className="ds-nav-box">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((item, index) => {
              const isActive = isNavActive(item.href, pathname);
              return (
                <li key={item.href} className="contents">
                  {index > 0 ? (
                    <span
                      aria-hidden
                      className="ds-chrome-sep ds-chrome-sep-on-light"
                    >
                      |
                    </span>
                  ) : null}
                  <AnchorOrLink
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`ds-chrome transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/20 ${
                      isActive
                        ? "ds-chrome-accent"
                        : "text-[var(--ds-type-chrome-paper)] opacity-45 hover:text-[var(--ds-type-ink)] hover:opacity-100"
                    }`}
                  >
                    {item.label.toUpperCase()}
                  </AnchorOrLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
