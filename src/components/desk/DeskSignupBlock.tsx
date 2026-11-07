"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

type Props = {
  heading?: string;
  description?: string;
  submitLabel?: string;
  idPrefix?: string;
};

export function DeskSignupBlock({
  heading = "Join The Desk",
  description = "Enter your email to receive Searching for the Perfect Word—and selected writing from the house. Limited sends; no spam.",
  submitLabel = "Join",
  idPrefix = "desk",
}: Props) {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    router.push(`/sign-up?email_address=${encodeURIComponent(email)}`);
  }

  return (
    <div className="border border-ink/10 bg-cream/40 px-6 py-8 min-[850px]:px-8 min-[850px]:py-10">
      <h2 className="ds-title-sm">{heading}</h2>
      <p className="ds-paragraph mt-3 max-w-lg">{description}</p>

      {isLoaded && !isSignedIn ? (
        <>
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-3 min-[850px]:max-w-md min-[850px]:flex-row min-[850px]:items-stretch min-[850px]:gap-0"
          >
            <label htmlFor={`${idPrefix}-email`} className="sr-only">
              Email address
            </label>
            <input
              id={`${idPrefix}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="ds-ui min-h-11 w-full border border-ink/12 bg-parchment px-4 py-2.5 placeholder:text-muted/55 focus:border-ink/25 focus:outline-none focus:ring-1 focus:ring-ink/15 min-[850px]:rounded-l-sm min-[850px]:rounded-r-none min-[850px]:border-r-0"
              required
            />
            <button
              type="submit"
              className="ds-button-filled min-h-11 border border-navy/25 bg-navy px-6 py-2.5 transition-opacity duration-300 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy min-[850px]:rounded-l-none min-[850px]:rounded-r-sm min-[850px]:border-l-0"
            >
              {submitLabel}
            </button>
          </form>
          <p className="ds-mini mt-4">
            Already on the list?{" "}
            <AnchorOrLink href="/account" className="ds-link">
              Sign in
            </AnchorOrLink>{" "}
            to manage orders, membership, and your Desk library.
          </p>
        </>
      ) : null}

      {isLoaded && isSignedIn ? (
        <>
          <p className="ds-paragraph mt-8">
            You&apos;re signed in. Visit your account for orders, membership, and
            your Desk library.
          </p>
          <AnchorOrLink
            href="/account"
            className="ds-button-filled mt-4 inline-block border border-navy/25 bg-navy px-6 py-2.5 text-sm transition-opacity hover:opacity-90"
          >
            Go to account
          </AnchorOrLink>
        </>
      ) : null}
    </div>
  );
}
