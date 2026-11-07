"use client";

import { useCart } from "@/context/CartContext";

export function CartBagTrigger() {
  const { lines, openCart } = useCart();
  const count = lines.reduce((n, line) => n + line.qty, 0);

  return (
    <button
      type="button"
      onClick={openCart}
      className="ds-chrome ds-chrome-accent ml-auto shrink-0 cursor-pointer border-0 bg-transparent p-0 transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/20"
      aria-label={count ? `Open held selections, ${count} items` : "Open held selections"}
    >
      HELD ({count})
    </button>
  );
}
