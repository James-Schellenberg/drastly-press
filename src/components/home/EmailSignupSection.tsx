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
          sourcePath: "/",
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
      <p className="ds-paragraph-muted mt-10 text-center" role="status">
        You’re on the list.
      </p>
    );
  }

  return (
    <div className="mt-10">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 min-[850px]:flex-row min-[850px]:items-stretch min-[850px]:justify-center min-[850px]:gap-0"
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
          className="ds-ui min-h-11 w-full border border-ink/12 bg-cream/85 px-4 py-2.5 placeholder:text-muted/55 focus:border-ink/25 focus:outline-none focus:ring-1 focus:ring-ink/15 min-[850px]:max-w-xs min-[850px]:rounded-l-sm min-[850px]:rounded-r-none min-[850px]:border-r-0"
          required
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="ds-button min-h-11 border border-ink/20 bg-transparent px-6 py-2.5 transition-all duration-300 hover:border-ink/40 hover:bg-ink/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/25 disabled:opacity-50 min-[850px]:rounded-l-none min-[850px]:rounded-r-sm min-[850px]:border-l-0"
        >
          Be the first to know
        </button>
      </form>
      {status === "error" ? (
        <p className="ds-mini mt-3 text-center" role="alert">
          Something went wrong. Please try again.
        </p>
      ) : null}
    </div>
  );
}
