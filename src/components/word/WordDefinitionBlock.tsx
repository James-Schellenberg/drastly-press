type Props = {
  /** Show only the primary (adult) definition — no secondary senses or lore */
  primaryOnly?: boolean;
  className?: string;
};

export function WordDefinitionBlock({
  primaryOnly = true,
  className = "",
}: Props) {
  return (
    <div className={className}>
      <p className="ds-display text-center">drastly</p>
      <p className="ds-paragraph mt-8 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
        <span className="italic">/ drast-lē /</span>
        <span className="font-bold italic">adverb</span>
      </p>

      <div className="mx-auto mt-12 max-w-lg space-y-6 text-left">
        <p className="ds-paragraph">
          <span className="font-semibold">1.</span> Like <strong>drastic</strong>
          , turned inward—without the performance of{" "}
          <strong>drastically</strong>. When the assigned sentence no longer fits
          the feeling.
        </p>
        {!primaryOnly ? (
          <>
            <p className="ds-paragraph">
              <span className="font-semibold">2.</span>{" "}
              <span className="italic">(Rare.)</span> Of drafts: crossed out,
              carried forward, left sleeping in a margin.
            </p>
            <p className="ds-note border-t border-ink/10 pt-6">
              Not in OED. Citation pending.
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}
