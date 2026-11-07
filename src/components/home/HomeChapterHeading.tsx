type HomeChapterHeadingProps = {
  index: number;
  title: string;
  displayTitle?: string;
  className?: string;
};

export function HomeChapterHeading({
  index,
  title,
  displayTitle,
  className = "",
}: HomeChapterHeadingProps) {
  const number = String(index).padStart(2, "0");
  const label = displayTitle ?? title.toLowerCase();

  return (
    <span
      className={`ds-home-chapter-title inline-flex flex-wrap items-baseline gap-x-[0.65em] ${className}`.trim()}
    >
      <span className="ds-chrome ds-chrome-accent not-italic">
        {number}
      </span>
      {label}
    </span>
  );
}
