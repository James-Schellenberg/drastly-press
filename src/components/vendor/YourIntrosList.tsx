import { connectorIntroStatuses } from "@/data/connectorKit";
import type { ConnectorIntro } from "@/types/database";

type Props = {
  intros: ConnectorIntro[];
  dbConnected: boolean;
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function YourIntrosList({ intros, dbConnected }: Props) {
  if (!dbConnected) {
    return (
      <p className="ds-paragraph-muted max-w-xl italic">
        Database not connected — add DATABASE_URL to track your intros here.
      </p>
    );
  }

  if (intros.length === 0) {
    return (
      <p className="ds-paragraph-muted max-w-xl">
        No intros yet. When you send a shop our way, it will appear here with a
        simple status.
      </p>
    );
  }

  return (
    <ul className="max-w-xl divide-y divide-ink/10 border-y border-ink/10">
      {intros.map((intro) => (
        <li key={intro.id} className="py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="ds-paragraph">{intro.shop_name}</p>
            <p className="ds-chrome ds-chrome-on-paper">
              {connectorIntroStatuses[intro.status]}
            </p>
          </div>
          <p className="ds-paragraph-muted mt-2">{intro.city}</p>
          {intro.contact_name || intro.contact_email ? (
            <p className="ds-mini mt-2">
              {[intro.contact_name, intro.contact_email].filter(Boolean).join(" · ")}
            </p>
          ) : null}
          {intro.notes ? (
            <p className="ds-paragraph-muted mt-3 text-sm italic">{intro.notes}</p>
          ) : null}
          <p className="ds-mini mt-3 opacity-70">{formatDate(intro.created_at)}</p>
        </li>
      ))}
    </ul>
  );
}
