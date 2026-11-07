"use client";

import { SignOutButton } from "@clerk/nextjs";

export function AccountSignOutButton() {
  return (
    <SignOutButton signOutOptions={{ redirectUrl: "/" }}>
      <button
        type="button"
        className="ds-chrome text-sm text-[var(--ds-type-muted)] transition-colors hover:text-[var(--ds-type-ink)]"
      >
        Sign out
      </button>
    </SignOutButton>
  );
}
