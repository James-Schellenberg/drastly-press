export function DictionaryEntrySection() {
  return (
    <section
      id="the-word"
      className="py-16 min-[850px]:py-20"
      aria-labelledby="dictionary-heading"
    >
      <div className="ds-site-box">
          <p className="ds-chrome ds-chrome-on-paper ds-reveal text-center">Entry</p>

        <h2 id="dictionary-heading" className="sr-only">
          drastly — definition
        </h2>

        <div className="ds-reveal mx-auto mt-14 max-w-xl text-center">
          <p className="ds-display">drastly</p>
          <p className="ds-paragraph mt-8 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
            <span className="italic">/ drast-lē /</span>
            <span className="font-bold italic">adverb</span>
          </p>
        </div>

        <div className="ds-reveal mx-auto mt-14 max-w-lg space-y-6 text-left">
          <p>
            <span className="font-semibold">1.</span> Like <strong>drastic</strong>
            , turned inward—without the performance of{" "}
            <strong>drastically</strong>. When the assigned sentence no longer
            fits the feeling.
          </p>
          <p>
            <span className="font-semibold">2.</span>{" "}
            <span className="italic">(Rare.)</span> Of drafts: crossed out,
            carried forward, left sleeping in a margin.
          </p>
          <p className="ds-note border-t border-ink/10 pt-6">
            Not in OED. Citation pending.
          </p>
        </div>

        <p className="ds-watermark ds-reveal mt-16 text-center">
          drastly.studio
        </p>
      </div>
    </section>
  );
}
