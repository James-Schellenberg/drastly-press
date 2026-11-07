import type { AdminInboxItem } from "@/types/database";

type Props = {
  items: AdminInboxItem[];
  onSelect?: (item: AdminInboxItem) => void;
};

function formatWhen(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function AdminInbox({ items, onSelect }: Props) {
  return (
    <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-6 min-[850px]:px-7 min-[850px]:py-7">
      <p className="ds-chrome ds-chrome-on-paper">Inbox</p>
      <p className="ds-paragraph mt-4">Action items needing attention.</p>

      {items.length === 0 ? (
        <p className="ds-paragraph-muted mt-6 italic">Nothing pending.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect?.(item)}
                className="w-full rounded-[var(--ds-tile-radius)] border border-ink/8 px-4 py-4 text-left transition-colors hover:border-ink/16"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="ds-chrome ds-chrome-on-paper">{item.title}</p>
                  <p className="ds-mini opacity-70">{formatWhen(item.created_at)}</p>
                </div>
                <p className="ds-paragraph mt-2">{item.detail}</p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
