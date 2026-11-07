"use client";

import { useState, type FormEvent } from "react";
import type { ConnectorIntro } from "@/types/database";

const inputClass =
  "ds-ui min-h-11 w-full border border-ink/12 bg-parchment px-4 py-2.5 placeholder:text-muted/55 focus:border-ink/25 focus:outline-none focus:ring-1 focus:ring-ink/15";

type Props = {
  onSubmitted: (intro: ConnectorIntro) => void;
};

export function SendIntroForm({ onSubmitted }: Props) {
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/vendor/intros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shopName: shopName.trim(),
          city: city.trim(),
          contactName: contactName.trim() || undefined,
          contactEmail: contactEmail.trim() || undefined,
          notes: notes.trim() || undefined,
        }),
      });

      const data = (await res.json()) as { error?: string; id?: string };

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data.error ??
            "Something went wrong. Write to press@drastly.com directly.",
        );
        return;
      }

      const intro: ConnectorIntro = {
        id: data.id ?? crypto.randomUUID(),
        shop_name: shopName.trim(),
        city: city.trim(),
        contact_name: contactName.trim() || null,
        contact_email: contactEmail.trim() || null,
        notes: notes.trim() || null,
        status: "submitted",
        retail_account_id: null,
        created_at: new Date().toISOString(),
      };

      onSubmitted(intro);
      setStatus("success");
      setShopName("");
      setCity("");
      setContactName("");
      setContactEmail("");
      setNotes("");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Could not send your intro. Write to press@drastly.com directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div>
        <p className="ds-paragraph">
          Your intro has been received. The studio will follow up when there is
          movement—not on a fixed schedule.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="ds-link mt-6 inline-block"
        >
          Send another intro
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
      <div>
        <label htmlFor="intro-shop" className="ds-chrome ds-chrome-on-paper">
          Shop name
        </label>
        <input
          id="intro-shop"
          name="shopName"
          type="text"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          className={`${inputClass} mt-3`}
          required
          maxLength={160}
        />
      </div>

      <div>
        <label htmlFor="intro-city" className="ds-chrome ds-chrome-on-paper">
          City
        </label>
        <input
          id="intro-city"
          name="city"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className={`${inputClass} mt-3`}
          required
          maxLength={120}
        />
      </div>

      <div>
        <label htmlFor="intro-contact" className="ds-chrome ds-chrome-on-paper">
          Contact name{" "}
          <span className="normal-case tracking-normal text-muted">(optional)</span>
        </label>
        <input
          id="intro-contact"
          name="contactName"
          type="text"
          value={contactName}
          onChange={(e) => setContactName(e.target.value)}
          className={`${inputClass} mt-3`}
          maxLength={120}
        />
      </div>

      <div>
        <label htmlFor="intro-email" className="ds-chrome ds-chrome-on-paper">
          Contact email{" "}
          <span className="normal-case tracking-normal text-muted">(optional)</span>
        </label>
        <input
          id="intro-email"
          name="contactEmail"
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          className={`${inputClass} mt-3`}
          maxLength={254}
        />
      </div>

      <div>
        <label htmlFor="intro-notes" className="ds-chrome ds-chrome-on-paper">
          Notes{" "}
          <span className="normal-case tracking-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="intro-notes"
          name="notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={`${inputClass} mt-3 resize-y`}
          maxLength={2000}
          placeholder="How you know the shop, what they might carry, anything useful."
        />
      </div>

      {errorMessage ? (
        <p className="ds-paragraph-muted" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="ds-button-filled border border-navy/25 bg-navy px-6 py-3 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "submitting" ? "Sending…" : "Send intro"}
      </button>
    </form>
  );
}
