"use client";

import { useCart } from "@/context/CartContext";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

const linkClass =
  "ds-mini-on-paper text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/25";

export function FooterPersonalColumn() {
  const { lines, openCart } = useCart();
  const count = lines.reduce((n, line) => n + line.qty, 0);

  return (
    <div>
      <p className="ds-chrome ds-chrome-on-paper">For you</p>
      <ul className="mt-3 space-y-1">
        <li>
          <button
            type="button"
            onClick={openCart}
            className={`${linkClass} cursor-pointer border-0 bg-transparent p-0`}
          >
            Held Selections ({count})
          </button>
        </li>
        <li>
          <AnchorOrLink href="/account" className={linkClass}>
            My Account
          </AnchorOrLink>
        </li>
      </ul>
    </div>
  );
}
