import { connectorKit } from "@/data/connectorKit";

export function ConnectorKitSection() {
  return (
    <div className="max-w-xl space-y-6">
      <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5 min-[850px]:px-6">
        <p className="ds-chrome ds-chrome-on-paper">{connectorKit.onePager.label}</p>
        <p className="ds-paragraph-muted mt-3 italic">{connectorKit.onePager.note}</p>
      </div>

      <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5 min-[850px]:px-6">
        <p className="ds-chrome ds-chrome-on-paper">Talk track</p>
        <p className="ds-paragraph mt-4 whitespace-pre-line">{connectorKit.talkTrack}</p>
      </div>

      <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5 min-[850px]:px-6">
        <p className="ds-chrome ds-chrome-on-paper">Sample intro email</p>
        <pre className="ds-paragraph mt-4 overflow-x-auto whitespace-pre-wrap font-serif text-[0.95rem] leading-relaxed">
          {connectorKit.sampleEmail}
        </pre>
      </div>
    </div>
  );
}
