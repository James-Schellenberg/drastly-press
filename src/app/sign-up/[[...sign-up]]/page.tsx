import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";
import { AuthPageShell } from "@/components/auth/AuthPageShell";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";
import { clerkAppearance } from "@/lib/clerk/appearance";

export const metadata: Metadata = {
  title: "Join The Desk",
};

export default function SignUpPage() {
  return (
    <SitePageChrome>
      <AuthPageShell eyebrow="The Desk">
        <SignUp
          appearance={clerkAppearance}
          routing="path"
          path="/sign-up"
          signInUrl="/account"
          fallbackRedirectUrl="/account"
        />
        <p className="ds-mini mt-8">
          Already on the list?{" "}
          <AnchorOrLink href="/account" className="ds-link">
            Sign in
          </AnchorOrLink>
        </p>
      </AuthPageShell>
    </SitePageChrome>
  );
}
