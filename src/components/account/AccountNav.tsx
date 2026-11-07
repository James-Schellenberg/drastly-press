"use client";

import { usePathname } from "next/navigation";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

const accountLinks = [
  { href: "/account", label: "Overview", exact: true },
  { href: "/account/orders", label: "Orders" },
  { href: "/account/subscription", label: "Membership" },
  { href: "/account/library", label: "Your Desk" },
  { href: "/account/emails", label: "Email preferences" },
] as const;

function isActive(href: string, pathname: string, exact?: boolean): boolean {
  if (exact) {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Account">
      <ul className="flex flex-col gap-1 border-b border-ink/10 pb-8 min-[850px]:border-b-0 min-[850px]:pb-0">
        {accountLinks.map((item) => {
          const active = isActive(item.href, pathname, "exact" in item ? item.exact : false);
          return (
            <li key={item.href}>
              <AnchorOrLink
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`block py-2 text-sm transition-colors ${
                  active
                    ? "ds-chrome-accent"
                    : "text-[var(--ds-type-muted)] hover:text-[var(--ds-type-ink)]"
                }`}
              >
                {item.label}
              </AnchorOrLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
