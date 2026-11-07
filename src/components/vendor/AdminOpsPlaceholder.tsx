type Props = {
  title: string;
  summary: string;
  planned?: string[];
  gaps?: string[];
};

export function AdminOpsPlaceholder({
  title,
  summary,
  planned = [],
  gaps = [],
}: Props) {
  return (
    <div className="max-w-2xl rounded-[var(--ds-tile-radius)] border border-dashed border-ink/15 px-5 py-6 min-[850px]:px-7 min-[850px]:py-7">
      <p className="ds-chrome ds-chrome-on-paper">{title}</p>
      <p className="ds-paragraph mt-4">{summary}</p>
      {planned.length > 0 ? (
        <div className="mt-6">
          <p className="ds-chrome ds-chrome-on-paper">Planned</p>
          <ul className="ds-paragraph mt-3 list-inside list-disc space-y-2">
            {planned.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {gaps.length > 0 ? (
        <div className="mt-6">
          <p className="ds-chrome ds-chrome-on-paper">Gaps</p>
          <ul className="ds-paragraph-muted mt-3 list-inside list-disc space-y-2 italic">
            {gaps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
