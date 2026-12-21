"use client";

import { useState, type FormEvent } from "react";
import {
  publicContactInquiryOptions,
  type ContactInquiryTopicId,
} from "@/data/contactInquiries";

type Props = {
  defaultTopic: ContactInquiryTopicId;
};

const inputClass =
  "ds-ui min-h-11 w-full border border-ink/12 bg-parchment px-4 py-2.5 placeholder:text-muted/55 focus:border-ink/25 focus:outline-none focus:ring-1 focus:ring-ink/15";

export function ContactForm({ defaultTopic }: Props) {
  const visibleTopic = publicContactInquiryOptions.some(
    (option) => option.id === defaultTopic,
  )
    ? defaultTopic
    : "general";
  const [topic, setTopic] = useState<ContactInquiryTopicId>(visibleTopic);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim() || undefined,
          message: message.trim(),
          sourcePath: window.location.pathname + window.location.search,
        }),
      });

      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data.error ??
            "Something went wrong. Write to press@drastly.com directly.",
        );
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Could not send your message. Write to press@drastly.com directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="max-w-xl">
        <p className="ds-paragraph">
          Your message has been received. We reply when there is a fit—not on a
          fixed schedule.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="ds-link mt-6 inline-block"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
      <div>
        <label htmlFor="contact-topic" className="ds-chrome ds-chrome-on-paper">
          Inquiry type
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) =>
            setTopic(e.target.value as ContactInquiryTopicId)
          }
          className={`${inputClass} mt-3`}
          required
        >
          {publicContactInquiryOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-name" className="ds-chrome ds-chrome-on-paper">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`${inputClass} mt-3`}
          required
          maxLength={120}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="ds-chrome ds-chrome-on-paper">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`${inputClass} mt-3`}
          required
          maxLength={254}
        />
      </div>

      <div>
        <label
          htmlFor="contact-organization"
          className="ds-chrome ds-chrome-on-paper"
        >
          Organization{" "}
          <span className="normal-case tracking-normal text-muted">(optional)</span>
        </label>
        <input
          id="contact-organization"
          name="organization"
          type="text"
          autoComplete="organization"
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          className={`${inputClass} mt-3`}
          maxLength={160}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="ds-chrome ds-chrome-on-paper">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} mt-3 resize-y`}
          required
          maxLength={5000}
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
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
