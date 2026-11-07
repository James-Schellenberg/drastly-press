"use client";

import { useState } from "react";

type Props = {
  initial: {
    deskWriting: boolean;
    dropAlerts: boolean;
  };
};

export function EmailPreferencesForm({ initial }: Props) {
  const [deskWriting, setDeskWriting] = useState(initial.deskWriting);
  const [dropAlerts, setDropAlerts] = useState(initial.dropAlerts);
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-6">
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={deskWriting}
          onChange={(e) => setDeskWriting(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[var(--color-navy)]"
        />
        <span>
          <span className="ds-paragraph block">Desk writing</span>
          <span className="ds-paragraph-muted mt-1 block">
            Essays, letters, and curator notes from across the desk.
          </span>
        </span>
      </label>

      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={dropAlerts}
          onChange={(e) => setDropAlerts(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[var(--color-navy)]"
        />
        <span>
          <span className="ds-paragraph block">Drop alerts</span>
          <span className="ds-paragraph-muted mt-1 block">
            New objects, library releases, and limited correspondence.
          </span>
        </span>
      </label>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="ds-button-filled border border-navy/25 bg-navy px-5 py-2 text-sm transition-opacity hover:opacity-90"
        >
          Save preferences
        </button>
        {saved ? (
          <p className="ds-mini">Saved locally — API sync coming soon.</p>
        ) : null}
      </div>
    </form>
  );
}
