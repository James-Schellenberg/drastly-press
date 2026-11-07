"use client";

import { useState, type FormEvent } from "react";

export function EmailSignupSection() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setEmail("");
  }

  return (
    <section
      id="notes"
      className="scroll-mt-24 py-16 min-[850px]:py-20"
      aria-labelledby="signup-heading"
    >
      <div className="ds-site-box">
        <div className="text-center">
          <h2 id="signup-heading" className="ds-quote">
            Some things are better left unsaid—
          </h2>
          <p className="ds-quote-sub mt-4">until they arrive as a letter.</p>
          <p className="ds-paragraph-muted mt-6">
            Drop an address for Act II, odd releases, and the occasional fragment.
            No cadence promised—only signal when there is something worth sending.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-3 min-[850px]:flex-row min-[850px]:items-stretch min-[850px]:justify-center min-[850px]:gap-0"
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
              className="ds-ui min-h-11 w-full border border-ink/12 bg-cream/85 px-4 py-2.5 placeholder:text-muted/55 focus:border-ink/25 focus:outline-none focus:ring-1 focus:ring-ink/15 min-[850px]:max-w-xs min-[850px]:rounded-l-sm min-[850px]:rounded-r-none min-[850px]:border-r-0"
              required
            />
            <button
              type="submit"
              className="ds-button-filled min-h-11 border border-navy/25 bg-navy px-6 py-2.5 transition-opacity duration-300 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy min-[850px]:rounded-l-none min-[850px]:rounded-r-sm min-[850px]:border-l-0"
            >
              Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
