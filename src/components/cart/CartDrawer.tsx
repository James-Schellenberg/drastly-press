"use client";

import { useCallback, useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { cartFootnote, formatPriceUsd } from "@/data/catalog";
import { PREORDER_MESSAGE } from "@/data/storefront";
import { cartLinesForStorefront } from "@/lib/cart/storefront-lines";

export function CartDrawer() {
  const {
    lines,
    isOpen,
    closeCart,
    setQty,
    removeLine,
    subtotalUsd,
    clear,
  } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const storefrontLines = cartLinesForStorefront(lines);
  const canCheckout = storefrontLines.length > 0;

  const startCheckout = useCallback(async () => {
    setCheckoutError(null);
    setCheckingOut(true);
    try {
      const availability = await fetch("/api/storefront/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: storefrontLines }),
      });
      const availabilityBody = (await availability.json()) as {
        ok?: boolean;
        label?: string;
      };
      if (!availability.ok || availabilityBody.ok === false) {
        setCheckoutError(
          availabilityBody.label
            ? `Not enough ${availabilityBody.label} in stock for this cart.`
            : "Something in your cart is out of stock.",
        );
        return;
      }

      const res = await fetch("/api/checkout/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const body = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !body.url) {
        setCheckoutError(body.error ?? "Checkout could not start.");
        return;
      }
      window.location.href = body.url;
    } catch {
      setCheckoutError("Checkout could not start. Try again in a moment.");
    } finally {
      setCheckingOut(false);
    }
  }, [lines, storefrontLines]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200]">
      <button
        type="button"
        className="absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
        aria-label="Close cart"
        onClick={closeCart}
      />
      <div
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-ink/10 bg-cream shadow-[-12px_0_40px_-12px_rgb(47_44_42_/0.2)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 id="cart-title" className="ds-title-ui">
            Held
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="ds-chrome ds-chrome-on-light"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {lines.length === 0 ? (
            <p className="ds-paragraph-muted">Empty.</p>
          ) : (
            <ul className="space-y-8">
              {lines.map((line) => (
                <li
                  key={line.slug}
                  className="border-b border-ink/8 pb-8 last:border-0"
                >
                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="ds-title-sm">{line.title}</p>
                      <p className="ds-deck mt-1 text-sm">{line.subtitle}</p>
                    </div>
                    <p className="ds-meta shrink-0">
                      {formatPriceUsd(line.unitPriceUsd)}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <label className="sr-only" htmlFor={`qty-${line.slug}`}>
                      Quantity for {line.title}
                    </label>
                    <input
                      id={`qty-${line.slug}`}
                      type="number"
                      min={0}
                      value={line.qty}
                      onChange={(e) =>
                        setQty(line.slug, Number(e.target.value))
                      }
                      className="ds-ui w-14 border border-ink/12 bg-cream/80 px-2 py-1 text-center"
                    />
                    <button
                      type="button"
                      onClick={() => removeLine(line.slug)}
                      className="ds-link text-sm underline decoration-ink/15 underline-offset-2"
                    >
                      Set down
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-ink/10 px-6 py-6">
          {lines.length > 0 ? (
            <p className="ds-mini text-center">{PREORDER_MESSAGE}</p>
          ) : null}
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <span className="ds-chrome ds-chrome-on-paper">Subtotal</span>
            <span className="ds-meta text-base">{formatPriceUsd(subtotalUsd)}</span>
          </div>
          {checkoutError ? (
            <p className="ds-mini mt-3 text-center text-burgundy">{checkoutError}</p>
          ) : null}
          <button
            type="button"
            disabled={!canCheckout || checkingOut}
            onClick={() => void startCheckout()}
            className="ds-button-filled mt-6 w-full border border-ink/18 bg-ink px-4 py-3 text-center transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
          >
            {checkingOut ? "Opening checkout…" : "Checkout"}
          </button>
          {!canCheckout && lines.length > 0 ? (
            <p className="ds-mini mt-2 text-center">
              Only preorder titles can checkout here. Remove other lines or visit
              the collection for correspondence.
            </p>
          ) : null}
          <p className="ds-mini mt-3 text-center">{cartFootnote}</p>
          {lines.length > 0 ? (
            <button
              type="button"
              onClick={clear}
              className="ds-mini mt-4 w-full text-center underline decoration-ink/12 underline-offset-2 hover:text-[var(--ds-type-ink)]"
            >
              Clear all
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
