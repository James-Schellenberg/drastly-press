"use client";

import { useAuth } from "@clerk/nextjs";
import { SerifPersonIcon } from "@/components/icons/SerifBandIcons";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

type AccountTriggerProps = {
  variant?: "default" | "band";
};

export function AccountTrigger({ variant = "default" }: AccountTriggerProps) {
  const { isSignedIn, isLoaded } = useAuth();

  const labelClass =
    variant === "band"
      ? "ds-chrome-on-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream/35"
      : "text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/20";

  if (variant === "band") {
    const bandIconClass = "h-[1.25rem] w-[0.75rem]";
    const bandLinkClass =
      "inline-flex shrink-0 items-end text-cream transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream/35";

    return (
      <AnchorOrLink
        href="/account"
        className={`${bandLinkClass}${!isLoaded ? " pointer-events-none opacity-80" : ""}`}
        aria-label={isLoaded ? (isSignedIn ? "Your account" : "Sign in") : "Account"}
        aria-busy={!isLoaded}
      >
        <SerifPersonIcon className={bandIconClass} />
      </AnchorOrLink>
    );
  }

  if (!isLoaded) {
    return (
      <span
        aria-hidden
        className={`ds-chrome invisible text-[0.6875rem] tracking-[0.14em] uppercase ${labelClass}`}
      >
        Sign in
      </span>
    );
  }

  if (!isSignedIn) {
    return (
      <AnchorOrLink
        href="/account"
        className={`ds-chrome text-[0.6875rem] tracking-[0.14em] uppercase transition-opacity hover:opacity-80 ${labelClass}`}
      >
        Sign in
      </AnchorOrLink>
    );
  }

  return (
    <AnchorOrLink
      href="/account"
      className={`ds-chrome text-[0.6875rem] tracking-[0.14em] uppercase transition-opacity hover:opacity-80 ${labelClass}`}
    >
      Account
    </AnchorOrLink>
  );
}
