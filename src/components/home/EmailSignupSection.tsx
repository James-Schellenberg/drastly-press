"use client";

import { useState, type FormEvent } from "react";

export function EmailSignupSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: "general",
          name: "Drastly teaser signup",
          email: email.trim(),
          message: "Notify me about Drastly Press.",
          sourcePath: `${window.location.host}${window.location.pathname}`,
        }),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p
        className="ds-paragraph-muted text-center"
        style={{ color: "var(--ds-type-chrome-dark)" }}
        role="status"
      >
        You’re on the list.
      </p>
    );
  }

  return (
    <div>
      <p
        className="ds-paragraph-muted"
        style={{ color: "var(--ds-type-chrome-dark)" }}
      >
        New chapters to unfold
      </p>
      <div className="mt-10">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3"
      >
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "submitting"}
          className="ds-ui min-h-11 w-full border border-ink/12 bg-cream/85 px-4 py-2.5 placeholder:text-muted focus:border-ink/25 focus:outline-none focus:ring-1 focus:ring-ink/15"
          required
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="ds-button min-h-11 border border-cream/40 bg-transparent px-6 py-2.5 transition-all duration-300 hover:border-cream/70 hover:bg-cream/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream/40 disabled:opacity-50"
          style={{ color: "var(--color-cream)" }}
        >
          Be the first to know
        </button>
      </form>
      <p
        className="ds-mini-on-dark mt-3 text-center italic"
        style={{ color: "var(--ds-type-chrome-dark)" }}
      >
        By submitting this form, you agree to receive
        <br className="min-[850px]:hidden" /> email communications from Drastly
        Press.
      </p>
      {status === "error" ? (
        <p className="ds-mini-on-dark mt-3 text-center" role="alert">
          Something went wrong. Please try again.
        </p>
      ) : null}
      </div>
    </div>
  );
}
