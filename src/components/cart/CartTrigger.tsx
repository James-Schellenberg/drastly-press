"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";

type CartTriggerProps = {
  variant?: "default" | "band";
};

const CART_ICON = "/icons/Icons.png";

function CartIcon({ className }: { className: string }) {
  return (
    <span className={`relative block shrink-0 ${className}`}>
      <Image
        src={CART_ICON}
        alt=""
        fill
        unoptimized
        aria-hidden
        className="object-contain object-bottom"
        sizes="52px"
      />
    </span>
  );
}

export function CartTrigger({ variant = "default" }: CartTriggerProps) {
  const { lines, openCart } = useCart();
  const count = lines.reduce((n, l) => n + l.qty, 0);

  const bandClass =
    "text-cream transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream/35";
  const defaultClass =
    "text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/20";

  const iconClass =
    variant === "band"
      ? "h-[3rem] w-[2rem] min-[850px]:h-[3.25rem] min-[850px]:w-[2.18rem]"
      : "h-6 w-[1.5rem] min-[850px]:h-7 min-[850px]:w-[1.75rem]";

  return (
    <button
      type="button"
      onClick={openCart}
      className={`relative inline-flex shrink-0 items-end justify-center ${
        variant === "band" ? bandClass : defaultClass
      }`}
      aria-label={count ? `Open cart, ${count} items` : "Open cart"}
    >
      <CartIcon className={iconClass} />
      {count > 0 ? (
        <span
          className={`absolute flex items-center justify-center rounded-full bg-cream font-medium leading-none text-band ${
            variant === "band"
              ? "-right-1.5 top-0 h-4 min-w-4 text-[0.5625rem]"
              : "-right-1 -top-1 h-4 min-w-4 px-0.5 text-[0.625rem]"
          }`}
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}
