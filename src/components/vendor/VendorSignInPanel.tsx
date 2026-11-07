"use client";

import dynamic from "next/dynamic";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";
import { clerkAppearance } from "@/lib/clerk/appearance";

const SignIn = dynamic(
  () => import("@clerk/nextjs").then((mod) => mod.SignIn),
  {
    ssr: false,
    loading: () => (
      <div className="mt-4 max-w-md space-y-4">
        <div className="h-[2.75rem] animate-pulse rounded-sm bg-ink/5 min-[850px]:h-[3.25rem]" />
        <div className="h-11 animate-pulse rounded-sm bg-ink/5" />
        <div className="h-11 animate-pulse rounded-sm bg-ink/5" />
      </div>
    ),
  },
);

export function VendorSignInPanel() {
  return (
    <div className="ds-auth-clerk ds-auth-no-footer max-w-md">
      <SignIn
        appearance={clerkAppearance}
        routing="hash"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/vendor-dashboard"
        forceRedirectUrl="/vendor-dashboard"
      />
      <p className="ds-mini mt-8">
        New to the house?{" "}
        <AnchorOrLink href="/sign-up" className="ds-link">
          Create an account
        </AnchorOrLink>
      </p>
    </div>
  );
}
