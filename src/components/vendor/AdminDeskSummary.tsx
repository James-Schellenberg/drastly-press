import type { DeskSummary } from "@/types/database";

type Props = {
  desk: DeskSummary | null;
};

export function AdminDeskSummary({ desk }: Props) {
  return (
    <div className="rounded-[var(--ds-tile-radius)] border border-ink/8 px-5 py-6 min-[850px]:px-7 min-[850px]:py-7">
      <p className="ds-chrome ds-chrome-on-paper">The Desk</p>
      <p className="ds-paragraph mt-4">Current membership across paid tiers.</p>

      {!desk ? (
        <p className="ds-paragraph-muted mt-6 italic">Unavailable.</p>
      ) : (
        <dl className="mt-6 space-y-4">
          <div className="grid items-start gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
            <dt className="ds-chrome ds-chrome-on-paper">Members</dt>
            <dd className="ds-paragraph pt-1 min-[850px]:pt-1.5">{desk.total_members}</dd>
          </div>
          <div className="grid items-start gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
            <dt className="ds-chrome ds-chrome-on-paper">New this month</dt>
            <dd className="ds-paragraph pt-1 min-[850px]:pt-1.5">{desk.new_members_month}</dd>
          </div>
          <div className="grid items-start gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
            <dt className="ds-chrome ds-chrome-on-paper">Reader</dt>
            <dd className="ds-paragraph pt-1 min-[850px]:pt-1.5">{desk.reader_count}</dd>
          </div>
          <div className="grid items-start gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
            <dt className="ds-chrome ds-chrome-on-paper">Patron</dt>
            <dd className="ds-paragraph pt-1 min-[850px]:pt-1.5">{desk.patron_count}</dd>
          </div>
        </dl>
      )}
    </div>
  );
}
