import { distributorResources } from "@/data/distributorResources";

export function DistributorResourcesSection() {
  return (
    <div className="max-w-xl space-y-6">
      <p className="ds-paragraph-muted italic">{distributorResources.intro}</p>
      <ul className="space-y-6">
        {distributorResources.items.map((item) => (
          <li
            key={item.id}
            className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-5 min-[850px]:px-6"
          >
            <p className="ds-chrome ds-chrome-on-paper">{item.label}</p>
            <p className="ds-paragraph mt-3">{item.note}</p>
            {item.href ? (
              <a href={item.href} className="ds-link mt-4 inline-block">
                Download
              </a>
            ) : (
              <p className="ds-paragraph-muted mt-4 text-sm italic">
                PDF — available on request until the download is wired.
              </p>
            )}
          </li>
        ))}
      </ul>
      <p className="ds-paragraph-muted italic">
        {distributorResources.payoutNote}
      </p>
    </div>
  );
}
